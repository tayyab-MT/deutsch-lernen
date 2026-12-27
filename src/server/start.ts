import {mkdirSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {spawn} from 'node:child_process'
import {config} from '../shared/config.ts'
import {launch} from './app.ts'

const dir=join(process.env.LOCALAPPDATA || homedir(),'Deutsch')
mkdirSync(dir,{recursive:true})
const app=await launch(join(dir,'learner.sqlite'),fetch,new URL('../../.env',import.meta.url))
console.log(config.app.name+' running. Keep this window open. Ctrl+C to stop.')
if (process.platform==='win32' && process.argv.includes('--open')) {
  spawn('rundll32.exe',['url.dll,FileProtocolHandler',app.link],{windowsHide:true})
    .on('error',()=>console.error('Could not launch the browser.'))
} else if(process.stdout.isTTY) console.log('Private local link (do not share):',app.link)
process.once('SIGINT',()=>void app.close())
