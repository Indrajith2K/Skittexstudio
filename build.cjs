const fs=require('fs'),path=require('path'),out='dist'
if(fs.existsSync('.env.local'))process.loadEnvFile('.env.local')
fs.mkdirSync(out,{recursive:true})
require('esbuild').buildSync({entryPoints:['metrics.js','motion.js','emblem.js','sculpture.js','knot.js'],bundle:true,minify:true,outdir:out})
require('node:child_process').execFileSync(process.execPath,['responsive-images.cjs'],{stdio:'inherit'})
const pages=require('./content/pages.json').slice()
const route=i=>new URL(pages[i].url).pathname
const link=(i,label,cls='')=>'<a class="'+cls+'" href="'+route(i)+'">'+label+'</a>'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const fonts=['@fontsource-variable/manrope','@fontsource/instrument-serif']
fonts.forEach((name,i)=>{
 let root='node_modules/'+name+'/'
 fs.copyFileSync(root+'files/'+(i?'instrument-serif-latin-400-italic':'manrope-latin-wght-normal')+'.woff2',out+'/'+i+'.woff2')
 fs.copyFileSync(root+'LICENSE',out+'/license-'+i+'.txt')
})
for(const [i,name] of ['syne','fraunces'].entries()){
 const base='node_modules/@fontsource-variable/'+name+'/'
 fs.copyFileSync(base+'files/'+name+'-latin-wght-'+(i?'italic':'normal')+'.woff2',out+'/'+name+'.woff2')
 fs.copyFileSync(base+'LICENSE',out+'/'+name+'.txt')
}
for(let n=0;n<=6;n++)fs.copyFileSync('project'+n+'.jpg',out+'/project'+n+'.jpg')
for(const f of ['home-alive-story.png','campus.png','origin.png','archive-home.jpg','archive-work.jpg','story.css','story.js','film.js','tour.css','tour.js','home-alive.jpg','home-alive-small.jpg','form.webp','dragon-small.png','founder-i.jpg','founder-d.jpg','bulletin-small.png',...Array.from({length:7},(_,i)=>'card'+i+'.jpg'),'mark.png','dare.png','bulletin.png','typography.css','indrajith.jpg','dwarkesh.jpg','contact.js','pages.css','pages.js','skittex.png','style.css','ui.js','1.png','2.png','3.png','4.png'])fs.copyFileSync(f,out+'/'+f)

