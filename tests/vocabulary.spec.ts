import {test,expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'
test.use({channel:'chrome'})
test('save a vocabulary answer, reopen and inspect grammatical lookup',async({page},info)=>{
  const file=info.outputPath('words.sqlite')
  let app=await launch(file)
  try{
    await page.goto(app.link)
    await page.getByRole('button',{name:'Vocabulary',exact:true}).click()
    await page.getByLabel('Practice direction').selectOption('production')
    await page.getByText('Start recall set').click()
    await page.getByLabel('to be (include noun article)').fill('sein')
    await expect(page.getByText('Progress saved')).toBeVisible()
    await app.close();app=await launch(file)
    await page.goto(app.link)
    await page.getByRole('button',{name:'Vocabulary',exact:true}).click()
    await page.getByText('Start recall set').click()
    await expect(page.getByLabel('to be (include noun article)')).toHaveValue('sein')
    await page.getByRole('button',{name:'Grammar',exact:true}).click()
    await page.getByText('Look up German word').click()
    await page.getByLabel('German word',{exact:true}).fill('Berufe')
    await expect(page.getByRole('dialog')).toContainText('occupation')
    await expect(page.getByRole('dialog')).not.toContainText('Was sind Sie')
    await page.keyboard.press('Escape')
    await expect(page.getByText('Look up German word')).toBeFocused()
  }finally{await app.close()}
})
