'use client'

import {useEffect, useRef, useState} from 'react'
import {ArrowUpRight, Mail, MapPin, Menu, X, CodeXml, Copy, Check, FileText, Maximize2,
  GraduationCap, Layers3, SquareTerminal, BookOpen, Waypoints, Download, NotebookText} from 'lucide-react'
import {github, linkedin, address, resume, symposium, graduation, skills, appliedSkills, careerOrder, type Entry} from './catalog'
import {GitHubIcon, LinkedIcon, Lettering} from './brand'
import Pass, {Emblem} from './pass'
import {Field, useDepth} from './effects'
import {Cover, MockMusic, Media} from './covers'
import {Gallery} from './gallery'

const sections = ['Research', 'Experience', 'Projects', 'About']

function Top({theme,change,detail}:{theme:string;change:(s:string)=>void;detail?:'projects'|'research'}){
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(()=>{
    const escape = (event:KeyboardEvent)=>{
      if(event.key==='Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    function locate(){
      if(detail) return
      const ids = ['home',...sections.map(label=>label.toLowerCase()),'connect']
      const last = ids.filter(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<innerHeight*.38).pop()
      setCurrent(last??'home')
    }
    locate()
    window.addEventListener('keydown',escape)
    window.addEventListener('scroll',locate,{passive:true})
    window.addEventListener('resize',locate)
    return ()=>{
      window.removeEventListener('keydown',escape)
      window.removeEventListener('scroll',locate)
      window.removeEventListener('resize',locate)
    }
  },[detail,open])

  return <>
    <a className="skip" href="#content">Skip to content</a>
    <header className={(open?'mobileOpen ':'')+(detail?'detailbar':'')}>
      <div className="wrap navbar">
        <a className="brand" href="/#home" aria-label="Nidhish Bhanse home" onClick={()=>setOpen(false)}><Emblem/></a>
        <nav aria-label="Sections" id="sections">
          {sections.map(label=>{
            const id=label.toLowerCase()
            return <a key={id} href={'/#'+id} aria-current={id===(detail??current)?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>
          })}
          <a className="menu-resume" href={resume} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>Résumé (PDF)</a>
        </nav>
        <div className="topright">
          <div className="themes" role="group" aria-label="Color theme">
            {['ember','matrix','silver'].map((t,i)=><button key={t}
              title={['Ember red','Matrix green','Silver monochrome'][i]} className={t}
              aria-label={t+' theme'} aria-pressed={theme===t} onClick={()=>change(t)}><i/></button>)}
          </div>
          <a className="connect" href="/#connect" onClick={()=>setOpen(false)}>Connect<Mail size={17}/></a>
          <button ref={menuButton} className="hamburger" onClick={()=>setOpen(!open)} aria-expanded={open}
            aria-controls="sections" aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>
  </>
}

function useTheme(){
  const [theme,set]=useState('ember')
  useEffect(()=>{set(document.documentElement.dataset.theme||'ember')},[])
  return {theme,change:(s:string)=>{document.documentElement.dataset.theme=s;try{localStorage.setItem('nb.theme',s)}catch{}set(s)}}
}
function LocalTime(){
  const [clock,set]=useState('')
  useEffect(()=>{
    const fmt=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'America/Chicago',timeZoneName:'short'})
    const show=()=>set(fmt.format(new Date()))
    show()
    const id=setInterval(show,15000)
    return ()=>clearInterval(id)
  },[])
  return <span className="location"><MapPin/> Madison, SD <i/> <time>{clock}</time></span>
}
function Socials(){
  return <div className="social">
    <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon/></a>
    <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIcon/></a>
    <a href={'mailto:'+address} aria-label="Email Nidhish"><Mail/></a>
  </div>
}
function Source({link,title}:{link:string;title?:string}){
  if(!link) return null
  const git=link.startsWith('https://github.com/')
  return <a className="source" href={link} target="_blank" rel="noreferrer">
    {git?<GitHubIcon/>:<BookOpen/>}{git?'GitHub':'Reference'}
    {title&&<span className="sr"> for {title}</span>}
  </a>
}

