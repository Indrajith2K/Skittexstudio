const base=document.currentScript.src
let box=document.querySelector('#object'),canvas=document.querySelector('#sculpture')
const lab=box.parentElement, pause=document.querySelector('#pause'), editor=lab.querySelector('form')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let paused=motion.matches,visible=true,angle=.18,rx=.23,ry=-.26,targetX=rx,targetY=ry,drag,finish=0,last=0,id
const colors=['#c62c10','#d47f0a','#282827']

// Keep mesh, shaders and poster resolution intact. Limit only excess pixel density.
const constrained=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4
function resolution(){
 const density=constrained?1.4:1.7
 return Math.max(1,Math.min(constrained?960:1250,Math.round(box.clientWidth*Math.min(density,devicePixelRatio))))
}
let worker,render,busy=false,queued=false,size=1,resolvePoster,settle
const initialized=new Promise(resolve=>settle=resolve)
// Move the actual mesh and camera together as the opening composition exits.
let travel=0,exitAt=0,span=1
function measureExit(){
 const rect=box.getBoundingClientRect()
 exitAt=rect.top+scrollY
 span=Math.max(1,rect.height)
}
function followScroll(){
 if(paused||motion.matches||drag)return
 const t=Math.min(1,Math.max(0,(scrollY-exitAt+span*.30)/(span*1.3)))
 travel=t*t*(3-2*t)
}
const state=()=>({rx:rx+travel*.55,ry:ry-travel*1.1,angle:angle+travel*.86,color:colors[finish],size,travel})
addEventListener('scroll',followScroll,{passive:true})
addEventListener('resize',()=>{measureExit();followScroll()})
document.fonts.ready.then(()=>{measureExit();followScroll()})
function painted(){
 if(!lab.classList.contains('ready')){clearTimeout(watchdog);lab.classList.add('ready')}
}
function draw(){
 if(worker){
  if(busy){queued=true;return}
  busy=true
  worker.postMessage(state())
 }else if(render){
  render(state())
  painted()
 }else if(lab.classList.contains('fallback')){
  box.querySelector('svg').style.transform='translate(-50%,-50%) rotate('+angle+'rad) rotateY('+ry+'rad)'
 }
}
function script(name){
 return new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.src=new URL(name+'.js',base)
  el.onload=resolve;el.onerror=reject
  document.head.append(el)
 })
}
let retrying=false,watchdog
async function inline(){
 if(retrying)return
 retrying=true
 clearTimeout(watchdog)
 lab.dataset.mode='inline'
 worker?.terminate()
 worker=null
 resolvePoster?.(null)
 lab.classList.remove('ready')
 const fresh=canvas.cloneNode(false)
 canvas.replaceWith(fresh)
 canvas=fresh
 try{
  await script('knot')
  render=await window.createKnot(canvas)
 }catch{
  lab.classList.add('fallback')
  document.querySelector('#hint').textContent='Studio monogram'
 }
 settle()
 wake()
}
function start(){
 if(location.protocol==='file:'||!canvas.transferControlToOffscreen||!window.Worker)return inline()
 try{
  lab.dataset.mode='worker'
  worker=window.studioWorker||new Worker(new URL('knot.js',base))
  watchdog=setTimeout(inline,10000)
  worker.onerror=inline
  worker.onmessage=({data})=>{
   if(data==='failed')return inline()
   if(data.bitmap){resolvePoster(data.bitmap);return}
   if(data==='initialized'){painted();settle();queued=true}
   if(data==='frame')painted()
   busy=false
   if(queued&&visible&&!document.hidden){queued=false;draw()}
  }
  busy=true
  const surface=canvas.transferControlToOffscreen()
  size=resolution()
  worker.postMessage({...state(),canvas:surface},[surface])
 }catch{inline()}
}
new IntersectionObserver((entries,observer)=>{
 if(entries.some(e=>e.isIntersecting)){
  observer.disconnect()
  script('motion').catch(()=>{})
 }
},{rootMargin:'650px 0px'}).observe(document.querySelector('.sequence'))
function tick(t){
 if(!visible||document.hidden)return
 if(!drag&&!paused&&t-last<30){id=requestAnimationFrame(tick);return}
 const dt=Math.min(.05,(t-last)/1000)
 last=t
 if(!paused&&!drag)angle+=dt*.14
 rx+=(targetX-rx)*.15;ry+=(targetY-ry)*.15
 draw()
 if(visible&&(!paused||Math.abs(rx-targetX)+Math.abs(ry-targetY)>.001))id=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
function wake(){cancelAnimationFrame(id);if(visible)id=requestAnimationFrame(tick)}
new ResizeObserver(()=>{
 const s=resolution()
 if(s)size=s
 measureExit();followScroll()
 wake()
}).observe(box)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(box)
function update(){
 if(motion.matches)travel=0
 followScroll()
 pause.textContent=paused?'▶':'Ⅱ'
 pause.setAttribute('aria-label',paused?'Play rotation':'Pause rotation')
 wake()
}
update()
pause.onclick=()=>{paused=!paused;update()}
motion.onchange=()=>{paused=motion.matches;update()}
box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,targetX,targetY]}
box.onpointermove=e=>{
 if(!drag)return
 targetY=drag[3]+(e.clientX-drag[0])*.012
 targetX=drag[2]+(e.clientY-drag[1])*.012
 wake()
}
box.onlostpointercapture=()=>{drag=null;wake()}
box.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 targetX+=e.key==='ArrowUp'?-.28:e.key==='ArrowDown'?.28:0
 targetY+=e.key==='ArrowLeft'?-.28:e.key==='ArrowRight'?.28:0
 wake()
}
const finishes=[...document.querySelectorAll('[data-finish]')]
finishes.forEach((btn,i)=>btn.onclick=()=>{
 finish=i
 finishes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 
 lab.style.setProperty('--tone',colors[i])
 box.querySelector('svg g').setAttribute('stroke',colors[i])
 wake()
})
const customise=document.querySelector('#customise')
customise.onclick=()=>{editor.hidden=false;editor.elements.title.select()}
document.querySelector('#dismiss').onclick=()=>{editor.hidden=true;customise.focus()}
editor.onkeydown=e=>{if(e.key==='Escape')document.querySelector('#dismiss').click()}
editor.onsubmit=async e=>{
 e.preventDefault()
 const title=editor.elements.title.value.trim()||'SKITTEX'
 const poster=document.createElement('canvas')
 poster.width=1200;poster.height=1500
 const c=poster.getContext('2d')
 c.fillStyle='#f6f1eb';c.fillRect(0,0,1200,1500)
 c.fillStyle='#201d1a';c.font='bold 24px monospace';c.fillText('SKITTEX STUDIO     /     FORM STUDY 01',65,85)
 c.textAlign='right';c.fillText(finishes[finish].title.toUpperCase(),1135,85)
 await initialized
 const bitmap=worker?await new Promise(resolve=>{
  resolvePoster=resolve
  worker.postMessage({...state(),poster:true})
 }):null
 if(bitmap){
  c.drawImage(bitmap,0,92)
  bitmap.close()
 }else if(render){
  render({...state(),size:1200})
  c.drawImage(canvas,0,92)
  draw()
 }else{
 const svg=box.querySelector('svg').cloneNode(true)
 svg.removeAttribute('style');svg.setAttribute('width',1000);svg.setAttribute('height',1100)
 const image=new Image()
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
 await image.decode();c.drawImage(image,100,110)
 }
 c.fillStyle=colors[finish];c.textAlign='center';c.font='800 148px Syne, sans-serif'
 c.fillText(title,600,1410,1080)
 const a=document.createElement('a');a.download='skittex-form-study.png';a.href=poster.toDataURL();a.click()
}
const choices=document.querySelectorAll('[data-case]')
choices.forEach((btn,i)=>btn.onclick=()=>{
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.querySelectorAll('.case').forEach((panel,j)=>panel.hidden=i!==j)
})

function reveal(){
 if(!document.documentElement.classList.contains('boot'))return
 document.documentElement.classList.remove('boot')
}
addEventListener('scroll',reveal,{once:true,passive:true})
// Let the hero paint first, then schedule the rest between frames.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(window.requestIdleCallback)requestIdleCallback(reveal,{timeout:120})
 else setTimeout(reveal,60)
}))
start()
