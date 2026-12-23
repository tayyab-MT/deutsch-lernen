import {test, expect} from 'vitest'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openPreferences} from '../src/server/storage.ts'

test('preferences survive reopening the learner database', () => {
  const file=join(mkdtempSync(join(tmpdir(),'deutsch-')), 'test.sqlite')
  const store=openPreferences(file)
  const prefs={...store.read(), dark:true, left:245}
  store.save(prefs)
  store.close()
  const reopened=openPreferences(file)
  expect(reopened.read()).toEqual(prefs)
  reopened.close()
})
