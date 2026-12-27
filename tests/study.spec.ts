import {test,expect} from './journey.ts'

test('transfer a draft and recover the version replaced by the import',async({page,learner},info)=>{
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  const draft=page.getByLabel('Your draft')
  const upload=page.getByLabel('Import data')
  async function writing(){
    await learner.openDay()
    await page.getByRole('navigation').getByRole('button',{name:'Writing'}).click()
  }
  async function backups(){
    await click('Settings')
    await click('Backups')
  }

  await learner.open()
  await writing()
  await draft.fill('Ich heiße Änne.')
  await expect(page.getByText('Progress saved')).toBeVisible()
  await backups()
  await click('Create backup')
  await expect(page.getByText('Backup created')).toBeVisible()
  const download=page.waitForEvent('download')
  await page.getByRole('link',{name:'Export data'}).click()
  const file=info.outputPath('export.json')
  await (await download).saveAs(file)
  await page.keyboard.press('Escape')

  await draft.fill('Ich heiße Lea.')
  await expect(page.getByText('Progress saved')).toBeVisible()
  await backups()
  await upload.setInputFiles({name:'broken.json',mimeType:'application/json',buffer:Buffer.from('{')})
  await expect(page.getByText(/Choose a valid .* JSON export/)).toBeVisible()
  await learner.restart()
  await writing()
  await expect(draft).toHaveValue('Ich heiße Lea.')

  await backups()
  await upload.setInputFiles(file)
  let release!:()=>void
  const gate=new Promise<void>(resolve=>{release=resolve})
  await page.route('**/restore',async route=>{
    await gate
    await route.continue()
  },{times:1})
  await click('Confirm restore')
  try{
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeVisible()
  }finally{release()}
  await expect(page.getByRole('dialog')).toBeHidden()
  await writing()
  await expect(draft).toHaveValue('Ich heiße Änne.')

  await backups()
  await page.getByRole('button',{name:/Recovery/}).click()
  await click('Confirm restore')
  await expect(page.getByRole('dialog')).toBeHidden()
  await writing()
  await expect(draft).toHaveValue('Ich heiße Lea.')
})
