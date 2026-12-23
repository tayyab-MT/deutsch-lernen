import {test,expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'
import sets from '../content/exercises/introductions.json' with {type:'json'}

test.use({channel:'chrome'})
test('complete the lesson with a hint, restart, retry and keep original answers',async({page},info)=>{
  test.setTimeout(90000)
  const file=info.outputPath('grammar.sqlite')
  const click=(name:string)=>page.getByRole('button',{name,exact:true}).click()
  const answers=page.locator('input[lang="de"]')
  const saved=()=>expect(page.getByText('Progress saved')).toBeVisible()
  let app=await launch(file)
  try {
    await page.goto(app.link)
    await click('Grammar')
    await click('subject')
    await expect(page.getByRole('searchbox')).toHaveValue('subject')
    await click('Hint 1')
    await answers.first().fill('du')
    await saved()
    await app.close()
    app=await launch(file)
    await page.goto(app.link)
    await click('Resume learning')
    await expect(answers.first()).toHaveValue('du')
    for(const [index,set] of sets.entries()){
      await expect(page.getByRole('heading',{name:set.title,exact:true})).toBeVisible()
      if(set.id==='interview') await expect(page.getByText('Pronouns',{exact:true})).toBeVisible()
      for(const [i,q] of set.questions.entries()){
        if(index!==0 || i!==0) await answers.nth(i).fill(q.answer)
      }
      await click('Check answers')
      if(index===0){
        await click('Retry 1')
        await answers.first().fill('ich')
        await click('Check answers')
        await expect(page.locator('form').getByText('du',{exact:true}).first()).toBeVisible()
        await expect(page.getByText('Expected answer',{exact:false})).toBeVisible()
        await expect(page.getByText('Assisted',{exact:true}).first()).toBeVisible()
      }
      await saved()
      if(index<sets.length-1) await click('Next set')
    }
    await click('Back to overview')
    await expect(page.getByText('1 of 7 complete')).toBeVisible()
  } finally {await app.close()}
})