fs.writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\nSitemap: https://skittex.in/sitemap.xml\n')
const logo=link(0,'<img src="/mark.png" alt="">SKITTEX<b>.</b> <small>STUDIO</small>','logo')
const cta=link(19,'Start a project <span>↗</span>','btn hot')
const header='<a class="skip-link" href="#content">Skip to content</a><header>'+logo+'<nav id="links" aria-label="Primary">'+link(0,'Home')+link(12,'Work')+link(2,'Services')+link(1,'About')+link(13,'Pricing')+link(15,'Blog')+'</nav>'+cta+'<button aria-expanded="false" aria-controls="links" id="menu" aria-label="Toggle menu"><u></u><u></u></button></header>'
const foot='<footer>'+logo+'<div>'+link(9,'Coimbatore')+link(10,'Chennai')+link(11,'Erode')+'</div><div>'+link(14,'FAQ')+link(20,'FileBoop PDF')+link(19,'Contact')+'</div></footer>'
const services=['Web development','Brand identity','Video production','Graphic design','Product photography','Game development']
const body=i=>pages[i].text.split('Get in Touch').slice(1).join('Get in Touch').split('Skittex Studio\nCREATIVE')[0].trim()
const after=i=>body(i).split(pages[i].heads[0]).at(-1).trim()
const row=(i,s,sub='')=>link(i,'<div>'+s+(sub?'<p>'+sub+'</p>':'')+'</div><span>↗</span>','row')
const list=services.map((s,j)=>row(j+3,'<small>0'+(j+1)+'</small> '+s+(j===5?' <small>COMING SOON</small>':''))).join('')
const section=(tag,title,html)=>'<section><small>'+tag+'</small><h2>'+title+'</h2>'+html+'</section>'
const grid=html=>'<div class="grid">'+html+'</div>'
const card=(h,p)=>'<article><h3>'+h+'</h3><p>'+p+'</p></article>'
const projects=[
 ['D2R Holidays','Travel and tourism','www.d2rholidays.com'],
 ['Bulletinn Groups','International education','www.bulletinngroups.com'],
 ['Takkunu PDF','PDF utilities','takkunupdf.skittex.in'],
 ['QR Studio','Custom QR generator','qr.skittex.in'],
 ['SnapBooth','Web photo booth','snapbooth.skittex.in'],
 ['FileBoop PDF','Document and image tools','fileboop.skittex.in'],
 ['Skidraw','Drawing and infinite whiteboard','skidraw.skittex.in']
]
for(const view of ['desktop','mobile','detail'])for(let i=0;i<7;i++)fs.copyFileSync('gallery/'+view+i+'.png',out+'/'+view+i+'.png')
for(const view of ['desktop','mobile','detail'])for(let i=0;i<7;i++)fs.copyFileSync(view+i+'.jpg',out+'/'+view+i+'.jpg')
const studies=require('./studies.cjs')
studies.stories.forEach((s,k)=>{
 for(const view of ['phone','detail'])fs.copyFileSync(view+'-'+k+'.jpg',out+'/'+view+'-'+k+'.jpg')
 pages.push({url:'https://skittex.in/portfolio/'+s.slug,title:projects[k][0]+' case study | Skittex Studio',heads:[projects[k][0]],description:s.lead+' '+s.number+' '+s.unit+'.'})
})
const entries=pages.slice(23).map(p=>'<url><loc>'+p.url+'</loc></url>').join('\n')
fs.writeFileSync(out+'/sitemap.xml',fs.readFileSync('./content/sitemap.xml','utf8').replace('</urlset>',entries+'\n</urlset>'))
const works=projects.map(([name,desc,url],k)=>`
<a class="project example${k}" href="${route(23+k)}">
 <div class="screen" style="--case:${studies.stories[k].tone};--accent:${studies.stories[k].highlight};view-transition-name:skittex${k}">${require("./studio.cjs").art(k)}<div class="browser"><small>● ● ●　 ${url}</small><img src="/card${k}.jpg" width="760" height="494" decoding="async" loading="lazy" alt=""></div><img class="pocket" src="/phone-${k}.jpg" alt="" loading="lazy"></div>
 <div class="caption"><div><small>0${k+1} / ${desc}</small><h3>${name}</h3><p class="project-line">${studies.stories[k].lead}</p><p class="outcome">${studies.stories[k].number} ${studies.stories[k].unit}</p><small class="read-study">Read case study →</small></div><span>→</span></div>
</a>`)
const tour=require('./tour.cjs')
const steps=tour.steps
const processScene=`<div id="studio"><div class="sequence"><div class="stage" data-n="0">
<div class="track"><small>Inside Skittex · One studio. Many worlds.</small><div>${steps.map(([label],j)=>`<button aria-label="${label}" data-step="${j}" aria-pressed="${!j}">0${j+1} <span>${label}</span></button>`).join('')}</div></div>
<div class="scene"><div class="notes">${steps.map(([label,a,b,c],j)=>`<div class="note" ${j?'hidden':''}><small>0${j+1} / 05 · ${label}</small><h2>${a} <em>${b}</em></h2><p>${c}</p></div>`).join('')}</div>
${tour.room}</div>
<div class="meter"></div></div></div>`
const home=`<div class="hero">
<div class="pitch">
<div class="location"><i></i> Independent creative studio　 /　 Coimbatore, IN</div>
<h1>Brands you<br>can <em>feel.</em><br>Products you<br>can <em>use.</em></h1>
<p>We’re Skittex. We build brands, shoot films and write code in Coimbatore. Turn the sculpture into a poster with your name on it.</p>
<div class="actions">${cta}<a class="btn" href="#why">Why Skittex? <span>↓</span></a></div>
</div>
<div class="lab">
<div class="lab-top"><small>01　 /　 Live sculpture</small><button id="customise">Create a poster ↗</button></div>
<div id="object" tabindex="0" role="group" aria-label="3D sculpture. Drag or use arrow keys to rotate.">${require('./signature.cjs')}<img class="still" src="/form.webp" alt="" decoding="async"><canvas id="sculpture" aria-hidden="true"></canvas></div>
<div class="lab-bottom"><div class="finishes">${['Vermilion','Amber','Graphite'].map((s,j)=>`<button aria-label="${s}" title="${s}" aria-pressed="${!j}" data-finish="${j}"></button>`).join('')}</div><small id="hint">↔　Drag to rotate</small><button id="pause" aria-label="Pause rotation">Ⅱ</button></div>
<form class="editor" hidden><label>Poster title<input maxlength="26" name="title" value="SKITTEX" required></label><button type="submit">Save PNG ↓</button><button type="button" id="dismiss" aria-label="Close poster editor">×</button></form>
</div>
<div class="live"><small>Explore live projects ↗</small>${[0,6,4,5].map(i=>`<a href="https://${projects[i][2]}/" target="_blank" rel="noopener">${projects[i][0]}${i===4?' <span class="snap-count">2M strips</span>':""} <sup>↗</sup></a>`).join('')}</div>
</div>
<div class="snap-proof"><div><small>SnapBooth　 /　 Studio product</small><h2>2,000,000 <em>photo strips.</em></h2><p>People made two million photo strips with SnapBooth. That milestone led us to build version two.</p><small>Source · Skittex Studio</small></div><div><a class="btn" href="https://snapbooth.skittex.in/">Try SnapBooth ↗</a>${link(27,'Read case study →')}</div></div>
${require('./proof.cjs')(link)}<section id="why"><small>01　 /　 Why Skittex</small><h2>Our studio doubles as a <em>product lab.</em></h2>
<p>Our own tools have a clear test. Can someone draw a diagram, take a photo or shrink a file without a tutorial? We apply that same test to the journey from your homepage to a booking or enquiry.</p>
<div class="cases">${[
 [6,'Start with a blank canvas.','Skidraw gives a team one place to sketch an idea, map a workflow and explain how the pieces fit.','Try the whiteboard'],
 [4,'Turn a camera into a photo booth.','SnapBooth puts the camera, layout and finished photo strip in a single browser experience.','Open the booth'],
 [5,'Make a file fit the form.','FileBoop lets people choose a file size for an application and process the document on their own device.','Try the tools'],
 [0,'Help travellers choose a trip.','For D2R Holidays, destination photography and itineraries lead visitors from a first look to a trip enquiry.','Visit D2R Holidays']
].map(([i,title,desc,action],j)=>`<div class="case" ${j?'hidden':''}><div><small>${j===3?'Client site':'Studio product'}　 /　 ${projects[i][0]}</small><h3>${title}</h3><p>${desc}</p><a class="btn" target="_blank" rel="noopener" href="https://${projects[i][2]}/">${action} ↗</a> ${link(i+23,"Read case study →","from-case")}</div><img loading="lazy" decoding="async" width="1200" height="780" src="/project${i}.jpg" alt="${projects[i][0]} homepage"></div>`).join('')}
<div class="chooser">${[6,4,5,0].map((i,j)=>`<button data-case="${j}" aria-pressed="${!j}">${projects[i][0]}</button>`).join('')}</div></div>
${row(12,'View all projects')}</section>`+
processScene+section('02 / Collaboration','What changes <em>for you?</em>',grid(card('One brief across disciplines','Your designer, developer and film team can plan the same launch together. We can frame a product shot for both a widescreen homepage and a vertical reel before the shoot.')+card('A working page to review','Test the layout on your phone. Follow the links, open the menu and try the enquiry flow while there’s still time to change it.'))+row(1,'Meet the founders'))+
section('03 / Services','What we <em>do.</em>',list)+
tour.play(link)+section('04 / Start here','Plan your <em>project.</em>',row(13,'Compare packages')+row(14,'Common questions')+row(15,'Read the studio journal'))+'</div>'

