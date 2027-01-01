// Release containment before the chapter enters view so shadows and hover lifts stay intact.
if(document.documentElement.classList.contains('boot')&&CSS.supports('content-visibility:auto')){
 const chapters=document.querySelectorAll('#why,#studio>section,.p0 main>.launchpad,footer')
 const prepare=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.remove('defer-chapter')
   prepare.unobserve(entry.target)
  }
 },{rootMargin:'480px 0px'})
 for(const el of chapters){
  el.classList.add('defer-chapter')
  prepare.observe(el)
 }
 function revealChapters(){
  prepare.disconnect()
  chapters.forEach(el=>el.classList.remove('defer-chapter'))
 }
 addEventListener('hashchange',revealChapters,{once:true})
 addEventListener('beforeprint',revealChapters,{once:true})
}
const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(open){
 nav.classList.toggle('show',open)
 menu.setAttribute('aria-expanded',open)
 menu.setAttribute('aria-label',open?'Close menu':'Open menu')
}
menu.onclick=()=>toggle(!nav.classList.contains('show'))

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const header=document.querySelector('header')
const compact=matchMedia('(max-width:940px)')
const links=[...nav.children]
const clean=path=>path.replace(/\/index\.html$|\.html$|\/$/,'')
const current=clean(location.pathname)
for(const link of links){
 const route=clean(link.pathname)
 if(current===route)link.setAttribute('aria-current','page')
 else if(link!==links[0] && route && (current.startsWith(route+'/')||current.startsWith(route+'-')))link.setAttribute('aria-current','location')
}
if(/^p(9|10|11)$/.test(document.body.className))links[2].setAttribute('aria-current','location')
const active=nav.querySelector('[aria-current]')
function underline(link){
 if(compact.matches)return
 const left=link?.offsetLeft||0,width=link?.offsetWidth||0
 nav.style.setProperty('--left',left+'px')
 nav.style.setProperty('--width',width+'px')
}
function arrange(){
 toggle(false)
 if(compact.matches)header.append(nav)
 else if(nav.previousElementSibling!==header.querySelector('.logo'))header.insertBefore(nav,header.querySelector('.btn'))
 requestAnimationFrame(()=>underline(active))
}
arrange()
compact.addEventListener('change',arrange)
document.fonts.ready.then(()=>underline(active))
new ResizeObserver(()=>underline(active)).observe(nav)
for(const a of links){
 a.onpointerenter=()=>underline(a)
 a.onfocus=()=>underline(a)
 a.onclick=()=>toggle(false)
}
nav.onpointerleave=()=>underline(nav.querySelector(':focus-visible')||active)
header.addEventListener('focusout',e=>{
 if(!nav.contains(e.relatedTarget))underline(active)
 if(!header.contains(e.relatedTarget))toggle(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus()}
})
menu.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){e.preventDefault();toggle(true);links[0].focus()}
})
nav.addEventListener('keydown',e=>{
 const delta={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]
 if(delta){e.preventDefault();links[(links.indexOf(e.target)+links.length+delta)%links.length].focus()}
})
window.addEventListener('pageshow',()=>{toggle(false);underline(active)})
document.addEventListener('click',e=>{
 const button=e.target.closest('.switch button,.chooser button,.track button')
 if(button&&!reduce.matches)button.animate([{scale:'.96'},{scale:'1.035'},{scale:'1'}],{duration:230,easing:'ease-out'})
})
document.addEventListener('click',e=>{if(!header.contains(e.target))toggle(false)})
const sequence=document.querySelector('.sequence'),stage=document.querySelector('.stage')
const notes=document.querySelectorAll('.note')
const buttons=[...document.querySelectorAll('[data-step]')]
function show(n){
 if(!stage||stage.dataset.n===String(n))return
 const previous=Number(stage.dataset.n||0)
 stage.style.setProperty('--direction',n<previous?'-1':'1')
 stage.dataset.n=n
 stage.style.setProperty('--progress',(n+1)*20+'%')
 buttons.forEach((b,i)=>{
 b.setAttribute('aria-pressed',n===i)
 notes[i].hidden=n!==i
 })
}
buttons.forEach((btn,i)=>{
 btn.setAttribute('aria-label',btn.textContent)
 btn.onclick=()=>{
 const length=sequence.offsetHeight-stage.offsetHeight
 if(length>0)window.scrollTo({top:(sequence.getBoundingClientRect().top+scrollY)+(i+.5)*length/5,behavior:'instant'})
 show(i)
 }
})
document.querySelectorAll('.board>div').forEach((el,i)=>el.style.animationDelay=i*23+'ms')
let nearSequence=false,scrollFrame=0
if(sequence)new IntersectionObserver(([entry])=>{
 nearSequence=entry.isIntersecting
 if(nearSequence)scrollScene()
},{rootMargin:'200px'}).observe(sequence)
function scheduleScene(){
 if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;scrollScene()})
}
let last=0
function scrollScene(){
 if(Math.abs(scrollY-last)>6){
 header.classList.toggle('away',scrollY>last&&scrollY>100&&!nav.classList.contains('show')&&!header.matches(':focus-within'))
 last=scrollY
 }
 if(!sequence||!nearSequence)return
 const length=sequence.offsetHeight-stage.offsetHeight
 if(length>0)show(Math.max(0,Math.min(4,Math.floor(-5*sequence.getBoundingClientRect().top/length))))
}
header.onfocusin=()=>header.classList.remove('away')
addEventListener('scroll',scheduleScene,{passive:true})
addEventListener('resize',scheduleScene)
scheduleScene()
if (!CSS.supports("animation-timeline: view()")) {
const observer=new IntersectionObserver(entries=>{
 entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target)
 if(!reduce.matches)target.animate([{opacity:.08,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{duration:720,easing:'cubic-bezier(.16,1,.3,1)'})
 })
},{rootMargin:'0px 0px 4% 0px'})
document.querySelectorAll('section h2,article,.project,.row,.story p,details').forEach(el=>{
 if(el.getBoundingClientRect().top>innerHeight)observer.observe(el)
})
}
for(const el of document.querySelectorAll('.project,.visual,.demo')){
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduce.matches)return
  const r=el.getBoundingClientRect()
  el.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*10+'deg')
  el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*13+'deg')
 })
 el.addEventListener('pointerleave',()=>{
  el.style.removeProperty('--rx');el.style.removeProperty('--ry')
 })
}




