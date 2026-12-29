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
const frames=[...studio.querySelector('.lightbox').children],beats=[...studio.querySelector('.beats').children]
const stacked=matchMedia('(max-height:570px),(prefers-reduced-motion:reduce)')
function layoutTour(){
 frames.forEach((frame,i)=>{
 if(stacked.matches)beats[i].prepend(frame)
 else studio.querySelector('.lightbox').append(frame)
 frame.hidden=false
 })
 studio.querySelector('.lightbox').hidden=stacked.matches
 updateTour()
}
const base=document.querySelector('footer')
const endMark=base.querySelector('.logo img').cloneNode()
endMark.className='thread-end'
base.append(endMark)
studio.insertAdjacentHTML('beforeend','<svg class="thread" aria-hidden="true" viewBox="0 0 60 1000" preserveAspectRatio="none"><path fill="none" stroke="#cc301f" stroke-width="1.6" vector-effect="non-scaling-stroke" d="M30 0 C-25 90 95 145 30 245 S95 390 30 490 S95 640 30 740 S90 900 25 1000"/></svg>')
const thread=studio.querySelector('.thread')
function updateTour(){
 const top=studio.getBoundingClientRect().top
 const bottom=base.getBoundingClientRect().top
 const remaining=document.documentElement.scrollHeight-scrollY-innerHeight
 const line=Math.max(innerHeight*.77,innerHeight-remaining+120)
 thread.style.height=(bottom-top-64)+'px'
 thread.style.clipPath='inset(0 0 '+Math.max(0,bottom-line-64)+'px)'
 base.style.setProperty('--unwind',quiet.matches?'0%':Math.min(100,Math.max(0,(bottom-line)*100/64))+'%')
 if(!stacked.matches){
 let current=0
 beats.forEach((beat,i)=>{if(beat.getBoundingClientRect().top<innerHeight*.68)current=i})
 frames.forEach((frame,i)=>{
 if(i===current&&frame.hidden)frame.animate([{opacity:.3,scale:'1.04'},{opacity:1,scale:'1'}],{duration:480})
 frame.hidden=i!==current
 })
 }
}
stacked.onchange=layoutTour
layoutTour()
addEventListener('resize',updateTour)
addEventListener('scroll',updateTour,{passive:true})
