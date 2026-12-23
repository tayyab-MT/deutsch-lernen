export const scales=[90,100,110,125]
export const bounds={left:[180,320],right:[240,420]}
export const defaults = {
  dark:false, scale:100, navigation:true, tutor:false, left:232, right:310
}
export type Preferences = typeof defaults
export function valid(value:unknown): value is Preferences {
  if (!value || typeof value !== 'object') return false
  const p=value as Preferences
  return Object.keys(p).length===Object.keys(defaults).length &&
    [p.dark,p.navigation,p.tutor].every(v=>typeof v==='boolean') &&
    scales.includes(p.scale) &&
    Number.isInteger(p.left) && p.left>=bounds.left[0] && p.left<=bounds.left[1] &&
    Number.isInteger(p.right) && p.right>=bounds.right[0] && p.right<=bounds.right[1]
}