const faq=items=>items.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
const contact=require('./contact.cjs')(services)
function content(i,d){
const h=d.heads
if(i===1)return '<p>'+body(i).split('\n\n')[1]+'</p>'+section('Leadership','Our founders',grid(card('Indrajith','CEO & Founder')+card('Dwarkesh','Co-Founder & CTO')))+grid(['Our Mission','Our Vision','Excellence','Innovation','Integrity','Impact'].map(s=>card(s,body(i).split(s+'\n\n').at(-1).split('\n')[0])).join(''))
if(i===2)return '<p>From a first sketch to the final cut. Choose a service to see what we can make together.</p>'+list
if(i===8)return '<p>Game development services are coming soon. Explore our current design and development work in the meantime.</p>'+row(12,'See our portfolio')
if(i<=11){
let text=after(i),end=i<9?'Why Skittex Studio':'Visit our studio'
return '<p>'+text.split(h[1])[0]+'</p>'+grid(h.slice(1,h.indexOf(end)).map((s,j)=>card(s,text.split(s).at(-1).split(h[j+2])[0].trim())).join(''))+(i<9?section('Studio','Why Skittex',text.split(end).at(-1).split(h.at(-1))[0].trim().split('\n').map(x=>'<p>'+x+'</p>').join('')):row(19,'Visit our studio','Kovaipudur, Coimbatore'))
}
if(i===12)return '<p>Explore our client websites and browser tools. Each preview takes you to the live project.</p>'+grid(works.join(''))
if(i===13)return '<p>Compare packages from ₹6,999. For Business, tell us what you need and we’ll prepare a custom quote.</p>'+grid(body(i).split('Packages That Fit\n')[1].split('Get Started').slice(0,3).map(s=>{let [a,b,c]=s.replace('MOST POPULAR','').trim().split('\n\n');const cost={Starter:'₹6,999',Creator:'₹14,999'}[a];return '<article><h3>'+a+'</h3><div class="plan-price">'+(cost?'<small>Starting at</small><strong>'+cost+'</strong>':'<small>Let’s discuss your project</small><strong>Custom quote</strong>')+'</div><p class="plan-summary">'+b+'</p><ul class="plan-list">'+c.split('\n').map(line=>'<li>'+line+'</li>').join('')+'</ul><a class="btn" href="/contact?plan='+a+'">'+(a==="Business"?"Request a quote":"Choose "+a)+' ↗</a></article>'}).join(''))+faq([...body(i).matchAll(/\d\n([^\n]+\?)\n\n([^\n]+)/g)].map(m=>m.slice(1)))
if(i===14)return faq(require('./content/answers.json').map((s,j)=>[h[j+1],j?s.split('\n').at(-1):after(i).split('\n')[1]]))
if(i===15)return [21,16,17,18].map((j,k)=>row(j,'<small>'+['Studio news','Web design','Budgeting','Photography'][k]+'</small><br>'+pages[j].heads[0])).join('')
if(i===19)return contact
if(i===20)return '<p>'+body(i).split('Free Online PDF & Image Tools\n\n')[1].split('\n\n')[0]+'</p><a class="btn hot" href="https://fileboop.skittex.in/">Open FileBoop PDF ↗</a>'+grid(body(i).split('effortless.\n')[1].split('Meet the product')[0].trim().split('\n\n').reduce((a,s,j,arr)=>j%2?a+card(arr[j-1],s):a,''))+row(21,'Read the launch story')
return '<div class="story">'+after(i).split('Try FileBoop PDF Free')[0].trim().split('\n\n').map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>'+row(i===21?20:15,i===21?'Explore FileBoop PDF':'Back to blog')
}
function headline(i,title){
 if(i===17)return '<h1>Cost of Website Development in Coimbatore <em>(2026 Guide)</em></h1>';let words=title.split(' '),last=words.pop()
 return '<h1>'+words.join(' ')+' <em>'+last+'.</em></h1>'
}
function extra(i){
 if(i===21)return '<a class="product" href="https://fileboop.skittex.in/"><img src="/project5.jpg" alt="Explore FileBoop PDF tools"></a>'
 if([3,9,10,11].includes(i))return section('Web development','In the <em>browser.</em>',grid(works.slice(0,2).join('')))
 if([4,5,6,7].includes(i))return row(2,'Explore all services')+row(13,'View packages')
 return ''
}
pages.forEach((d,i)=>{
const title=({1:'About Skittex',2:'Our services',12:'Selected work',13:'Project packages',15:'Studio journal',19:'Start a project',20:'FileBoop PDF'})[i]||d.heads[0]
const meta=require('./metadata.cjs')(i,pages,services,esc)
let dir=path.join(out,route(i));fs.mkdirSync(dir,{recursive:true})
let html='<!doctype html><html lang="en"><meta charset="utf-8"><style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style><meta name="viewport" content="width=device-width,initial-scale=1">'+meta+'<link rel="canonical" href="'+d.url+'"><link rel="icon" type="image/png" href="/mark.png"><link rel="preload" as="font" type="font/woff2" crossorigin href="/syne.woff2"><link rel="preload" as="font" type="font/woff2" crossorigin href="/0.woff2"><link rel="preload" href="/fraunces.woff2" as="font" crossorigin><link rel="stylesheet" href="/style.css">'+(i===0?'':'<link rel="stylesheet" href="/pages.css"><script defer src="/pages.js"></script>'+(i===19?'<script defer src="/contact.js"></script>':''))+'<link rel="stylesheet" href="/typography.css"><script defer src="/ui.js"></script>'+(i===0?'<link rel="stylesheet" href="/tour.css?v=4"><script defer src="/tour.js?v=4"></script><script defer src="/sculpture.js"></script>':i===1?'<link rel="stylesheet" href="/story.css"><script defer src="/story.js"></script><script defer src="/film.js?v=3"></script><link rel="preload" as="script" fetchpriority="low" href="/emblem.js">' :'')+'<body class="p'+i+'">'+header+'<main id="content" tabindex="-1">'+(i?'<div class="inner">'+(i>=23?studies.render(i-23,projects,link,esc):require('./pages.cjs')({i,d,link,cta,grid,card,route,works,projects,pages,services,esc,body,after,headline,title,content,extra,row,list}))+'</div>':home)+(i===19||i===22?'':require('./studio.cjs').panel(i,services,route))+'</main>'+foot+'</body></html>'
if(i===0){
 const first=require('esbuild').transformSync(fs.readFileSync('style.css','utf8')+'\n'+fs.readFileSync('typography.css','utf8'),{loader:'css',minify:true}).code
 html=html.replace('<link rel="stylesheet" href="/style.css">','<style>'+first+'</style>').replace('<link rel="stylesheet" href="/typography.css">','')
}
if(i===0)html=html.replace('<meta name="viewport"','<script>if(location.protocol!=="file:"&&window.Worker&&HTMLCanvasElement.prototype.transferControlToOffscreen){try{window.studioWorker=new Worker("/knot.js")}catch{}}if(!location.hash&&!history.state&&performance.getEntriesByType("navigation")[0]?.type==="navigate")document.documentElement.classList.add("boot");setTimeout(()=>document.documentElement.classList.remove("boot"),4000)</script><meta name="viewport"')
html=html.replace(/(src|data-src)="\/(origin|campus|home-alive-story|dragon-small|skittex)\.png"/g,'$1="/$2.webp"')
 .replace(/src="\/(project\d)\.jpg"/g,'src="/$1.jpg" srcset="/$1.avif 720w, /$1.jpg 1200w" sizes="(max-width:760px) 94vw, (max-width:1024px) 80vw, 70vw"')
 .replace('</body>','<script defer src="/metrics.js"></script></body>')
if(i===22)html=html.replace('<title>', '<meta name="robots" content="noindex,nofollow"><title>');fs.writeFileSync(dir+'/index.html',html)
})

