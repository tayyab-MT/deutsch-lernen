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
  await page.getByText('Continue with ChatGPT').click()
  const tab=await popup
  await expect(tab.getByText(/Return to Deutsch/)).toBeVisible()
  await tab.close()
  await page.getByRole('checkbox',{name:/credits/}).check()
  await page.getByText('Confirm and check access').click()
  await expect(page.getByText('Ready · Sol medium')).toBeVisible()
}
test('consent opens separately and disconnect removes plan access',async({page},info)=>{
  const fake=simulated()
  const app=await launch(info.outputPath('login.sqlite'),fake.send)
  try{
    await page.goto(app.link)
    await page.getByText('Tutor',{exact:true}).first().click()
    await signIn(page,fake)
    await page.getByText('Disconnect ChatGPT').click()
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
