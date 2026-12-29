;(()=>{
 const $=s=>document.querySelector(s), list=s=>Array.from(document.querySelectorAll(s))
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const portraits=list('#team button')
 portraits.forEach(btn=>btn.onclick=()=>{
  const open=btn.getAttribute('aria-expanded')==='false'
  portraits.forEach(item=>{
   const active=open&&btn===item
   item.setAttribute('aria-expanded',active)
   document.getElementById(item.getAttribute('aria-controls')).hidden=!active
  })
 })
 const pages=list('.chapters>div'), art=list('.plate-art'), folio=$('.folio')
 const [prev,nextPage]=list('.leaf button')
 let current=-1
 function readPage(){
  const r=folio.getBoundingClientRect()
  const mobile=matchMedia('(max-width:720px)').matches
  const line=mobile?Math.max(innerHeight*.51,r.height+68+innerHeight*.19):innerHeight*.5
  let n=0
  pages.forEach((el,i)=>{if(el.getBoundingClientRect().top<=line)n=i})
  if(current===n)return
  current=n
  art.forEach((el,i)=>{el.dataset.visible=i===n;el.setAttribute('aria-hidden',i!==n)})
  $('.leaf span').textContent='0'+(n+1)+' / 08'
  prev.disabled=n===0
  nextPage.disabled=n===7
 }
 function go(delta){
  const target=pages[current+delta]
  if(!target)return
  const offset=matchMedia('(max-width:720px)').matches?folio.offsetHeight+86:innerHeight*.16
  window.scrollBy({top:target.getBoundingClientRect().top-offset,behavior:reduced.matches?'instant':'smooth'})
 }
 prev.onclick=()=>go(-1)
 nextPage.onclick=()=>go(1)
 addEventListener('scroll',readPage,{passive:true})
 addEventListener('resize',readPage)
 readPage()
 const screen=$('.drawing-screen'), steps=list('.drawing-copy>div')
 const pad=$('.pad canvas'),ctx=pad.getContext('2d'),flight=$('.flight')
 const original=flight.getAttribute('d')
 let ink=''
 function draw(e){
  const box=pad.getBoundingClientRect()
  const x=Math.round((e.clientX-box.left)*540/box.width)
  const y=Math.round((e.clientY-box.top)*360/box.height)
  ink+=(e.type==='pointerdown'?'M':'L')+x+' '+y
  if(e.type==='pointerdown')ctx.moveTo(x,y)
  else{ctx.lineTo(x,y);ctx.stroke()}
 }
 ctx.scale(1.5,1.5)
 ctx.lineWidth=3
 ctx.lineCap='round'
 ctx.strokeStyle='#614eda'
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);ctx.beginPath();draw(e)}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))draw(e)}
 $('.pad button').onclick=()=>{ctx.clearRect(0,0,540,360);ink=''}
 function update(){
  const box=screen.getBoundingClientRect()
  if(box.bottom<0||box.top>innerHeight)return
  const threshold=steps[0].getBoundingClientRect().left<box.right?box.bottom+innerHeight*.22:innerHeight*.55
  let n=0
  steps.forEach((item,i)=>{if(item.getBoundingClientRect().top<threshold)n=i})
  if(screen.dataset.shot===String(n))return
  flight.setAttribute('d',n===4&&ink.includes('L')?ink+' L429 119':original)
  screen.dataset.shot=n
  const plane=$('.plane')
  plane.getAnimations().forEach(animation=>animation.cancel())
  if(n===4&&!reduced.matches){
   const length=flight.getTotalLength()
   const route=Array.from({length:101},(_,i)=>{
    const point=flight.getPointAtLength(length*i/100)
    return {transform:'translate('+(point.x-429)+'px,'+(point.y-119)+'px)',opacity:Math.min(1,i/8)}
   })
   plane.animate(route,{duration:1800})
  }
 }
 addEventListener('scroll',update,{passive:true})
 addEventListener('resize',update)
 update()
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