const offline='preview'
fs.mkdirSync(offline,{recursive:true})
for(const f of fs.readdirSync(out))if(fs.statSync(out+'/'+f).isFile()){
 if(f==='style.css')fs.writeFileSync(offline+'/'+f,fs.readFileSync(out+'/'+f,'utf8').replaceAll('url(/','url('))

 else if(f!=='index.html')fs.copyFileSync(out+'/'+f,offline+'/'+f)
}
const file=i=>i?route(i).slice(1).replaceAll('/','-')+'.html':'index.html'
pages.forEach((d,i)=>{
 const html=fs.readFileSync(path.join(out,route(i),'index.html'),'utf8').replace('<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>','').replace(/(href|src)="(\/[^"]*)"/g,(_,key,value)=>{
 const [slug,query]=value.split('?'),j=pages.findIndex((_,k)=>route(k)===slug)
 return key+'="'+(j<0?slug.slice(1):file(j))+(query?'?'+query:'')+'"'
 })
 fs.writeFileSync(offline+'/'+file(i),html.replaceAll('srcset="/project','srcset="project').replaceAll(', /project',', project').replaceAll('url(/','url(').replaceAll('/home-alive-', 'home-alive-').replace(', /home-alive.jpg',', home-alive.jpg'))
})








// Fingerprint the heavy startup assets only after building the portable preview.
const staticDir=path.join(out,'static')
fs.mkdirSync(staticDir,{recursive:true})
const assets=new Map()
for(const name of ['form.webp','syne.woff2','0.woff2','1.woff2','fraunces.woff2','knot.js']){
 const bytes=fs.readFileSync(path.join(out,name))
 const hash=require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,16)
 const file=hash+'-'+name
 fs.writeFileSync(path.join(staticDir,file),bytes)
 assets.set('/'+name,'/static/'+file)
}
for(const target of [path.join(out,'style.css'),...pages.map((_,i)=>path.join(out,route(i),'index.html'))]){
 let text=fs.readFileSync(target,'utf8')
 for(const [name,url] of assets)text=text.replaceAll('url('+name+')','url('+url+')').replaceAll('"'+name+'"','"'+url+'"')
 fs.writeFileSync(target,text)
}

// Serve precompressed text when the hosting layer supports Brotli.
const zlib=require('node:zlib')
for(const rel of fs.readdirSync(out,{recursive:true})){
 if(!/\.(html|css|js|xml|txt)$/.test(rel))continue
 const target=path.join(out,rel)
 const source=fs.readFileSync(target)
 if(source.length<1024)continue
 fs.writeFileSync(target+'.br',zlib.brotliCompressSync(source,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:6}}))
}
