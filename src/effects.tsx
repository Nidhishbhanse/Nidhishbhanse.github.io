'use client'
import {useRef,useEffect} from 'react'

const limit=(n:number)=>Math.min(1,Math.max(0,n))
const mix=(a:number,b:number,q:number)=>a+(b-a)*q
const smooth=(t:number)=>{const u=limit(t);return u*u*(3-2*u)}

export function Field({theme}:{theme:string}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const node=ref.current!,ctx=node.getContext('2d')!
 const begin=performance.now()
 const color=getComputedStyle(node).getPropertyValue('--rgb').trim()
 const mode=matchMedia('(prefers-reduced-motion:reduce)')
 let width=0,height=0,raf=0,targetX=.6,targetY=.54,x=.6,y=.54,live=true,last=0
 function ready(){if(!raf&&live)raf=requestAnimationFrame(draw)}
 function resize(){
 width=node.offsetWidth;height=node.offsetHeight
 const d=Math.min(1.6,devicePixelRatio)
 node.width=Math.round(width*d);node.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);ready()
 }
 function point(e:PointerEvent){targetX=e.clientX/innerWidth;targetY=e.clientY/innerHeight;ready()}
 const io=new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live)ready()});io.observe(node)
 const ro=new ResizeObserver(resize); ro.observe(node)
 function draw(now:number){
 raf=0;if(!live||!height)return
 if(now-last<30&&!mode.matches){ready();return}last=now
 const time=mode.matches?0:Math.min(now-begin,4000)*.00018,p=mode.matches?0:limit(scrollY/height)
 x=mix(x,targetX,.065);y=mix(y,targetY,.065)
 const mx=mode.matches?.7:x,my=mode.matches?.5:y
 const mob=width<760
 ctx.clearRect(0,0,width,height)
 const cols=Math.round(width/12)+24,rows=44
 const gap=width/(cols-24),offset=(time*.38+p*7)%1
 const prevX=new Float32Array(cols),prevY=new Float32Array(cols)
 for(let r=0;r<=rows;r++){
 const z=(r+offset)/rows,q=Math.pow(z,1.6)
 ctx.beginPath()
 const coords=[]
 for(let j=0;j<cols;j++){
 const a=(j-12)*gap
 const u=a/width
 const xx=a+(u-.65)*width*q*.29+(mx-.5)*58*z
 const bend=mix(.93,.43,smooth((u-.36)*1.6))
 const hill=.10*Math.sin(5.7*u+1.7+z*4+time)+.06*Math.cos(u*11.4-z*6+time*1.8)+.048*Math.sin(u*15+time-z*3.7)
 const bump=.065*Math.exp(-Math.pow((u-mx)*5,2))*Math.cos(z*7-3*my)
 const yy=height*((mob?.44:.20)+bend*(mob?.51:.74)+(hill-bump)*(mob?.42:.86)+q*.32+.125*(my-.5)+p*(.11-.39*q)-p*.15*Math.sin(u*7+q))
 coords.push([xx,yy])
 if(j===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy)
 }
 ctx.lineWidth=r%5===0?.96:.65
 ctx.strokeStyle='rgba('+color+','+(.08+.43*Math.sin(z*3.1)*(1-.4*q))+')';ctx.stroke()
 ctx.beginPath()
 for(let j=0;j<cols;j++){
 const [a,b]=coords[j]
 if(r>0){ctx.moveTo(prevX[j],prevY[j]);ctx.lineTo(a,b)}
 prevX[j]=a;prevY[j]=b
 if((r*11+j*7)%83===0){ctx.fillStyle='rgba('+color+','+Math.sin(z*Math.PI)+')';ctx.fillRect(a-1,b-1,2,2)}
 }
 ctx.lineWidth=.55;ctx.strokeStyle='rgba('+color+','+(.08+.23*Math.sin(z*3.1))+')';ctx.stroke()
 }
 for(let i=0;i<105;i++){
 const a=((i*.618)%1)*width+Math.sin(time*1.75+i)*8+mx*11
 const b=(((i*.371-time*.017*(1+i%4))%1+1)%1)*height
 const s=i%7===0?2:1
 ctx.fillStyle='rgba('+color+','+(.34+.28*Math.sin(i+time*4))+')';ctx.fillRect(a,b,s,s)
 }
 if(!mode.matches&&(now-begin<4000||Math.abs(x-targetX)+Math.abs(y-targetY)>.003))ready()
 }
 resize()
 window.addEventListener('scroll',ready,{passive:true});window.addEventListener('pointermove',point,{passive:true});mode.addEventListener('change',ready)
 return ()=>{cancelAnimationFrame(raf);io.disconnect();ro.disconnect();window.removeEventListener('scroll',ready);window.removeEventListener('pointermove',point);mode.removeEventListener('change',ready)}
 },[theme])
 return <canvas className="field" ref={ref} aria-hidden="true"/>
}

export function useDepth(){
 useEffect(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 const blocks=[...document.querySelectorAll<HTMLElement>('[data-depth]')],hero=document.querySelector<HTMLElement>('.scene')
 const mast=document.querySelector('header')
 let pending=0
 function update(){
 pending=0
 const H=innerHeight
 const p=media.matches?0:limit(scrollY/H)
 hero?.style.setProperty('--dive',String(p))
 hero?.classList.toggle('past-intro',p>.27)
 mast?.classList.toggle('scrolled',scrollY>50)
 for(const el of blocks){
 const {top,height}=el.getBoundingClientRect()
 const norm=media.matches?0:Math.max(-1,Math.min(1,(top+height/2-H*.51)/((height+H)/2)))
 el.style.setProperty('--turn',norm.toFixed(4))
 }
 }
 function schedule(){if(!pending)pending=requestAnimationFrame(update)}
 update()
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);media.addEventListener('change',schedule)
 const resize=new ResizeObserver(schedule);resize.observe(document.body)
 return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',schedule);resize.disconnect();cancelAnimationFrame(pending)}
 },[])
}