function EntryCard({p}:{p:Entry}){
  const url='/projects/'+p.id
  return <article className="project-card" data-depth="">
    <a style={{viewTransitionName:'cover-'+p.id}} className="media-link" href={url} aria-label={'View '+p.title+' project'}>
      <Cover p={p}/>
    </a>
    <div className="overview">
      <div className="meta">{p.tech}</div>
      <h3><a href={url}>{p.title}</a></h3>
      <p>{p.intro}</p>
      <div className="actions">
        <a className="secondary" href={url}>{p.kind==='research'?'View research':'View project'}<span className="sr"> {p.title}</span></a>
        <Source link={p.link} title={p.title}/>
      </div>
    </div>
  </article>
}

function Research({items}:{items:Entry[]}){
  const modal=useRef<HTMLDialogElement>(null)
  const [zoom,set]=useState(false)
  const show=()=>{set(false);modal.current?.showModal()}
  return <section id="work" aria-labelledby="research-title">
    <div className="wrap" id="research">
      <div className="research" data-depth="">
        <div className="photos">
          <img src="/symposium.jpg" alt="Nidhish beside his research poster at Dakota State University" loading="lazy" width="480" height="640"/>
          <button onClick={show} aria-label="View full research poster">
            <img src="/poster.png" loading="lazy" alt="Post-Quantum Cryptography research poster" width="1600" height="2400"/><Maximize2/>
          </button>
        </div>
        <div className="research-text">
          <div className="eyebrow"><NotebookText/> Undergraduate research</div>
          <h2 id="research-title">Post-quantum cryptography<span>.</span></h2>
          <p className="question">How do you keep a message private if someone saves it today and tries to read it years later?</p>
          <p>I reviewed research on secure communication, connected devices and blockchain with my faculty mentor, Mark Spanier. We co-authored a poster that I presented at Dakota State University’s 2026 Research Symposium.</p>
          <div className="actions">
            <button className="secondary" onClick={show}><FileText/> View poster</button>
            <a className="textlink" href={symposium} target="_blank" rel="noreferrer">DSU record</a>
          </div>
        </div>
        <dialog ref={modal} aria-label="Research poster" onClick={e=>{if(e.target===modal.current)modal.current?.close()}}>
          <div className="dialogbar">
            <a href="/poster.pdf" target="_blank" rel="noreferrer">Open PDF</a>
            <button onClick={()=>set(!zoom)}>{zoom?'Fit poster':'Zoom in'}</button>
            <button aria-label="Close poster" onClick={()=>modal.current?.close()}><X/></button>
          </div>
          <div className="posterbody"><img className={zoom?'zoomed':''} src="/poster.png" loading="lazy" alt="Post-Quantum Cryptography Secure Communication, IoT, and Blockchain"/></div>
        </dialog>
      </div>
      {items.length>0&&<div className="project-grid research-grid">{items.map(p=><EntryCard key={p.id} p={p}/>)}</div>}
    </div>
  </section>
}

