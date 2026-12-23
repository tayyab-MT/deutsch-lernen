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
