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
    await page.locator('textarea').first().fill('sein')
    await expect(page.getByText('Progress saved')).toBeVisible()
    await app.close();app=await launch(file)
    await page.goto(app.link)
    await page.getByRole('button',{name:'Vocabulary',exact:true}).click()
    await expect(page.locator('textarea').first()).toHaveValue('sein')
    await page.getByRole('button',{name:'Grammar',exact:true}).click()
    await page.getByText('Look up German word').click()
    await page.getByRole('dialog',{name:'Word lookup',exact:true}).getByLabel('German word',{exact:true}).fill('Berufe')
    await expect(page.getByRole('dialog')).toContainText('occupation')
    await expect(page.getByRole('dialog')).not.toContainText('Was sind Sie')
    await page.keyboard.press('Escape')
    await expect(page.getByText('Look up German word')).toBeFocused()
  }finally{await app.close()}
})

test('check stable grouped sets and review independently on Day 2',async({page},info)=>{
  const app=await launch(info.outputPath('recall.sqlite'))
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  async function answer(values:string[]){for(const [i,value] of values.entries())await page.locator('textarea').nth(i).fill(value)}
  try{
    await page.goto(app.link)
    await button('Vocabulary').click()
    await page.getByLabel('Practice direction').selectOption('production')
    await button('Start recall set').click()
    await answer(['sein','haben','kommen'])
    await button('Reveal answer').nth(1).click()
    await button('Check vocabulary set').click()
    await expect(page.getByText('Independent production · 1 correct of 1 attempts',{exact:true})).toBeVisible()
    await expect(page.getByText('Set checked. 3 of 3 correct.',{exact:true})).toBeVisible()
    await button('Next recall set').click()
    await answer(['wohnen','lernen','sprechen'])
    await button('Check vocabulary set').click()
    await expect(page.getByText('Independent production · 4 correct of 4 attempts',{exact:true})).toBeVisible()
    await button('Today').click()
    await button('Next day').click()
    await button('Review Day 1 vocabulary').click()
    await button('Start recall set').click()
    await answer(['sein','haben','kommen'])
    await button('Check vocabulary set').click()
    await expect(page.getByText('Independent production · 7 correct of 7 attempts',{exact:true})).toBeVisible()
    await expect(page.getByText('Set checked. 3 of 3 correct.',{exact:true})).toBeVisible()
  }finally{await app.close()}
})

test('use authored word links by keyboard and inspect vocabulary in both themes',async({page},info)=>{
  const app=await launch(info.outputPath('appearance.sqlite'))
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  try{
    await page.goto(app.link)
    await button('Grammar').click()
    await page.getByText('Verb table and grammar terms',{exact:true}).click()
    await button('Look up sein').focus()
    await page.keyboard.press('Enter')
    const lookup=page.getByRole('dialog',{name:'Word lookup',exact:true})
    await expect(lookup).toContainText('to be')
    await expect(lookup).toContainText('gewesen')
    await expect(lookup).not.toContainText('Ich bin heute hier.')
    await lookup.getByLabel('German word',{exact:true}).fill('not-in-the-bank')
    await expect(lookup).toContainText('No prepared meaning for this word.')
    await page.keyboard.press('Escape')
    await expect(button('Look up sein')).toBeFocused()
    await button('Vocabulary').click()
    await page.getByLabel('Find a word or category').fill('Vorstellungsgespräch')
    await expect(page.getByRole('table')).toContainText('das Vorstellungsgespräch')
    await expect(page.getByRole('region',{name:'Entry details'})).toContainText('Vorstellungsgespräche')
    await button('Tutor').click()
    for(const dark of [false,true]){
      for(const size of ['90','100','110','125']){
        await button('Settings').click()
        await page.getByLabel('Dark mode').setChecked(dark)
        await page.getByLabel('Text size').selectOption(size)
        await button('Done').click()
        await expect(page.getByRole('region',{name:'Entry details'})).toBeVisible()
      }
      await page.screenshot({path:info.outputPath(dark?'vocabulary-dark.png':'vocabulary-light.png')})
    }
  }finally{await app.close()}
})

test('browsing another active answer counts as assistance and completion stays under learner control',async({page},info)=>{
  const app=await launch(info.outputPath('exposure.sqlite'))
  const button=(name:string)=>page.getByRole('button',{name,exact:true})
  try{
    await page.goto(app.link)
    await button('Vocabulary').click()
    await button('Start recall set').click()
    await button('Browse library').click()
    await button('Skip known item').click()
    await expect(page.getByRole('region',{name:'Entry details'})).toContainText('to have')
    await page.getByLabel('Find a word or category').fill('kommen')
    await expect(page.getByRole('region',{name:'Entry details'})).toContainText('to come')
    await button('Resume saved set').click()
    for(const [i,value] of ['to be','to have','to come'].entries())await page.locator('textarea').nth(i).fill(value)
    await button('Check vocabulary set').click()
    await expect(page.getByText('Independent recognition · 0 correct of 0 attempts',{exact:true})).toBeVisible()
    await button('Mark complete').click()
    await button('Today').click()
    await expect(page.getByRole('button',{name:/Vocabulary 45 min Complete/})).toBeVisible()
    await button('Vocabulary').click()
    await expect(button('Mark unfinished')).toBeVisible()
  }finally{await app.close()}
})
