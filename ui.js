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
 nav.style.setProperty('--left',(link?.offsetLeft||0)+'px')
 nav.style.setProperty('--width',(link?.offsetWidth||0)+'px')
}
function arrange(){
 toggle(false)
 if(compact.matches)header.append(nav)
 else header.insertBefore(nav,header.querySelector('.btn'))
 underline(active)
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
const buttons=[...document.querySelectorAll('[data-step]')]
function show(n){
 if(!stage||stage.dataset.n===String(n))return
 const previous=Number(stage.dataset.n||0)
 stage.style.setProperty('--direction',n<previous?'-1':'1')
 stage.dataset.n=n
 stage.style.setProperty('--progress',(n+1)*20+'%')
 buttons.forEach((b,i)=>{
 b.setAttribute('aria-pressed',n===i)
 document.querySelectorAll('.note')[i].hidden=n!==i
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
let last=0
function scrollScene(){
 if(Math.abs(scrollY-last)>6){
 header.classList.toggle('away',scrollY>last&&scrollY>100&&!nav.classList.contains('show')&&!header.matches(':focus-within'))
 last=scrollY
 }
 if(!sequence)return
 const length=sequence.offsetHeight-stage.offsetHeight
 if(length>0)show(Math.max(0,Math.min(4,Math.floor(5*(scrollY-(sequence.getBoundingClientRect().top+scrollY))/length))))
}
header.onfocusin=()=>header.classList.remove('away')
addEventListener('scroll',scrollScene,{passive:true})
addEventListener('resize',scrollScene)
scrollScene()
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
  requestAnimationFrame(()=>requestAnimationFrame(mount))
  host.addEventListener('pointerdown',mount,{once:true})
 }
}
