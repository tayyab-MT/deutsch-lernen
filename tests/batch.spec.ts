import {test,expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'
import {simulated,completion,deferred} from './simulated.ts'
import {openWorkspace} from '../src/server/storage.ts'
import {emptyActivity} from '../src/shared/literacy.ts'
test.use({channel:'chrome'})
test('integrate writing, independent speaking and resumable diagnostic with no microphone',async({page},info)=>{
  const file=info.outputPath('batch.db')
  let app=await launch(file)
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  try{
    await page.goto(app.link)
    await click('Writing');await page.getByLabel('Your draft',{exact:true}).fill('Vielen Dank für die Einladung. Dienstag um zehn Uhr passt mir.')
    await click('Save submitted revision')
    await expect(page.getByRole('region',{name:'Frozen writing revision'})).toContainText('Dienstag')
    await page.getByLabel('Your draft',{exact:true}).fill('Neue Fassung. Grüße!')
    await click('Speaking')
    await expect(page.getByRole('heading',{name:'Independent speaking practice'})).toBeVisible()
    await click('Mark task complete')
    await expect(page.getByText('1 of 4 tasks complete',{exact:false})).toBeVisible()
    await page.getByLabel('Speaking task').selectOption('part-time')
    await expect(page.getByRole('heading',{name:'Ask about part-time work',exact:true})).toBeVisible()
    await expect(page.locator('audio,video')).toHaveCount(0)
    await click('Today');await click('Diagnostic and assessment');await click('Start or resume diagnostic')
    await page.getByLabel('Ich ___ Sam.',{exact:true}).fill('bi')
    await expect(page.getByText('Progress saved')).toBeVisible()
    await app.close();app=await launch(file);await page.goto(app.link)
    await click('Writing');await expect(page.getByLabel('Your draft',{exact:true})).toHaveValue('Neue Fassung. Grüße!')
    await expect(page.getByRole('region',{name:'Frozen writing revision'})).toContainText('Vielen Dank')
    await click('Speaking');await expect(page.getByLabel('Speaking task')).toHaveValue('part-time')
    await page.getByLabel('Speaking task').selectOption('introduction');await expect(page.getByRole('button',{name:'Mark task unfinished'})).toBeVisible()
    await click('Today');await click('Diagnostic and assessment');await expect(page.getByLabel('Ich ___ Sam.',{exact:true})).toHaveValue('bi')
    await click('Preview proposed allocation');await expect(page.getByText('Total: 300 minutes',{exact:true})).toBeVisible()
    await click('Accept allocation');await click('Back to overview');await expect(page.getByText('Assessment · 45 min · Total with sections: 300 min',{exact:true})).toBeVisible()
  }finally{await app.close()}
})

test('writing feedback stays revision-specific, handles quota and is absent after restart',async({page},info)=>{
  const fake=simulated(),file=info.outputPath('writing.db')
  const seed=openWorkspace(file)
  seed.saveStudy({...seed.progress().study,literacy:{reading:{...emptyActivity,current:'facts',notes:[{id:'private',revision:1,block:'profile',start:0,end:5,quote:'Hallo',text:'PRIVATE-ANNOTATION-DO-NOT-SEND'}]}}},0);seed.close()
  let app=await launch(file,fake.send)
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  try{
    await page.goto(app.link);await click('Tutor')
    const popup=page.waitForEvent('popup');await click('Continue with ChatGPT');const consent=await popup
    await consent.goto(fake.callback(consent.url()));await consent.close()
    await page.getByText('I verified app credits and automatic purchases are off.').check()
    await click('Confirm and check access');await expect(page.getByText('Ready ·',{exact:false})).toBeVisible()
    await click('Writing');await page.getByLabel('Your draft',{exact:true}).fill('Ich habe eine Termin.');await click('Save submitted revision')
    fake.respond=async()=>completion(JSON.stringify({summary:'Check the article.',issues:[{quote:'eine Termin',occurrence:1,kind:'language',explanation:'Masculine accusative.',replacement:'einen Termin'}],alternatives:['Ich habe am Dienstag einen Termin.'],vocabulary:['der Termin'],level:'A1, unofficial'}))
    await click('Request feedback for this revision');await expect(page.getByRole('region',{name:'Writing feedback'})).toContainText('Masculine accusative.')
    expect(fake.requests[0]).not.toContain('PRIVATE-ANNOTATION-DO-NOT-SEND')
    const snapshot=await (await page.request.get(app.origin+'/export')).json()
    expect(JSON.stringify(snapshot)).not.toContain('Masculine accusative.')
    await expect(page.getByLabel('Your draft',{exact:true})).toHaveValue('Ich habe eine Termin.')
    const gate=deferred();fake.respond=()=>gate.promise
    await click('Request feedback for this revision');await expect.poll(()=>fake.requests.length).toBe(2)
    await page.getByLabel('Your draft',{exact:true}).fill('Ich habe einen Termin.')
    gate.resolve(completion(JSON.stringify({summary:'OLD REPLY',issues:[],alternatives:[],vocabulary:[],level:null})))
    await expect(page.getByText('OLD REPLY')).toHaveCount(0)
    fake.respond=async()=>new Response('',{status:429})
    await click('Request feedback for this revision');await expect(page.getByText('Allowance reached. Continue independently or retry manually.',{exact:true})).toBeVisible()
    await expect(page.getByText('Progress saved')).toBeVisible()
    await app.close();app=await launch(file,fake.send);await page.goto(app.link);await click('Writing')
    await expect(page.getByRole('region',{name:'Writing feedback'})).toHaveCount(0)
    await expect(page.getByLabel('Your draft',{exact:true})).toHaveValue('Ich habe einen Termin.')
  }finally{await app.close()}
})
