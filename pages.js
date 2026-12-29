(()=>{
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const on=(s,event,fn)=>one(s)?.addEventListener(event,fn)
function use(key,fn){
 const buttons=all('[data-'+key+']')
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
  fn(i)
 })
}
use('goal',i=>all('.directory a').forEach((el,n)=>el.hidden=i>0&&![[],[1,3,4],[0,1,4],[2,3,4]][i].includes(n)))
use('monitor',i=>all('.monitor a').forEach((el,n)=>el.hidden=n!==i))
use('filter',i=>all('.project').forEach((el,n)=>el.hidden=i>0&&(i===1?n>=2:n<2)))
use('plan',i=>{
 all('.inner article').forEach((el,n)=>el.hidden=i>0&&n!==i-1)
 one('.inner .grid').classList.toggle('single',!!i)
})
use('poster',i=>{
 const pic=one('.poster img')
 pic.src=pic.src.replace(/[124]\.png$/,[1,4,2][i]+'.png')
 one('.poster strong').textContent=['Form & colour','Flow & rhythm','Prism & light'][i]
})
on('[data-initials]','input',e=>{
 const s=e.target.value.trim()||'Aa'
 const em=document.createElement('em');em.textContent=s
 const strong=one('.identity strong')
 strong.replaceChildren(s+' ',em)
 strong.style.fontSize='min('+(s.length===3?10:14)+'cqw,82px)'
})
use('device',mode=>all('.monitor a').forEach(a=>{
 a.querySelectorAll('img').forEach((el,j)=>el.hidden=j!==mode)
 a.closest('.monitor').classList.toggle('portrait',mode===1)
}))
use('palette',mode=>{
 const art=one('.identity')
 art.dataset.colour=mode
 art.querySelector('output').textContent=['Clay　 /　 #762114','Forest　 /　 #123F31','Cobalt　 /　 #243DAC'][mode]
})
use('gel',mode=>one('.shoot').style.filter=['none','hue-rotate(-40deg)','hue-rotate(190deg) saturate(.52)'][mode])
all('[data-print]').forEach((el,j)=>el.onclick=()=>all('[data-poster]')[j].click())
all('[data-poster]').forEach((el,j)=>el.addEventListener('click',()=>{
 all('[data-print]').forEach((btn,n)=>btn.setAttribute('aria-pressed',j===n))
}))
const film=one('.movie canvas')
if(film){
 const ctx=film.getContext('2d'),seek=one('[data-timeline]'),play=one('[data-play]')
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,raf,visible=false
 function paint(){
  const t=time*Math.PI/4000,grade=Number(one('[data-grade]').value)
  ctx.fillStyle='#100d13';ctx.fillRect(0,0,1440,600)
  ctx.globalCompositeOperation='lighter'
  for(let j=0;j<68;j++){
   const u=j/68
   ctx.strokeStyle='hsla('+(grade*2.8-75+u*32)+',94%,'+(42+u*21)+'%,.54)'
   ctx.lineWidth=1.8
   ctx.beginPath()
   for(let x=0;x<=1440;x+=6){
    const y=300+Math.sin(x*.004+t+u*3)*151+Math.sin(x*.008-t*2+u*2)*74+Math.sin(t+u*6)*31
    ctx.lineTo(x,y)
   }
   ctx.stroke()
  }
  ctx.globalCompositeOperation='source-over'
  seek.value=time
  one('.movie output').textContent='00:0'+Math.floor(time/1000)+' / 00:08'
 }
 function tick(now){
  if(!playing||!visible)return
  if(now-last>32){time=(time+Math.min(60,now-last))%8000;last=now;paint()}
  raf=requestAnimationFrame(tick)
 }
 function run(){
  cancelAnimationFrame(raf)
  play.textContent=playing?'Pause Ⅱ':'Play ▶'
  paint()
  if(playing&&visible)raf=requestAnimationFrame(tick)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(film)
 play.onclick=()=>{playing=!playing;run()}
 seek.oninput=()=>{time=Number(seek.value);playing=false;run()}
 one('[data-grade]').oninput=paint
 run()
}

on('[data-light]','input',e=>{
 const n=+e.target.value
 one('.shoot').style.background='radial-gradient(ellipse at '+n+'% 58%,#ffdbb6,#bd6644 43%,#521714 85%)'
 one('.bottle').style.boxShadow=(50-n)*1.2+'px 18px 24px #40150d99, inset '+(n-50)*.6+'px 0 28px #fff5'
})
on('[data-game]','click',e=>{
 const btn=e.currentTarget,arena=one('.game'),out=one('.tool output')
 btn.disabled=true;arena.scrollIntoView({block:'center',behavior:'instant'})
 let score=0,seconds=10
 const target=document.createElement('button')
 target.setAttribute('aria-label','Catch the spark');target.textContent='✦'
 arena.parentElement.removeAttribute('aria-hidden')
 arena.append(target)
 if(e.detail===0)target.focus({preventScroll:true})
 function move(){
  target.style.left=4+Math.random()*72+'%'
  target.style.top=4+Math.random()*60+'%'
  out.textContent=score+(score===1?' hit · ':' hits · ')+seconds+'s'
 }
 target.onclick=()=>{score++;move()}
 move()
 const timer=setInterval(()=>{
  seconds--
  out.textContent=score+(score===1?' hit · ':' hits · ')+seconds+'s'
  if(seconds===0){
   const focused=document.activeElement===target;clearInterval(timer);target.remove();btn.disabled=false;if(focused)btn.focus({preventScroll:true});btn.textContent='Play again';out.textContent=score+(score===1?' hit':' hits')+' in 10 seconds'
  }
 },1000)
})
on('.find input','input',e=>{
 const q=e.target.value.trim().toLowerCase()
 const items=all('.inner details,.post')
 items.forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q))
 const count=items.filter(el=>!el.hidden).length
 one('.find output').textContent=q?(count?count+' found':'No matches'):''
})
for(const btn of all('[data-copy],[data-code]')){
 btn.onclick=async()=>{
  const text=btn.hasAttribute('data-code')?btn.nextElementSibling.textContent:one('link[rel=canonical]').href
  const original=btn.textContent
  try{await navigator.clipboard.writeText(text);btn.textContent='Copied ✓'}
  catch{const area=document.createElement('textarea');area.value=text;btn.after(area);area.select();btn.textContent='Select and copy';area.onblur=()=>area.remove()}
  setTimeout(()=>btn.textContent=original,2000)
 }
}
const bar=one('.reading')
if(bar){
 const update=()=>bar.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,one('.story').getBoundingClientRect().bottom+scrollY-innerHeight*.6))+')'
 addEventListener('scroll',update,{passive:true});update()
}
})()

