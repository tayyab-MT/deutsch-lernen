export const defaults = {
  dark:false, scale:100, navigation:true, tutor:false, left:232, right:310
}
export type Preferences = typeof defaults
export function valid(value:unknown): value is Preferences {
  if (!value || typeof value !== 'object') return false
  const p=value as Preferences
  return Object.keys(p).length===Object.keys(defaults).length &&
    [p.dark,p.navigation,p.tutor].every(v=>typeof v==='boolean') &&
    [90,100,110,125].includes(p.scale) &&
    Number.isInteger(p.left) && p.left>=180 && p.left<=320 &&
    Number.isInteger(p.right) && p.right>=240 && p.right<=420
}
