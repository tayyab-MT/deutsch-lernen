import {test,expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'
import sets from '../content/exercises/introductions.json' with {type:'json'}

test.use({channel:'chrome'})
test('Tutor preserves focus and drafts during independent practice',async({page},info)=>{
  let calls=0
  const app=await launch(info.outputPath('practice.sqlite'),async()=>{calls++;throw Error()})
  try{
    await page.goto(app.link)
    const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
    await click('Grammar')
    const answers=page.locator('input[lang="de"]')
    await answers.first().fill('du')
    await click('Tutor')
    await expect(page.getByText('Disconnected',{exact:true})).toBeVisible({timeout:1500})
    await click('Tutor')
    await expect(answers.first()).toBeFocused()
    await click('Tutor')
    await expect(answers.first()).toHaveValue('du')
    for(const [i,q] of sets[0].questions.entries()) if(i) await answers.nth(i).fill(q.answer)
    await click('Check answers')
    await expect(page.getByText('Expected answer',{exact:false}).first()).toBeVisible()
    expect(calls).toBe(0)
  }finally{await app.close()}
})

import {simulated} from './simulated.ts'
import type {Page} from '@playwright/test'

async function signIn(page:Page,fake:ReturnType<typeof simulated>){
  await page.context().route('**/tutor/connect',async route=>{
    const response=await route.fetch({maxRedirects:0})
    expect(response.status()).toBe(303)
    expect(response.headers()['referrer-policy']).toBe('no-referrer')
    await route.fulfill({status:303,headers:{location:fake.callback(response.headers().location)}})
  })
  const popup=page.context().waitForEvent('page')
  await page.getByText('Connect OpenRouter').click()
  const tab=await popup
  await expect(tab.getByText(/Return to Deutsch/)).toBeVisible()
  await tab.close()
  await page.getByRole('checkbox',{name:/credits/}).check()
  await page.getByText('Confirm and check access').click()
  await expect(page.getByText('Ready · OpenRouter free · low effort')).toBeVisible()
}
test('consent opens separately and disconnect removes plan access',async({page},info)=>{
  const fake=simulated()
  const app=await launch(info.outputPath('login.sqlite'),fake.send)
  try{
    await page.goto(app.link)
    await page.getByText('Tutor',{exact:true}).first().click()
    await signIn(page,fake)
    await page.getByText('Disconnect OpenRouter').click()
    await expect(page.getByText('Disconnected',{exact:true})).toBeVisible()
    expect(fake.requests).toHaveLength(0)
  }finally{await app.close()}
})

test('interrupted question waits across restart until explicitly dismissed',async({page},info)=>{
  const fake=simulated()
  const file=info.outputPath('pending.sqlite')
  let app=await launch(file,fake.send)
  try{
    await page.goto(app.link)
    await page.getByRole('button',{name:'Tutor',exact:true}).click()
    await signIn(page,fake)
    await page.getByLabel('Ask about German').fill('Question draft')
    await expect(page.getByText('Progress saved')).toBeVisible({timeout:1500})
    await page.reload()
    await expect(page.getByLabel('Ask about German')).toHaveValue('Question draft')
    await page.route('**/tutor/ask',route=>route.abort())
    await page.getByLabel('Ask about German').fill('Warum Grüße?')
    const sent=page.waitForRequest('**/tutor/ask')
    await page.getByText('Ask tutor',{exact:true}).click()
    await sent
    await app.close()
    app=await launch(file,fake.send)
    await page.goto(app.link)
    await expect(page.getByText(/Waiting.*Warum Grüße/)).toBeVisible()
    await expect(page.getByText('Retry request')).toBeDisabled()
    await page.getByText('Dismiss request').click()
    await expect(page.getByText('Retry request')).toHaveCount(0)
    expect(fake.requests).toHaveLength(0)
  }finally{await app.close()}
})

import {completion,deferred} from './simulated.ts'
test('review only the original interview attempt after grouped retry, then ask a question',async({page},info)=>{
  const fake=simulated()
  fake.respond=async()=>completion('<b>Use bin.</b>')
  const app=await launch(info.outputPath('review.sqlite'),fake.send)
  try{
    await page.goto(app.link)
    const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
    await click('Grammar')
    await page.getByLabel('Question set').selectOption('interview')
    const set=sets.find(s=>s.id==='interview')!
    const fields=page.locator('input[lang="de"]')
    for(const [i,q] of set.questions.entries()) await fields.nth(i).fill(i===0?'UniqueWrong':i===1?'OtherWrong':q.answer)
    await click('Check answers')
    await click('Retry missed')
    for(let i=0;i<2;i++) await fields.nth(i).fill(set.questions[i].answer)
    await click('Check answers')
    await page.getByText('Review with tutor').first().click({timeout:2500})
    await signIn(page,fake)
    await page.getByRole('button',{name:'Send review'}).dblclick()
    await expect(page.getByText('<b>Use bin.</b>')).toBeVisible()
    expect(fake.requests).toHaveLength(1)
    await expect(page.locator('aside')).toContainText('Attempt 1 · UniqueWrong')
    expect(fake.requests[0]).toContain('UniqueWrong')
    expect(fake.requests[0]).not.toContain('OtherWrong')
    await page.getByLabel('Ask about German').fill('Was bedeutet das?')
    await click('Ask tutor')
    await expect.poll(()=>fake.requests.length).toBe(2)
    expect(fake.requests[1]).toContain('Was bedeutet das?')
    await expect(page.getByText('<b>Use bin.</b>')).toBeVisible()
    await expect(page.getByText('Progress saved')).toBeVisible()
    const snapshot=await page.evaluate(async()=> (await fetch('/export')).json())
    expect(JSON.stringify(snapshot)).not.toMatch(/synthetic-owner|synthetic-token|Use bin/)
    expect(snapshot.study.lesson.history[set.questions[0].id]).toMatchObject([
      {answer:'UniqueWrong',correct:false,assisted:false},{correct:true,assisted:true}])
  }finally{await app.close()}
})

test('quota leaves independent grading available and retry is manual after reload',async({page},info)=>{
  const fake=simulated()
  const app=await launch(info.outputPath('quota.sqlite'),fake.send)
  try{
    await page.goto(app.link)
    const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
    await click('Tutor')
    await signIn(page,fake)
    await page.getByLabel('Ask about German').fill('Was ist ein Verb?')
    await click('Ask tutor')
    await expect(page.getByText(/Allowance reached/)).toBeVisible()
    await click('Grammar')
    await click('Next set')
    for(const [i,q] of sets[1].questions.entries()) await page.locator('input[lang="de"]').nth(i).fill(q.answer)
    await click('Check answers')
    await expect(page.getByText(/of \d+ correct/)).toBeVisible()
    await expect(page.getByText('Progress saved')).toBeVisible()
    await page.reload()
    await expect(page.getByText('Retry request')).toBeEnabled()
    expect(fake.requests.length).toBe(1)
    fake.respond=async()=>completion()
    await click('Retry request')
    await expect(page.getByText('Use bin.')).toBeVisible()
    expect(fake.requests.length).toBe(2)
    await expect(page.getByText('2 started · 1 completed · 1 failed')).toBeVisible()
    await expect(page.getByText('Last reply · 42 tokens')).toBeVisible()
    await click('Grammar')
    await click('Next set')
    await page.locator('input[lang="de"]').first().focus()
    await page.getByLabel('Ask about German').fill('Wie?')
    await click('Ask tutor')
    await expect(page.getByText('Use bin.')).toBeVisible()
    await click('Tutor')
    await click('Tutor')
    await expect(page.getByText('Use bin.')).toBeVisible()
  }finally{await app.close()}
})

test('late replies cannot follow edits, navigation or disconnect',async({page},info)=>{
  test.setTimeout(60000)
  const fake=simulated()
  const app=await launch(info.outputPath('stale.sqlite'),fake.send)
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  try{
    await page.goto(app.link)
    await click('Grammar')
    await click('Tutor')
    await signIn(page,fake)
    await page.getByLabel('Ask about German').fill('Was bedeutet ich?')
    for(const action of ['edit','Today','Disconnect OpenRouter']){
      const delayed=deferred()
      fake.respond=()=>delayed.promise
      const count=fake.requests.length
      await click(count?'Retry request':'Ask tutor')
      await expect.poll(()=>fake.requests.length).toBe(count+1)
      if(action==='edit') await page.locator('input[lang="de"]').first().fill('ich')
      else await click(action)
      delayed.resolve(completion('obsolete'))
      await expect(page.getByText('Retry request')).toBeVisible({timeout:2000})
      await expect(page.getByText('obsolete')).toHaveCount(0)
    }
    await expect(page.getByText('Retry request')).toBeDisabled()
  }finally{await app.close()}
})
