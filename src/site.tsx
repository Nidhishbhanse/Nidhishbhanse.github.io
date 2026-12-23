import {Portfolio,Case} from './portfolio'
import {originals,type Entry} from './catalog'
import edits from '../content.json'
const changes=edits as Entry[]
const items=[...changes.filter(e=>!originals.some(o=>o.id===e.id)), ...originals.map(o=>changes.find(e=>e.id===o.id)||o)]
export const stories=items.filter(e=>e.kind==='project'||e.kind==='research')
export function Site({slug}:{slug:string}){
 if(!slug)return <Portfolio items={items}/>
 const i=stories.findIndex(e=>e.id===slug)
 return <Case item={stories[i]} next={stories[(i+1)%stories.length]}/>
}
