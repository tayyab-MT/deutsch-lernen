import {test, expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'

test.use({channel:'chrome'})
test('resume an unfinished answer after restart, advance and revisit',async({page},info)=>{
  const file=info.outputPath('study.sqlite')
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  const first=await launch(file)
  try {
    await page.goto(first.link)
    await button('Writing').click()
    await page.getByLabel('Your draft').fill('Ich heiße Änne.')
    await expect(page.getByText('Progress saved')).toBeVisible()
  } finally {await first.close()}
  const next=await launch(file)
  try{
    await page.goto(next.link)
    await button('Resume learning').click()
    await expect(page.getByLabel('Your draft')).toHaveValue('Ich heiße Änne.')
    await button('Back to overview').click()
    await button('Next day').click()
    await expect(page.getByText('Writing · In progress')).toBeVisible()
    await button('Previous day').click()
    await button('Resume learning').click()
    await button('Mark complete').click()
    await button('Back to overview').click()
    await expect(page.getByText('1 of 7 complete')).toBeVisible()
  } finally {await next.close()}
})

test('transfer and restore without losing the previous draft',async({page},info)=>{
  const app=await launch(info.outputPath('restore.sqlite'))
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  try {
    await page.goto(app.link)
    await click('Writing')
    const draft=page.getByLabel('Your draft')
    await draft.fill('Änne')
    await expect(page.getByText('Progress saved')).toBeVisible()
    await click('Settings')
    await click('Backups')
    await click('Create backup')
    await expect(page.getByText('Backup created')).toBeVisible()
    const download=page.waitForEvent('download')
    await page.getByText('Export data').click()
    const file=info.outputPath('export.json')
    await (await download).saveAs(file)
    await page.keyboard.press('Escape')
    await draft.fill('Lea')
    await expect(page.getByText('Progress saved')).toBeVisible()
    await click('Settings')
    await click('Backups')
    await page.getByLabel('Import data').setInputFiles(file)
    let release!:()=>void
    const gate=new Promise<void>(resolve=>{release=resolve})
    await page.route('**/restore',async route=>{
      await gate
      await route.continue()
    })
    await click('Confirm restore')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeVisible()
    release()
    await click('Resume learning')
    await expect(draft).toHaveValue('Änne')
    await click('Settings')
    await click('Backups')
    await page.getByRole('button',{name:/Recovery/}).first().click()
    await click('Confirm restore')
    await click('Resume learning')
    await expect(draft).toHaveValue('Lea')
  } finally {await app.close()}
})
