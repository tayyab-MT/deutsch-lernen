import {test,expect} from './journey.ts'

test('launch Day 1, browse sections and return from focus mode',async({page,learner})=>{
  await learner.open()
  await expect(page.getByRole('heading',{name:'Sich vorstellen'})).toBeVisible()
  const nav=page.getByRole('navigation')
  const grammar=nav.getByRole('button',{name:'Grammar'})
  await expect(grammar).toBeHidden()
  await learner.openDay()
  await expect(grammar).toBeVisible()
  await page.getByRole('button',{name:'Focus',exact:true}).click()
  await expect(nav).toBeHidden()
  await page.keyboard.press('Escape')
  await expect(nav).toBeVisible()
})