function Experience({items}:{items:Entry[]}){
  return <section id="experience" aria-labelledby="experience-title">
    <div className="wrap">
      <div className="section-title">
        <div className="eyebrow"><Waypoints/> Work &amp; leadership</div>
        <h2 id="experience-title">Experience<span>.</span></h2>
      </div>
      <div className="timeline">
        {items.sort((a,b)=>careerOrder(b)-careerOrder(a)).map(p=><article data-depth="" key={p.id}>
          <time>{p.when}</time>
          <div><h3>{p.title}</h3><strong>{p.tech}</strong><p>{p.intro}</p>{p.id==='school-web'&&!p.link&&<a href="/projects/music-library" className="textlink school-project">View Music Library <ArrowUpRight size={16}/></a>}<Source link={p.link}/>
            {p.assets.map(a=><div className="extra" key={a.src}><Media asset={a}/></div>)}
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function About({items}:{items:Entry[]}){
  return <section id="about" className="about wrap" aria-labelledby="about-title">
    <div className="section-title">
      <div className="eyebrow"><SquareTerminal/> Behind the code</div>
      <h2 id="about-title">About me<span>.</span></h2>
    </div>
    <div className="aboutbody" data-depth="">
      <div>
        <p>I like building tools I’d use myself. When I have an assignment due and an exam coming up, <em>what should I work on first?</em> I built <a href="/projects/study-compass">Study Compass</a> to help me decide.</p>
        <p>I study computer science at Dakota State University with a minor in AI and machine learning. Outside class, I experiment with language models. I’m curious about how small changes to a prompt affect the answer.</p>
        <p>I’m looking for a software engineering or applied AI internship where I can build and test tools with a team.</p>
        <div className="school"><GraduationCap/><div>Dakota State University<small>BS in Computer Science · {graduation}</small></div></div>
        <a className="textlink cv-download" href={resume} download="Nidhish-Bhanse-Resume.pdf"><Download/>Download résumé (PDF)</a>
      </div>
      <div>
        <h3>Technical skills</h3>
        <ul className="tools">
          {skills.map(([img,n])=><li key={n}><img loading="lazy" src={'/icons/'+img+'.svg'} alt=""/>{n}</li>)}
          {items.map(p=><li key={p.id}>{p.assets[0]?<Media asset={p.assets[0]}/>:<CodeXml/>}{p.title}</li>)}
        </ul>
      </div>
    </div>
    <div className="skill-links" aria-label="Examples of technical skills" role="group">
      {appliedSkills.map(([label,tech,project,slug])=><a key={slug} href={'/projects/'+slug}>
        <strong>{label}</strong><span>{tech}</span><span>{project} <ArrowUpRight size={17}/></span>
      </a>)}
    </div>
  </section>
}

function Footer(){
  const [copied,set]=useState('')
  const copy=async()=>{
    try{await navigator.clipboard.writeText(address);set('Email copied')}
    catch{set('Select the address to copy it.')}
    setTimeout(()=>set(''),2300)
  }
  return <footer id="connect"><div className="wrap">
    <div className="eyebrow"><Mail/> Connect</div>
    <h2>Let’s talk<span>.</span></h2>
    <p>Have an internship, a research question or a project in mind? I’d like to hear about it.</p>
    <div className="email">
      <a href={'mailto:'+address}>{address}</a>
      <button title="Copy email" aria-label="Copy email" onClick={copy}>{copied==='Email copied'?<Check/>:<Copy/>}</button>
      <small role="status">{copied}</small>
    </div>
    <div className="links">
      <Socials/>
      <a href={resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
      <a href="/#home">Back to top</a>
    </div>
  </div></footer>
}

export function Portfolio({items}:{items:Entry[]}){
  const theme=useTheme()
  useDepth()
  useEffect(()=>{
    if(location.hash==='#contact')document.querySelector('#connect')?.scrollIntoView()
  },[])
  return <>
    <Top {...theme}/>
    <main id="content">
      <section id="home" className="opening">
        <div className="scene">
          <div className="glow"/><Field theme={theme.theme}/><div className="vignette"/>
          <div className="wrap hero">
            <div className="intro">
              <div className="bio-tag"><i/>Student developer &amp; researcher</div>
              <h1><span className="sr">Nidhish Bhanse</span><Lettering/></h1>
              <p>I build desktop apps in Python and C#. I presented my <a href="#research">post-quantum cryptography research</a> at Dakota State University’s 2026 Research Symposium.</p>
              <div className="actions">
                <a className="primary" href="#projects"><Layers3 size={20}/> Projects</a>
                <a className="secondary cv-link" href={resume} target="_blank" rel="noreferrer" aria-label="View résumé (PDF)"><FileText/>Résumé</a>
                <Socials/>
              </div>
            </div>
            <Pass/>
            <div className="under"><LocalTime/><a className="availability" href="#connect">Open to software and AI internships</a><Socials/></div>
          </div>
        </div>
      </section>
      <Research items={items.filter(p=>p.kind==='research')}/>
      <Experience items={items.filter(p=>p.kind==='work')}/>
      <section id="projects" className="projects wrap" aria-labelledby="projects-title">
        <div className="section-title">
          <div className="eyebrow"><CodeXml/> Software</div>
          <h2 id="projects-title">Selected projects<span>.</span></h2>
        </div>
        <div className="project-grid">
          {items.filter(p=>p.kind==='project').map(p=><EntryCard key={p.id} p={p}/>)}
        </div>
      </section>

      <About items={items.filter(p=>p.kind==='skill')}/>
    </main>
    <Footer/>
  </>
}

function Story({p}:{p:Entry}){
  const parts=[
    [p.kind==='research'?'The question':'The problem',p.utility],
    ['My approach',p.lesson],
    ['The outcome',p.outcome]
  ].filter(([,body])=>body)
  if(!parts.length)return null
  return <section className="story" aria-label="Project notes">
    {parts.map(([title,body])=><article key={title}><h2>{title}</h2><p>{body}</p></article>)}
  </section>
}

export function Case({item:p,next}:{item:Entry;next:Entry}){
  const theme=useTheme()
  useDepth()
  useEffect(()=>{document.title=p.title+' — Nidhish Bhanse'},[p.title])
  const research=p.kind==='research'
  const hasExtras=['music-library','portfolio'].includes(p.id)
  return <>
    <Top {...theme} detail={research?'research':'projects'}/>
    <main id="content" className="case wrap">
      <div className="case-head"><a className="crumb" href={research?'/#research':'/#projects'}>{research?'Research':'All projects'}</a>
        <span className="meta">{p.when}</span>
      </div>
      <section className="lead" data-depth="">
        <div>
          <div className="eyebrow">{p.tech}</div>
          <h1>{p.title}<span>.</span></h1>
          <p>{p.intro}</p>
          {p.role&&<div className="role-credit">{p.role}</div>}
          <Source link={p.link} title={p.title}/>
        </div>
        <div style={{viewTransitionName:'cover-'+p.id}}><Cover p={p}/></div>
      </section>
      <Story p={p}/>
      {(p.assets.length>0||hasExtras)&&<section className="shots">
        <h2>{research?'Research materials':'A closer look'}<span>.</span></h2>
        <Gallery key={p.id} title={p.title} assets={p.assets}/>
        {p.id==='music-library'&&<figure>
          <MockMusic/>
          <figcaption>Four covers from Macro Tune, shown in a reconstruction of our album grid.</figcaption>
          <a className="textlink code-detail" href={github+'/Music-Library/blob/main/live.html#L768-L786'} target="_blank" rel="noreferrer"><CodeXml/>See how a tap selects a track</a>
        </figure>}
        {p.id==='study-compass'&&<a className="textlink code-detail" href={github+'/Study-Compass/blob/master/StudyCompass/StudyPlanner.cs#L16-L31'} target="_blank" rel="noreferrer"><CodeXml/>See how the planner chooses a task</a>}
        {p.id==='portfolio'&&<figure>
          <div className="pass-photo"><Pass/></div>
          <figcaption>Drag the pass or tap to flip it. You can also focus the card and press Enter or Space.</figcaption>
        </figure>}
      </section>}
      <a className="next" href={'/projects/'+next.id}><span className="meta">Next {next.kind==='research'?'research story':'project'}</span><h2>{next.title}<span>.</span></h2></a>
    </main>
    <Footer/>
  </>
}
