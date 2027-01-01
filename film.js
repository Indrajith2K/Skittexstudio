// Each shot is six seconds. The same transparent animation layer runs inline and in the player.
;(()=>{
 const root=document.querySelector('.memoir'),film=document.querySelector('#short-film')
 const frame=film.querySelector('.film-frame'),caption=film.querySelector('.film-sub')
 const toggle=film.querySelector('.film-toggle'),seek=film.querySelector('input'),time=film.querySelector('output')
 const voice=film.querySelector('audio'),mute=film.querySelector('.film-mute')
 let silent=false
 mute.onclick=()=>{
  voice.muted=!voice.muted
  mute.textContent=voice.muted?'Unmute':'Mute'
  mute.setAttribute('aria-label',mute.textContent+' narration')
 }
 voice.onended=()=>{elapsed=48;render();play(false)}
 const shots=[
 [0,"Whoa! What would you build with one laptop and a few hours after class?"],
 [4,"In Coimbatore, Indrajith started with games. He’d code long after his homework was done."],
 [1,"Then, in 2025, he started Skittex Studio. And yes, he was still in college!"],
 [5,"He even became a Google Student Ambassador. Imagine juggling all that!"],
 [6,"Then came Home Alive. We had a release date, but couldn’t afford to launch."],
 [2,"So we kept building. We helped travellers plan their next adventure with D2R Holidays."],
 [3,"And SnapBooth? Two million photo strips! That’s what took us to version two."],
 [7,"Today, Indrajith and Dwarkesh lead Skittex. So, what should we build together?"]
 ]
 const art=shots.map(([id])=>root.querySelector('[data-art="'+id+'"]'))
 const cream='#ffe8aa',red='#be371c',dark='#211718',pi=Math.PI
 const ease=v=>Math.min(1,Math.max(0,v))
 function layer(host){
  const canvas=document.createElement('canvas')
  canvas.className='ink-film'
  canvas.width=768;canvas.height=512
  canvas.setAttribute('aria-hidden','true')
  host.append(canvas)
  return canvas.getContext('2d')
 }
 const route=document.createElementNS('http://www.w3.org/2000/svg','path')
 route.setAttribute('d','M319 510 C352 464 613 438 540 397 S241 351 413 329 S637 303 441 280')
 const length=route.getTotalLength()
 function paint(c,id,t){
  c.clearRect(0,0,768,512)
  c.save()
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
  const line=(d,color=cream,width=3)=>{c.lineWidth=width;c.strokeStyle=color;c.stroke(new Path2D(d))}
  function glow(x,y,r){
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#ffc65099');g.addColorStop(1,'#ff762000')
   box(x-r,y-r,r*2,r*2,g)
  }
  if(id===0){
   // Perspective-aligned pixel game on the laptop display.
   c.transform(1,-.017,-.09,1,390,294)
   c.beginPath();c.rect(0,0,166,93);c.clip()
   box(0,0,166,93,'#d73b18')
   for(let i=0;i<5;i++)dot((i*48+240-t*7)%240,14+i%3*8,6,'#ed792d')
   const x=45,y=52-34*Math.max(0,Math.sin(t*pi))
   for(let i=0;i<12;i++)box(i*18-t*54%18,75,17,18,dark)
   for(let i=0;i<3;i++){
    const pos=45+54*(.5+2*i-t)
    if(pos>44)dot(pos,29,4,'#ffdf55')
   }
   box(x,y,13,10,dark);box(x+8,y+4,7,4,cream)
   box(x-2,y+10,14,10,dark)
   box(x+Math.sin(16*t)*5,y+18,7,6,cream)
   box(x+8-Math.sin(16*t)*5,y+18,6,6,dark)
  }else if(id===4){
   // A gust of leaves across the campus steps.
   for(let i=0;i<17;i++){
    c.save();c.translate((i*179+155*t)%900-65,40+(i*71+47*t)%460+24*Math.sin(i+t*4))
    c.rotate(i+t*3);c.scale(.5+Math.abs(Math.sin(t*3+i)),1)
    c.fillStyle=i%2?'#e35918':'#903018'
    c.fill(new Path2D('M-9 0Q0 -8 12 0Q2 7 -9 0'));c.restore()
   }
  }else if(id===1){
   // Steam over the tumbler and ink marks under the sketch.
   for(let i=0;i<3;i++){
    const h=(t*34+i*32)%96
    c.globalAlpha=.55*(1-h/96)
    line('M'+(574+i*18)+' '+(69-h)+' q-14 -12 0 -25 t0 -30',cream,3)
   }
   c.globalAlpha=1;c.translate(311,458);c.rotate(-.19)
   c.setLineDash([270]);c.lineDashOffset=270*(1-ease((t-1)/2))
   line('M0 0 Q90 -12 249 -4 L100 6',red,4)
  }else if(id===5){
   glow(342,97,70+24*Math.sin(t*3))
   c.translate(342,105)
   for(let i=0;i<12;i++){c.rotate(pi/6);const r=73+10*Math.sin(t*4+i);box(-1,r,2,10,cream)}
   for(let i=0;i<55;i++)dot(Math.sin(193*i)*340+6*t,((i*76-t*17+500)%410)-80,1.2,'#fff2ce99')
  }else if(id===6){
   for(let i=0;i<120;i++){
    const y=(i*147+t*(155+i%8*32))%590-40
    const x=450+(i*83)%402-y*.16
    c.globalAlpha=.13+i%5*.06
    line('M'+x+' '+y+'l-3 18',cream,1+i%2)
   }
   c.globalAlpha=.38;glow(617,120,112+8*Math.sin(6*t))
   if(t>2.8){
    const poster=root.querySelector('.silence figure img')
    if(poster.naturalWidth){c.globalAlpha=ease((t-2.8)*1.7)*ease((6-t)*2);c.drawImage(poster,0,0,768,512)}
   }
  }else if(id===2){
   const d=length*ease(t/5.4)
   for(let i=0;i<d;i+=13){const p=route.getPointAtLength(i);dot(p.x,p.y,3,cream)}
   const p=route.getPointAtLength(d)
   dot(p.x,p.y,14,red);dot(p.x,p.y,9,cream);dot(p.x,p.y,5,dark)
  }else if(id===3){
   const source=root.querySelector('[data-art="3"] img')
   if(source.naturalWidth){
    c.translate(381,453-366*ease(t/2.8));c.rotate(-.13)
    c.globalAlpha=ease(t*3)*ease(6-t)
    c.shadowColor='#230909aa';c.shadowBlur=22
    box(-73,0,146,342,'#fff0ca');c.shadowBlur=0
    for(let j=0;j<3;j++){
     box(-64,10+j*101,128,94,dark)
     const alpha=c.globalAlpha
     c.globalAlpha*=ease((t-.7-j*.62)*1.5)
     c.drawImage(source,768+24+j*32,512+50+j*97,142,100,-64,10+j*101,128,94)
     c.globalAlpha=alpha
    }
   }
  }else{
   const u=t/6
   const x=55+714*u,y=388-330*u-74*Math.sin(u*3*pi)
   c.translate(x,y);c.rotate(Math.atan2(-330-222*pi*Math.cos(u*3*pi),714))
   c.fillStyle=cream;c.fill(new Path2D('M28 0L-26 -16L-15 0L-26 16Z'))
   line('M-26 -16L28 0L-26 16L-15 0Z M-15 0L28 0',dark,2)
  }
  c.restore()
 }
 const visible=new Set(),layers=art.map(layer)
 const player=layer(frame),picture=document.createElement('img')
 picture.alt='';frame.prepend(picture)
 let elapsed=0,playing=false,scene=-1,raf=0,last=0
 function render(){
  const i=Math.min(7,Math.floor(elapsed/6))
  if(i!==scene){
   scene=i
   const src=art[i].querySelector('img')
   picture.src=src.src;picture.style.cssText=src.style.cssText
   caption.textContent=shots[i][1]
   if(playing&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    frame.animate([{opacity:.12},{opacity:1}],{duration:410})
    caption.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:460})
   }
  }
  paint(player,shots[i][0],elapsed-i*6)
  seek.value=elapsed
  time.textContent='0:'+String(Math.floor(elapsed)).padStart(2,'0')+' / 0:48'
 }
 function run(now){
  raf=0
  if(document.hidden)return
  if(film.open?!playing:(!visible.size||root.classList.contains('still')||document.querySelector('#cinema').open))return
  if(now-last>=40){
   if(film.open){
    elapsed=silent?Math.min(48,elapsed+(now-last)/1000):Math.min(48,voice.currentTime)
    render()
    if(elapsed>=48){playing=false;toggle.textContent='Replay'}
   }else visible.forEach(i=>paint(layers[i],shots[i][0],(now/1000)%6))
   last=now
  }
  raf=requestAnimationFrame(run)
 }
 function wake(){last=performance.now();if(!raf)raf=requestAnimationFrame(run)}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   const i=art.indexOf(e.target)
   if(e.isIntersecting)visible.add(i);else visible.delete(i)
  })
  wake()
 })
 art.forEach(el=>observer.observe(el))
 new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class']})
 document.querySelector('#cinema').addEventListener('close',wake)
 function play(value){
  playing=value
  toggle.textContent=value?'Pause':elapsed>=48?'Replay':'Play'
  if(!value)voice.pause()
  else if(!silent){
   if(Math.abs(voice.currentTime-elapsed)>.05)voice.currentTime=elapsed
   voice.play().catch(err=>{
    if(err.name==='AbortError'||!playing)return
    silent=true;mute.disabled=true;mute.textContent='Captions only'
   })
  }
  wake()
 }
 document.querySelector('#play-story').onclick=()=>{
  film.showModal()
  elapsed=0;scene=-1
  art.forEach(el=>el.querySelector('img').loading='eager')
  root.querySelector('.silence figure img').loading='eager'
  render();play(true)
 }
 toggle.onclick=()=>{if(elapsed===48)elapsed=0;play(!playing)}
 seek.oninput=()=>{elapsed=Number(seek.value);voice.currentTime=elapsed;render();wake()}
 film.querySelector('.film-close').onclick=()=>film.close()
 film.onclose=()=>play(false)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&film.open)play(false);else wake()})
})()
