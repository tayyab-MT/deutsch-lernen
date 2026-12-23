import {test, expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'

test.use({channel:'chrome'})
test('an immediate refresh keeps a menu change',async ({page},info)=>{
  const app=await launch(info.outputPath('refresh.sqlite'))
  try {
    await page.goto(app.link)
    await page.getByRole('button',{name:'Hide menu'}).click()
    await page.reload()
    await expect(page.getByRole('button',{name:'Show menu'})).toBeVisible({timeout:1500})
  } finally {await app.close()}
})