document.querySelectorAll('.launchpad').forEach(panel=>{
 const controls=[...panel.querySelectorAll('[data-kind]')]
 const steps=[...panel.querySelectorAll('.brief-step')]
 function select(index){
  controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  steps.forEach((s,i)=>s.hidden=i!==index)
  panel.style.setProperty('--spin',(index*47)+'deg')
  panel.style.setProperty('--sweep',(110+index*22)+'deg')
 }
 controls.forEach((b,i)=>b.addEventListener('click',()=>select(i)))
 select(controls.findIndex(b=>b.matches('[aria-pressed=true]')))
})

// Paint the studio artwork before setting up WebGL. Reuse the low-priority preload.
{
 const bundle=document.querySelector('link[as="script"]')
 if(bundle){
  const host=document.querySelector('.lab,.emblem')
  const script=document.createElement('script')
  script.src=bundle.href
  let pending
  const queue=e=>{pending=e.target.closest('button')}
  host.addEventListener('click',queue)
  script.onload=()=>{host.removeEventListener('click',queue);pending?.click()}
  script.onerror=()=>{host.removeEventListener('click',queue);host.querySelectorAll('button').forEach(b=>b.disabled=true)}
  const mount=()=>{if(!script.isConnected)document.head.append(script)}
  new IntersectionObserver(([entry],observer)=>{
   if(entry.isIntersecting){observer.disconnect();mount()}
  },{rootMargin:'500px'}).observe(host)
  host.addEventListener('pointerdown',mount,{once:true})
 }
}

// Pause only repeating decorative motion. Keep scroll timelines and entrances intact.
const decoration=new IntersectionObserver(entries=>{
 for(const e of entries)e.target.classList.toggle('scene-sleep',!e.isIntersecting)
},{rootMargin:'160px'})
document.querySelectorAll('.demo,.lab,.launchpad,.visual,.screen').forEach(el=>decoration.observe(el))
