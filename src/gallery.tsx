'use client'

import {useRef, useState} from 'react'
import {Maximize2, X, ZoomIn, ZoomOut} from 'lucide-react'
import type {Asset} from './catalog'
import {Media} from './covers'

export function Gallery({assets,title}:{assets:Asset[];title:string}){
  const photos = assets.filter(a=>!a.type || a.type.startsWith('image/'))
  const other = assets.filter(a=>!photos.includes(a))
  const [selected,setSelected] = useState(0)
  const [zoom,setZoom] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const photo = photos[selected]
  function expand(){
    setZoom(false)
    modal.current?.showModal()
  }
  function choose(index:number){
    setSelected(index)
    setZoom(false)
  }
  return <>
    {photo && <div className="gallery">
      <div className="screen-group" role="group" aria-label={title+' screenshots'}>
        {photos.length>1&&photos.map((asset,i)=>
          <button key={asset.src} type="button" aria-pressed={i===selected} onClick={()=>choose(i)}>
            {asset.label||'Image '+(i+1)}
          </button>)}
      </div>
      <figure>
        <button className="screen-view" onClick={expand} aria-label={'Enlarge '+(photo.label||title)+' image'}>
          <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy"/>
          <span><Maximize2 size={19}/></span>
        </button>
        <figcaption aria-live="polite">{photo.alt}</figcaption>
      </figure>
      <dialog ref={modal} className="gallery-modal" aria-label={title+' enlarged image'}
        onClick={e=>{if(e.target===modal.current)modal.current?.close()}}
        onKeyDown={e=>{
          if(e.key==='ArrowRight')choose((selected+1)%photos.length)
          if(e.key==='ArrowLeft')choose((selected-1+photos.length)%photos.length)
        }}>
        <div className="dialogbar">
          <a href={photo.src} target="_blank" rel="noreferrer">Original image</a>
          <button onClick={()=>setZoom(!zoom)} aria-label={zoom?'Fit image':'Zoom in'}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>
          <button onClick={()=>modal.current?.close()} aria-label="Close image"><X/></button>
        </div>
        <div className="expanded" key={photo.src} tabIndex={0}>
          <img className={zoom?'zoomed':''} src={photo.src} alt={photo.alt} loading="lazy"/>
        </div>
      </dialog>
    </div>}
    {other.map(a=><figure key={a.src}><Media asset={a}/>{a.type!=='application/pdf'&&<figcaption>{a.alt}</figcaption>}</figure>)}
  </>
}
