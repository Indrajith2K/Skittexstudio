;(()=>{
 const $=s=>document.querySelector(s), list=s=>Array.from(document.querySelectorAll(s))
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const reel=$('#cinema'),cuts=list('.cuts>div')
 const [back,toggle,next]=list('.transport button')
 let index=0,playing=false,timer,zoom
 function playback(){
  clearTimeout(timer)
  toggle.textContent=playing?'Pause':'Play'
  if(playing){
   zoom?.play()
   timer=setTimeout(()=>index===cuts.length-1?stop():show(index+1),3600)
  }else zoom?.pause()
 }
 function stop(){playing=false;playback()}
 function show(n){
  index=(n+cuts.length)%cuts.length
  zoom?.cancel()
  cuts.forEach((item,i)=>item.hidden=i!==index)
  const img=cuts[index].querySelector('img')
  img.src=img.dataset.src
  if(!reduced.matches)zoom=img.animate([{transform:'scale(1)'},{transform:'scale(1.1)'}],{duration:3600,fill:'forwards'})
  $('.transport output').textContent=(index+1)+' / '+cuts.length
  playback()
 }
 list('[data-reel]').forEach(button=>button.onclick=()=>{
  reel.showModal()
  playing=!reduced.matches
  show(0)
 })
 $('.exit-cut').onclick=()=>reel.close()
 reel.onclose=()=>{stop();zoom?.cancel();if(document.fullscreenElement===reel)document.exitFullscreen()}
 back.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 toggle.onclick=()=>{
  if(!playing&&index===cuts.length-1){playing=true;show(0);return}
  playing=!playing;playback()
 }
 reel.onkeydown=e=>{
  if(e.key==='ArrowRight')next.click()
  if(e.key==='ArrowLeft')back.click()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&reel.open)stop()})
})()
;(()=>{
 const pad=document.querySelector('.paper canvas'),ctx=pad.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let points=[],frame
 function add(e){
  const r=pad.getBoundingClientRect()
  points.push([(e.clientX-r.left)*810/r.width,(e.clientY-r.top)*540/r.height])
  paint()
 }
 function paint(n){
  ctx.clearRect(0,0,810,540)
  ctx.lineWidth=5
  ctx.strokeStyle='#6b50cc'
  ctx.beginPath()
  points.forEach(([x,y])=>ctx.lineTo(x,y))
  ctx.stroke()
  if(n===undefined)return
  const [x,y]=points[n],[a,b]=points[Math.max(0,n-2)]
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(Math.atan2(y-b,x-a))
  ctx.fillStyle='#c13920'
  ctx.fill(new Path2D('M32 0L-22 -20L-12 0L-22 20Z'))
  ctx.fillStyle='#ffbe80'
  ctx.fill(new Path2D('M32 0L-22 -20L-12 0Z'))
  ctx.restore()
 }
 function clear(){cancelAnimationFrame(frame);points=[];paint();pad.parentElement.classList.remove('marked')}
 pad.onpointerdown=e=>{clear();pad.parentElement.classList.add("marked");pad.setPointerCapture(e.pointerId);add(e)}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))add(e)}
 pad.onpointerup=e=>{add(e);fly()}
 pad.onkeydown=e=>{
  if(e.key!=='Enter')return
  clear()
  pad.parentElement.classList.add('marked')
  points=Array.from({length:180},(_,i)=>[60+i*3.8,280+115*Math.sin(i/25)])
  fly()
 }
 function fly(){
  const start=performance.now()
  function tick(){
   const t=document.querySelector('.memoir').classList.contains('still')?1:Math.min(1,(performance.now()-start)/1300)
   paint(Math.floor(t*(points.length-1)))
   if(t<1)frame=requestAnimationFrame(tick)
  }
  tick()
 }
 pad.parentElement.querySelector('button').onclick=clear
})()

