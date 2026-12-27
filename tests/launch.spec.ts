import {authorize} from './authorize.ts'
import {test,expect} from '@playwright/test'
import {launch} from '../src/server/app.ts'

test('private launch protects preferences', async ({context},info)=>{
  const {request}=context
  const app=await launch(info.outputPath('private.sqlite'))
  try {
    expect((await request.get(app.origin)).status()).toBe(403)
    await authorize(context,app)
    expect((await request.get(app.origin+'/preferences')).status()).toBe(200)
    expect((await request.post(app.origin+'/preferences',{headers:{Origin:'https://example.com'},data:{}})).status()).toBe(403)
    expect((await request.post(app.origin+'/preferences',{headers:{Origin:app.origin},data:{}})).status()).toBe(400)
  } finally {await app.close()}
})
