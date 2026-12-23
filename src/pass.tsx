'use client'
import {useEffect,useRef,useState} from 'react'
import {Nfc,Pointer} from 'lucide-react'

export function Emblem(){return <svg className="emblem" viewBox="0 0 80 39" fill="currentColor" aria-hidden="true"><path d="M0 37V2H9L26 23V2H35V37H26L9 16V37ZM39 2H63L69 8V16L65 19L70 23V31L64 37H39ZM48 10V16H59L61 14V12L59 10ZM48 23V29H59L61 27V25L59 23Z" fillRule="evenodd"/><path fill="var(--hot)" d="M73 30H80V37H73Z"/></svg>}
export function Face({mini=false}:{mini?:boolean}){
 return <span className="face">
 <span className="badgeTop"><Emblem/><i className="slot"/><Nfc size={28}/></span>
 <span className="photo"><img src="/nidhish.jpg" alt={mini?'':'Nidhish Bhanse'}/><span className="stripe"/><span className="rolecode">NB — DEV</span></span>
 <span className="passname">Nidhish Bhanse</span>
 <span className="passrole">Developer &amp; Researcher</span>
 <span className="idfoot"><i className="bars"/><span className="slashes"/></span>
 </span>
}

export default function Pass(){
 const [side,setSide]=useState(false)
 const stage=useRef<HTMLDivElement>(null)
 const ignore=useRef(false)
 useEffect(()=>{
 const root=stage.current!,obj=root.querySelector<HTMLElement>('.swing')!,card=root.querySelector<HTMLElement>('.lanyard')!,hit=root.querySelector<HTMLElement>('.badge')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const begin=performance.now()
 const inCase=!!root.closest(".pass-photo")
 let x=0,y=0,dx=0,dy=0,tx=0,ty=0,px=0,py=0,pan=0,pitch=0,active=false,ox=0,oy=0,start=0,startY=0,last=0,frame=0,visible=true,w=0,h=0
 function startFrame(){if(!frame&&visible)frame=requestAnimationFrame(step)}
 function measure(){w=hit.offsetWidth;h=hit.offsetHeight;startFrame()}
 const ro=new ResizeObserver(measure);ro.observe(root);ro.observe(hit);measure()
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)startFrame()});io.observe(root)
 function down(e:PointerEvent){
 if(active||e.button!==0)return
 ignore.current=false;active=true;hit.setPointerCapture(e.pointerId);ox=e.clientX-x;oy=e.clientY-y;start=e.clientX;startY=e.clientY
 hit.classList.add('grabbed');startFrame()
 }
 function move(e:PointerEvent){
 if(!visible)return
 px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2
 if(active){
 tx=Math.max(-w*.68,Math.min(w*.68,e.clientX-ox))
 ty=Math.max(-h*.24,Math.min(h*.18,e.clientY-oy))
 if(Math.abs(e.clientX-start)>5||Math.abs(e.clientY-startY)>6)ignore.current=true
 }
 startFrame()
 }
 function up(e:PointerEvent){if(!active)return;if(e.type==="pointerup"&&Math.hypot(e.clientX-start,e.clientY-startY)>7)ignore.current=true;active=false;tx=ty=0;hit.classList.remove('grabbed');startFrame()}
 function step(t:number){
 frame=0;if(!visible)return
 const dt=Math.min((t-last||16)/1000,.034);last=t
 const still=reduced.matches,scroll=still?0:inCase?0:Math.max(0,Math.min(1,(window.scrollY-(innerWidth<761?root.offsetTop-130:0))/(window.innerHeight*.87))),clock=still?0:Math.min(4,(t-begin)*.001)
 const spring=active?300:43,damp=active?28:5.75
 dx+=((tx-x)*spring-dx*damp)*dt;dy+=((ty-y)*(spring+12)-dy*(damp+2))*dt
 x+=dx*dt;y+=dy*dt
 pan+=(px-pan)*dt*6;pitch+=(py-pitch)*dt*6
 const angle=8+(still?0:Math.sin(clock*1.28)*1.7+pan*2)-x/w*18+dx*.006+scroll*13
 const u=x+(still?0:Math.sin(clock*1.28)*w*.018+pan*6),v=y+Math.sin(clock*1.8)*3
 const rotY=still?0:(pan-.5)*11+dx*.022-scroll*64
 const rotX=still?0:-pitch*9-dy*.012
 obj.style.transform='translate3d('+u+'px,'+v+'px,0) rotateZ('+angle+'deg) rotateX('+rotX+'deg) rotateY('+rotY+'deg)'
 const shine=still?30:35+pan*46+Math.sin(clock)*17+u*.35
 hit.style.setProperty('--shine',shine+'%')
 card.style.transform='translateX('+u+'px) translateY('+v+'px) rotate('+(-Math.atan2(u,Math.max(95,root.clientHeight*.28+v))*57.296+angle*.12-(innerWidth>1120?Math.max(0,Math.min(12,6+(1370-innerWidth)*.048)):0))+'deg)'
 if((!still&&(clock<4||Math.abs(px-pan)+Math.abs(py-pitch)>.002))||active||Math.abs(dx)+Math.abs(dy)+Math.abs(x)+Math.abs(y)>.1)startFrame()
 }
 window.addEventListener('scroll',startFrame,{passive:true});hit.addEventListener('pointerdown',down);window.addEventListener('pointermove',move,{passive:true});hit.addEventListener('lostpointercapture',up);hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);reduced.addEventListener('change',startFrame)
 return ()=>{window.removeEventListener('scroll',startFrame);ro.disconnect();io.disconnect();cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);hit.removeEventListener('pointerdown',down);hit.removeEventListener('lostpointercapture',up);hit.removeEventListener('pointerup',up);hit.removeEventListener('pointercancel',up);reduced.removeEventListener('change',startFrame)}
 },[])
 return <div ref={stage} className="rig">
 <div className="lanyard" aria-hidden="true"><div className="weave"><span>✳　NIDHISH BHANSE　✳　NIDHISH BHANSE　✳　NIDHISH BHANSE　✳　NIDHISH BHANSE　✳　NIDHISH BHANSE　</span></div><div className="buckle"><i/></div><div className="loop"/></div>
 <div className="swing"><button className="badge" aria-label="Flip Nidhish’s developer pass" aria-pressed={side} onClick={e=>{if(!ignore.current||!e.detail)setSide(s=>!s);ignore.current=false}}>
 <span className="faces"><Face/>
 <span className="reverse"><i className="slot"/><span className="command">~/nidhish $ whoami</span>
 <img loading="eager" src="/pass-portrait.webp" width="469" height="501" alt="ASCII portrait of Nidhish Bhanse"/><strong>@Nidhishbhanse</strong><small>Computer Science<br/>Dakota State University</small><span className="idfoot"><i className="bars"/><Emblem/></span></span>
 </span><span className="hook"><i/></span></button></div>
 <div className="hint"><Pointer size={17}/> Drag · Tap to flip</div></div>
}
