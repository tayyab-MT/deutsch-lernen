import {authorize} from './authorize.ts'
import {test as base, expect, type Page} from '@playwright/test'
import {launch} from '../src/server/app.ts'

export {expect}

export async function openDay(page:Page){
  const menu=page.getByRole('navigation').locator('details').filter({hasText:'Day 1'})
  await menu.waitFor()
  if(await menu.getAttribute('open')===null) await menu.locator('summary').click()
}

type Learner={
  open():Promise<void>
  openDay():Promise<void>
  restart():Promise<void>
}

export const test=base.extend<{learner:Learner}>({
  learner:async({page},use,info)=>{
    const file=info.outputPath('learner.sqlite')
    const start=()=>launch(file,async()=>{throw Error('Offline practice')})
    let app=await start()
    async function open(){
      await authorize(page.context(),app)
      await page.goto(app.origin)
      await expect(page.getByRole('button',{name:'Settings'})).toBeVisible()
    }
    try{
      await use({
        open,
        openDay:()=>openDay(page),
        async restart(){
          await app.close()
          app=await start()
          await open()
        }
      })
    }finally{await app.close()}
  }
})
