'use client'
import {useEffect,useRef,useState} from 'react'
import {FileText,LockKeyhole,Timer,AudioLines,CodeXml} from 'lucide-react'
import {Lettering} from './brand'
import {Face} from './pass'
import type {Asset,Entry} from './catalog'
export function Media({asset:a}:{asset:Asset}){
 const video=useRef<HTMLVideoElement>(null)
 useEffect(()=>{
 const v=video.current;if(!v)return
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let visible=false
 const sync=()=>{if(visible&&!reduce.matches)v.play().catch(()=>{});else v.pause()}
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
 observer.observe(v)
 reduce.addEventListener('change',sync)
 return ()=>{observer.disconnect();reduce.removeEventListener('change',sync)}

 },[])
 if(a.type==='application/pdf')return <a className="textlink" target="_blank" rel="noreferrer" href={a.src}><FileText/> {a.alt}</a>
 if(a.type?.startsWith('video/'))return <video ref={video} loop muted playsInline preload="metadata" src={a.src} aria-label={a.alt}/>
 return <img src={a.src} alt={a.alt} loading="lazy"/>
}
function useSequence(length:number,ms:number){
 const [step,set]=useState(0)
 const scene=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const elem=scene.current!
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let active=false
 const observer=new IntersectionObserver(([e])=>{active=e.isIntersecting})
 observer.observe(elem)
 const id=window.setInterval(()=>{if(active&&!reduce.matches&&!document.hidden)set(n=>(n+1)%length)},ms)
 return ()=>{clearInterval(id);observer.disconnect()}
 },[length,ms])
 return {scene,step}
}
export function MockMusic(){
 const {scene,step}=useSequence(4,3600)
 const titles=['Hanuman Chalisa','Teeth','Pasoori','Stay']
 const artists=['Shekhar Ravjiani','5 Seconds of Summer','Coke Studio','Nore Solve']

 return <div ref={scene} className="recreation albums" role="img" aria-label="Music Library album layout with artwork from the original repository"><b>MUSIC LIBRARY</b>
 <div className="sleeves">{titles.map((a,i)=><span key={a} className={step===i?"chosen":""}><img loading="lazy" src={'/album'+(i+1)+(i?'.jpg':'.png')} alt=""/>{a}<small>{artists[i]}</small></span>)}</div>
 <div className="aplayer"><AudioLines/><span>{titles[step]}　 —　 {artists[step]}<i key={step}/></span></div></div>
}
export function Cover({p}:{p:Entry}){
 const own=p.assets.find(a=>a.src.startsWith('/media/')&&a.type!=='application/pdf')
 const tilt=(e:React.PointerEvent<HTMLDivElement>)=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||e.pointerType==='touch')return
 const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty('--yaw',((e.clientX-r.left)/r.width-.5)*16+'deg')
 el.style.setProperty('--pitch',((e.clientY-r.top)/r.height-.5)*-16+'deg')
 el.style.setProperty('--light',100*(e.clientX-r.left)/r.width+'%')
 }
 return <div className={'cover cover-'+p.id+(own?' own':'')} onPointerMove={tilt} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--pitch');e.currentTarget.style.removeProperty('--yaw')}}>
 <div className="product">
 {own?(own.thumbnail?<img src={own.thumbnail} alt={own.alt} loading="lazy"/>:<Media asset={own}/>):p.id==='lockbox'?<div className="lockscreen"><div><LockKeyhole/> SECURITY WORKBENCH</div><strong>.lockBox_<i>&gt;</i></strong><div className="prompt">strength　<b>••••••••••••</b></div><div className="meter"><i/></div></div>:
 p.id==='study-compass'?<div className="studyart"><span><Timer/> STUDY COMPASS</span><strong>25:00</strong><i/>FOCUS TIMER</div>:
 p.id==='music-library'?<div className="musicart"><span/><img src="/album3.jpg" loading="lazy" alt="Pasoori album sleeve"/><div><AudioLines/>Music Library</div></div>:
 p.id==='github-profile'?<img className="miniprofile" loading="lazy" src="/profile.gif" alt="Terminal profile"/>:
 p.id==='portfolio'?<div className="minihero"><Lettering/><div><Face mini/></div></div>:
 <div className="generic"><CodeXml/><strong>{p.title.length>50?p.title.slice(0,48)+'…':p.title}</strong><small>{p.tech.split(/[·,]/)[0].slice(0,25)}</small></div>}
 </div></div>
}