// Native scrolling drives the story. All text and images remain visible without JS.
;(()=>{
 const root=document.querySelector('.memoir')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const chapters=['archive','morning','founding','home-alive','clients','snapbooth','team','drawing-story','your-idea'].map(id=>document.getElementById(id))
 const names=['After class','College life','Starting Skittex','Home Alive','Client work','SnapBooth','The founders','Try Skidraw','Your idea']
 const guide=document.createElement('div')
 guide.className='story-guide'
 guide.hidden=true
 guide.innerHTML='<select aria-label="Jump to a part of our story">'+names.map((name,i)=>'<option value="'+i+'">'+(i+1)+' / '+name+'</option>').join('')+'</select><button></button>'
 document.body.append(guide)
 const [jump,pause]=guide.children
 const art=i=>root.querySelector('[data-art="'+i+'"]')
 const overlay=(i,content)=>art(i).insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 768 512" preserveAspectRatio="none">'+content+'</svg>')
 const drops=Array.from({length:68},(_,i)=>'<path d="M'+(415+i*97%400)+' '+(i*137%720-100)+'l-6 25"/>').join('')
 overlay(6,'<g stroke="#ffead0" stroke-width="1.6" opacity=".42">'+drops+'</g>')
 const rain=art(6).querySelector('g')
 overlay(7,'<path d="M135 412 Q370 398 415 253 T587 55" stroke="#fff4cf" stroke-width="4" stroke-dasharray="9 10" fill="none"/>')
 const flight=art(7).querySelector('path')
 overlay(2,'<path d="M322 504 C380 481 521 456 548 421 S337 369 373 340 S567 316 561 306 S456 298 438 278" fill="none" stroke="#fff5cb" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/><circle r="9" fill="#fff9df" stroke="#871c0c" stroke-width="4"/>')
 const road=art(2).querySelector('path'),marker=art(2).querySelector('circle')
 const distance=road.getTotalLength()
 const photo=art(3)
 photo.insertAdjacentHTML('beforeend','<button class="expose">Try the shutter</button>')
 const shutter=photo.querySelector('button')
 const total=root.querySelector('.booth strong')
 const formatter=new Intl.NumberFormat('en-US')
 let paused=motion.matches,counted=false,countFrame=0,queued=false,timer
 function count(){
  counted=true
  const start=performance.now()
  function tick(now){
   const progress=paused?1:Math.min(1,(now-start)/1450)
   total.textContent=formatter.format(Math.round(2000000*(1-(1-progress)**3)))
   if(progress<1)countFrame=requestAnimationFrame(tick)
  }
  cancelAnimationFrame(countFrame)
  countFrame=requestAnimationFrame(tick)
 }
 shutter.onclick=()=>{
  clearTimeout(timer)
  if(!paused){
   photo.classList.remove('flash')
   void photo.offsetWidth
   photo.classList.add('flash')
   count()
  }
  shutter.textContent='One more shot!'
  timer=setTimeout(()=>shutter.textContent='Try the shutter',1500)
 }
 const scenes=[...root.querySelectorAll('.passage,.interlude,.diptych,.aside-copy,.silence>div,.silence figure,.byline figure,.memoir>.scene-print')]
 const clamp=x=>Math.min(1,Math.max(0,x))
 function update(){
  queued=false
  const h=innerHeight
  const bounds=chapters.map(el=>el.getBoundingClientRect())
  const index=bounds.reduce((result,r,i)=>r.top<h*.46?i:result,0)
  if(jump!==document.activeElement)jump.selectedIndex=index
  guide.hidden=(bounds[0].top>0||bounds.at(-1).top<h*.65)&&!guide.contains(document.activeElement)
  guide.style.setProperty('--read',clamp((h*.46-bounds[0].top)/(bounds.at(-1).top-bounds[0].top)))
  if(paused)return
  const positions=scenes.map(el=>el.getBoundingClientRect())
  const meter=total.getBoundingClientRect()
  const map=art(2).getBoundingClientRect()
  if(map.bottom>0&&map.top<h){
   const point=road.getPointAtLength(distance*clamp((h-map.top)/(h+map.height)))
   marker.setAttribute('cx',point.x)
   marker.setAttribute('cy',point.y)
  }
  if(!counted&&meter.top<h*.94&&meter.bottom>0)count()
  positions.forEach((box,i)=>{
   if(box.top>h+120||box.bottom< -120)return
   const t=clamp((h-box.top)/Math.min(340,h*.4))
   const lift=(1-t)**2
   const el=scenes[i]
   el.style.translate='0 '+(lift*42)+'px'
   el.style.opacity=1-lift*.68
   if(el.matches('.diptych,.silence figure,.byline figure'))el.style.clipPath='inset(0 '+(lift*42)+'% 0 0 round 16px)'
  })
  art(0).style.setProperty('--light',.5+.5*Math.cos(scrollY/40))
  rain.setAttribute('transform','translate(0 '+(90-180*clamp(bounds[3].top/h))+')')
  flight.style.strokeDashoffset=String(bounds[8].top*.35)
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
 function sync(){
  pause.textContent=paused?'Play motion':'Pause motion'
  marker.style.display=paused?"none":""
  root.classList.toggle("still",paused)
  if(paused){
   scenes.forEach(el=>['opacity','translate','clip-path'].forEach(key=>el.style.removeProperty(key)))
   total.textContent='2,000,000'
   photo.classList.remove('flash')
  }
  update()
 }
 jump.onchange=()=>{
  const el=chapters[Number(jump.value)]
  el.tabIndex=-1
  el.focus({preventScroll:true})
  el.scrollIntoView({behavior:paused?'instant':'smooth'})
 }
 pause.onclick=()=>{paused=!paused;sync();if(!pause.matches(":focus-visible"))pause.blur()}
 motion.addEventListener('change',()=>{paused=motion.matches;sync()})
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 sync()
})()
