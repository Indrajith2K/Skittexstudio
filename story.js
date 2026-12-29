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
 function clear(){cancelAnimationFrame(frame);points=[];paint()}
 pad.onpointerdown=e=>{clear();pad.setPointerCapture(e.pointerId);add(e)}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))add(e)}
 pad.onpointerup=e=>{
  add(e)
  const start=performance.now()
  function tick(){
   const t=reduced.matches?1:Math.min(1,(performance.now()-start)/1300)
   paint(Math.floor(t*(points.length-1)))
   if(t<1)frame=requestAnimationFrame(tick)
  }
  tick()
 }
 pad.parentElement.querySelector('button').onclick=clear
})()
