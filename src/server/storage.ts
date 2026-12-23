import {sql} from 'drizzle-orm'
import {drizzle} from 'drizzle-orm/node-sqlite'
import {defaults,valid,type Preferences} from '../shared/preferences.ts'

export function openPreferences(file:string) {
  const db=drizzle(file)
  db.run('CREATE TABLE IF NOT EXISTS preferences (id INTEGER PRIMARY KEY, data TEXT NOT NULL)')
  return {
    read():Preferences {
      const row=db.get<{data:string}>('SELECT data FROM preferences WHERE id=1')
      const data=row && JSON.parse(row.data)
      return valid(data) ? data : {...defaults}
    },
    save(prefs:Preferences) {
      if (!valid(prefs)) throw new Error('Invalid settings')
      db.run(sql`INSERT OR REPLACE INTO preferences VALUES (1, ${JSON.stringify(prefs)})`)
    },
    close:()=>db.$client.close()
  }
}
