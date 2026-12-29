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
