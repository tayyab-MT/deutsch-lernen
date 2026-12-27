import {test,expect} from './journey.ts'

test('reopen the learner with saved display preferences',async({page,learner})=>{
  await learner.open()
  const settings=page.getByRole('button',{name:'Settings'})
  await settings.click()
  const dark=page.getByLabel('Dark mode')
  const size=page.getByLabel('Text size')
  await dark.check()
  await size.selectOption('110')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('status')).toHaveText('Saved')
  await learner.restart()
  await settings.click()
  await expect(dark).toBeChecked()
  await expect(size).toHaveValue('110')
})