if(document.querySelector('.study')){
 const viewer=document.querySelector('.walkthrough dialog')
 const figures=document.querySelectorAll('.walkthrough figure')
 const screens=document.querySelectorAll('[data-screen]')
 screens.forEach((btn,j)=>btn.onclick=()=>{
  screens.forEach(b=>b.setAttribute('aria-pressed',btn===b))
  figures.forEach((el,k)=>el.hidden=j!==k)
 })
 for(const btn of document.querySelectorAll('.zoom')){
  btn.onclick=()=>{
   const original=btn.querySelector('img')
   const expanded=viewer.querySelector('img')
   expanded.src=original.src.replace(/\.jpg$/,'.png')
   expanded.alt=original.alt
   viewer.showModal();scale('fit')
  }
 }
 const viewport=viewer.querySelector('.viewport')
 const photo=viewport.querySelector('img')
 function scale(value){
  const before=photo.getBoundingClientRect()
  const fx=(viewport.scrollLeft+viewport.clientWidth/2)/Math.max(viewport.clientWidth,before.width)
  const fy=(viewport.scrollTop+viewport.clientHeight/2)/Math.max(viewport.clientHeight,before.height)
  const fit=Math.min(viewport.clientWidth/photo.naturalWidth,viewport.clientHeight/photo.naturalHeight,1)
  const ratio=value==='fit'?fit:value==='full'?1:Math.min(1,fit*2)
  photo.style.width=Math.round(photo.naturalWidth*ratio)+'px'
  viewport.scrollLeft=photo.offsetWidth*fx-viewport.clientWidth/2
  viewport.scrollTop=photo.offsetHeight*fy-viewport.clientHeight/2
  viewer.querySelectorAll('[data-scale]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scale===value))
  viewer.dataset.scale=value
 }
 viewer.querySelector('button').onclick=()=>viewer.close()
 viewer.querySelectorAll('[data-scale]').forEach(b=>b.onclick=()=>scale(b.dataset.scale))
 photo.onclick=()=>scale(viewer.dataset.scale==='fit'?'2':'fit')
 photo.onload=()=>scale('fit')
 viewer.onclick=e=>{if(e.target===viewer||e.target===viewport)viewer.close()}
 addEventListener('resize',()=>{if(viewer.open)scale(viewer.dataset.scale)})
 document.querySelectorAll('header nav a')[1].setAttribute('aria-current','location')
}


/* Service studies share the choice made in the interactive demo. */
;(()=>{
 const field=document.querySelector('.field')
 if(!field)return
 const takes=[...field.querySelectorAll('[data-take]')]
 const panels=[...field.querySelectorAll('[aria-live] p')]
 const link=field.querySelector('a')
 const tools=[...document.querySelectorAll('[data-monitor],[data-palette],[data-poster],[data-gel]')]
 const seek=document.querySelector('[data-timeline]')
 function select(i){
  takes.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  panels.forEach((p,j)=>p.hidden=i!==j)
  field.dataset.active=i
  if(link.search)link.href=link.href.replace(/study=\d/,'study='+i)
 }
 tools.forEach((btn,i)=>btn.addEventListener('click',()=>select(i)))
 takes.forEach((btn,i)=>btn.onclick=()=>{
  select(i)
  tools[i]?.click()
  if(seek){seek.value=[0,4000,7600][i];seek.dispatchEvent(new Event('input'))}
 })
 seek?.addEventListener('input',()=>select(Math.min(2,Math.floor(seek.value/2700))))
 const initials=document.querySelector('[data-initials]')
 initials?.addEventListener('input',()=>field.querySelectorAll('text').forEach(el=>el.textContent=initials.value.trim()||'Aa'))
 const light=document.querySelector('[data-light]')
 light?.addEventListener('input',()=>field.style.setProperty('--light',light.value+'%'))
 const game=document.querySelector('.game')
 if(game)new MutationObserver(()=>select(game.querySelector('button')?0:2)).observe(game,{childList:true})
 game?.addEventListener('click',e=>{if(e.target.closest('button'))select(1)})
})()
;(()=>{
 const cards=[...document.querySelectorAll('.p12 .project')]
 if(!cards.length)return
 const arrange=()=>{
  const visible=cards.filter(c=>!c.hidden)
  cards.forEach(c=>c.classList.toggle('feature-work',c===visible[0]||c===visible[5]))
  document.querySelector('.work-count').textContent=visible.length+' projects'
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',arrange))
 arrange()
})()
