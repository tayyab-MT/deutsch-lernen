import {test,expect} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openWorkspace} from '../src/server/storage.ts'
import {emptyVocabulary,submitRecall,dueEntries} from '../src/shared/vocabulary-study.ts'
test('preserve vocabulary drafts, separate recall evidence and due state across transfer',()=>{
  const root=mkdtempSync(join(tmpdir(),'lexicon-'))
  const store=openWorkspace(join(root,'first.db'))
  const initial={...emptyVocabulary,selected:'beruf',direction:'production' as const,drafts:{beruf:'der Beruf'}}
  const next=submitRecall(initial,['beruf'],1,'set-1')
  expect(next.attempts).toMatchObject([{correct:true,assisted:false,direction:'production'}])
  expect(submitRecall(next,['beruf'],1,'set-1').attempts).toHaveLength(1)
  expect(dueEntries(next,1)).toHaveLength(0)
  expect(dueEntries(next,2).map(e=>e.id)).toEqual(['beruf'])
  const {study,version}=store.progress()
  store.saveStudy({...study,vocabulary:next},version)
  const second=openWorkspace(join(root,'second.db'))
  second.restore(store.snapshot(),0)
  expect(second.progress().study.vocabulary).toEqual(next)
  store.close();second.close()
})
