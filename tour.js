const studio=document.querySelector('#studio')
const stageTour=studio.querySelector('.stage')
const set=studio.querySelector('.set'),cue=set.querySelector('.cue'),dragon=set.querySelector('.wyrm')
const quiet=matchMedia('(prefers-reduced-motion:reduce)')
let chapter,score
const labels=['Trace the mark ↻','Switch to night','Zoom in · 85 mm','Roll camera ▶','Catch the dragon · 0/5']
function enter(){
 chapter=Number(stageTour.dataset.n||0)
 score=0
 set.className='set'
 dragon.style.cssText=''
 dragon.disabled=chapter!==4
 cue.textContent=labels[chapter]
 cue.disabled=chapter===4
}
new MutationObserver(enter).observe(stageTour,{attributes:true,attributeFilter:['data-n']})
enter()
cue.setAttribute('aria-live','polite')
cue.onclick=()=>{
 if(chapter===0){
 if(!quiet.matches)dragon.animate([{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0 0 0)'}],{duration:1300})
 else dragon.style.filter=dragon.style.filter?'':'none'
 }else if(chapter===4)enter()
 else cue.textContent=set.classList.toggle(['','night','zoom','rolling'][chapter])?['','Switch to day','Zoom out · 35 mm','Rewind ↶'][chapter]:labels[chapter]
}
dragon.onclick=()=>{
 const [x,y]=[[23,27],[76,56],[40,20],[20,60],[50,45]][score++]
 dragon.style.left=x+'%'
 dragon.style.top=y+'%'
 cue.textContent='Caught · '+score+'/5'
 if(score===5){
 dragon.disabled=true
 cue.disabled=false
 cue.textContent='5/5 · Play again ↻'
 cue.focus({preventScroll:true})
 }
}
document.querySelector('#printLab').onclick=e=>{
 e.preventDefault()
 document.querySelector('.lab').scrollIntoView({block:'center'})
 document.querySelector('#customise').click()
}

// Follow the content gutter from the hero to the existing footer mark.

const landing=document.querySelector('footer .logo img')
const trail=document.createElement('div')
trail.className='dragon-trail'
trail.setAttribute('aria-hidden','true')
trail.innerHTML='<svg><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'
const tip=landing.cloneNode()
trail.append(tip)
document.body.append(trail)
const stroke=trail.querySelector('path')
let origin,finish,edge,dock,queued=false,track=[]
function measureTrail(){
 const body=document.body.getBoundingClientRect()
 const start=document.querySelector('main').getBoundingClientRect()
 const logo=landing.getBoundingClientRect()
 origin=18
 finish=logo.top-body.top-origin+logo.height/2
 dock=logo.left-body.left+logo.width/2
 edge=(start.left-body.left)*.48
 trail.style.top=origin+'px'
 trail.style.height=finish+'px'
 trail.style.width=(dock+24)+'px'
 const length=finish-76
 if(length<1){trail.hidden=true;return}
 trail.hidden=false
 const bend=Math.min(18,edge*.31)
 const count=Math.max(1,Math.round(length/260))
 track=[]
 let path='M'+edge+' 0'
 let x=edge
 for(let i=1;i<=count+1;i++){
  const y=(i-1)*length/count
  const d=i>count?76:length/count
  const next=i>count?dock:i===count?edge:edge+(i%2?bend:-bend)
  track.push({x,next,y,d})
  path+=' C'+x+' '+(y+d/3)+' '+next+' '+(y+2*d/3)+' '+next+' '+(y+d)
  x=next
 }
 stroke.setAttribute('d',path)
 drawTrail()
}
let startTime
function drawTrail(){
 queued=false
 if(!track.length)return
 const top=trail.getBoundingClientRect().top
 const now=performance.now()
 startTime??=now
 const progress=Math.min(1,(now-startTime)/1600)
 const entry=quiet.matches?1:1-(1-progress)**3
 const travel=scrollY/innerHeight
 const height=innerHeight*(quiet.matches ? .24+.48*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight) : .52+.25*Math.sin(travel*3.5))
 const remaining=document.documentElement.scrollHeight-scrollY-innerHeight
 const y=Math.min(finish,Math.max(36+(height-top-36)*entry,finish-remaining*2))
 if(entry<1)queueTrail()
 trail.style.visibility=y>0?'visible':'hidden'
 const segment=track.find(part=>part.y+part.d>=y)||track.at(-1)
 const u=Math.max(0,Math.min(1,(y-segment.y)/segment.d))
 const x=segment.x+(segment.next-segment.x)*u*u*(3-2*u)
 const t=Math.max(0,1-(finish-y)/48)
 const size=Math.min(48,edge*1.52+5)
 const h=size*1.65
 stroke.parentNode.style.height=Math.max(0,y-h*.36)+'px'
 tip.style.cssText='width:'+size+'px;height:'+h+'px;left:'+x+'px;top:'+y+'px;opacity:'+(1-t)
 landing.style.opacity=t
}
function queueTrail(){
 if(!queued){queued=true;requestAnimationFrame(drawTrail)}
}
new ResizeObserver(measureTrail).observe(document.body)
addEventListener('scroll',queueTrail,{passive:true})
addEventListener('resize',measureTrail)
quiet.addEventListener('change',measureTrail)
measureTrail()
