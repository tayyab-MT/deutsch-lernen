import {test, expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'

test.use({channel:'chrome'})
test('customise panels by keyboard, focus and reopen',async ({page},info)=>{
  const file=info.outputPath('learner.sqlite')
  const app=await launch(file)
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  const handle=(name:string)=>page.getByRole('separator',{name})
  try {
    await page.goto(app.link)
    await expect(page.getByRole('heading',{name:'Sich vorstellen'})).toBeVisible()
    await button('Tutor').click()
    await handle('Tutor width').press('ArrowLeft')
    await handle('Navigation width').press('ArrowRight')
    await button('Settings').click()
    await page.getByLabel('Dark mode').check()
    await page.getByLabel('Text size').selectOption('110')
    await page.keyboard.press('Escape')
    await button('Focus').click()
    await expect(page.getByRole('navigation')).toBeHidden()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation')).toBeVisible()
    await expect(page.getByRole('status')).toHaveText('Saved')
  } finally {await app.close()}
  const next=await launch(file)
  try {
    await page.goto(next.link)
    await expect(handle('Navigation width')).toHaveAttribute('aria-valuenow','242')
    await expect(handle('Tutor width')).toHaveAttribute('aria-valuenow','320')
    await button('Settings').click()
    await expect(page.getByLabel('Dark mode')).toBeChecked()
    await expect(page.getByLabel('Text size')).toHaveValue('110')
  } finally {await next.close()}
})
