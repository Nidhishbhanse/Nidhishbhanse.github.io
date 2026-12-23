import {build} from 'esbuild'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'
import {mkdirSync,writeFileSync,unlinkSync} from 'node:fs'
await build({entryPoints:['src/site.tsx'],platform:'node',format:'esm',packages:'external',bundle:true,outfile:'.render.mjs',jsx:'automatic'})
const {Site,stories}=await import('./.render.mjs')
unlinkSync('.render.mjs')
await build({bundle:true,minify:true,jsx:'automatic',entryPoints:['src/client.tsx'],outfile:'site.js',define:{'process.env.NODE_ENV':'"production"'},legalComments:'eof'})
for(const {id:slug,title} of [{id:'',title:'Nidhish Bhanse — Developer & Researcher'},...stories]){
 if(slug&&!/^[a-z0-9-]+$/.test(slug)) throw Error('Invalid slug')
 const dir=slug?'projects/'+slug:'.'
 mkdirSync(dir,{recursive:true})
 const name=title.replaceAll('&','&amp;').replaceAll('<','&lt;')+(slug?' — Nidhish Bhanse':'')
 writeFileSync(dir+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title>
<meta name="description" content="Nidhish Bhanse’s software projects, undergraduate research at Dakota State University, experience and résumé.">
<link rel="icon" href="/nb.svg"><script>try{document.documentElement.dataset.theme=localStorage.getItem('nb.theme')||'ember'}catch{}</script>
<link rel="stylesheet" href="/src/globals.css"><script defer src="/site.js"></script></head>
<body><div id="root" data-slug="${slug}">${renderToString(createElement(Site,{slug}))}</div></body></html>`)
}
