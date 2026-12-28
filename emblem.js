import {Scene,PerspectiveCamera,WebGLRenderer,InstancedMesh,BoxGeometry,MeshStandardMaterial,DirectionalLight,HemisphereLight,Color,Object3D} from 'three'
import pixels from './dragon.json'
const host=document.querySelector('.emblem'),canvas=host.querySelector('canvas')
const media=matchMedia('(prefers-reduced-motion: reduce)')
const buttons=[...host.querySelectorAll('[data-shape]')]
const pause=host.querySelector('[data-pause]')
let target=0,paused=media.matches,drag,angle=0,slope=0
const tau=Math.PI*2,N=pixels.length/2
const poses=[[],[],[],[]]
for(let i=0;i<N;i++){
 const x=(pixels[i*2]-545)/825,y=(1015-pixels[i*2+1])/825
 const u=(i%90)/89-.5,v=Math.floor(i/90)/62-.5
 const a=i*2.39996,f=i/N
 poses[0].push([x,y,.068*Math.sin(y*7+x*3)+.016*Math.cos(a)])
 const t=u*tau
 poses[1].push([1.68*u,1.06*v+.24*Math.sin(t+v*4),.34*Math.cos(t*1.4+v*3)])
 const j=i%3-1,s=((i*79)%N)/N-.5
 poses[2].push([j?j*(.78-.68*Math.abs(s))+.145*v:s*.49+v*.14,s*(j?1:1.34),Math.sin(a)*.065])
 const edge=Math.abs(v)>.34&&Math.abs(v)<.46&&Math.cos(15*t)>-.36
 const gap=Math.abs(v)<.29&&Math.cos(4*t)>-.86
 poses[3].push([u*1.8,(edge||gap?Math.sign(v||1)*.29:v)*.92+.24*Math.sin(t),.3*Math.cos(t)])
}
function start(){
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!context)return drawWithoutGL()
 const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true})
 const scene=new Scene(),cam=new PerspectiveCamera(36,1,.01,20)
 cam.position.z=3.55
 const mesh=new InstancedMesh(new BoxGeometry(1,1,1),new MeshStandardMaterial({metalness:.42,roughness:.31}),N)
 mesh.frustumCulled=false
 scene.add(mesh,new HemisphereLight(0xfff1da,0xcb4526,1.6))
 const lamp=new DirectionalLight(0xffefe2,3.2)
 lamp.position.set(-3,4,5);scene.add(lamp)
 const rim=new DirectionalLight(0xff6231,3);rim.position.set(2,-2,-1);scene.add(rim)
 const dummy=new Object3D(),pos=poses[0].map(p=>p.slice())
 const coral=new Color('#fa3818'),gold=new Color('#ffc073')
 for(let i=0;i<N;i++){
  const tone=.5+.5*Math.sin(poses[0][i][1]*5+poses[0][i][0]*3)
  mesh.setColorAt(i,coral.clone().lerp(gold,.08+.6*tone**3+.22*Math.sin(i*97)**6))
 }
 let raf,prev=0,time=0,visible=false,elapsed=2,from=pos,lastTarget=-1
 function frame(ms){
  if(!visible||document.hidden)return
  const dt=Math.min(.06,(ms-prev)/1000)
  if(dt<.026){raf=requestAnimationFrame(frame);return}
  prev=ms
  if(!paused&&!drag)time+=dt
  if(lastTarget!==target){
   elapsed=lastTarget<0?2:0;lastTarget=target;from=pos.map(p=>p.slice())
  }
  elapsed+=dt
  if(media.matches)elapsed=2
  if(elapsed<=1.4||!host.classList.contains("rendered")||mesh.userData.pose!==target){
  for(let i=0;i<N;i++){
   const p=pos[i],q=poses[target][i],r=from[i]
   let t=Math.max(0,Math.min(1,(elapsed-i/N*.23)*1.15))
   t=t*t*(3-2*t)
   const burst=Math.sin(t*Math.PI),a=i*2.39996
   for(let k=0;k<3;k++)p[k]=r[k]+(q[k]-r[k])*t
   const ripple=Math.sin(q[1]*6+q[0]*4+time*1.7)
   dummy.position.set(p[0]+burst*.36*Math.sin(a),p[1]+burst*.32*Math.cos(a),p[2]+burst*.46*Math.cos(a*.82)+ripple*.046)
   const size=target===0?.0116:target===1?.016:.013
   dummy.scale.set(size,size,.045+.023*ripple)
   dummy.rotation.set(0,.17*ripple,burst*Math.sin(a)*2.4)
   dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
  }
  mesh.instanceMatrix.needsUpdate=true
  if(elapsed>=1.2)mesh.userData.pose=target
  }
  mesh.rotation.set(slope+.08*Math.sin(time*.64),angle+.29*Math.sin(time*.72+.4),.035*Math.cos(time))
  lamp.position.x=Math.sin(time*.8)*4
  renderer.render(scene,cam)
  host.classList.add('rendered')
  if(!paused||elapsed<1.25)raf=requestAnimationFrame(frame)
 }
 function wake(){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
 new ResizeObserver(()=>{
  const d=Math.min(1150,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.75)))
  renderer.setSize(d,d,false);wake()
 }).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(host)
 document.addEventListener('visibilitychange',wake)
 host.addEventListener('update',wake)
 canvas.onwebglcontextlost=()=>{visible=false;host.classList.remove('rendered')}
}
function update(){
 pause.textContent=paused?'Play':'Pause'
 host.style.setProperty('--turn',angle+'rad')
 host.dispatchEvent(new Event('update'))
}
buttons.forEach((btn,i)=>btn.onclick=()=>{
 target=i;angle=slope=0
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 host.dataset.view=i
 host.querySelector('output').textContent=btn.dataset.shape
 update()
})
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,slope]}
canvas.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.013;slope=drag[3]+(e.clientY-drag[1])*.01;update()}}
canvas.onlostpointercapture=()=>{drag=null;update()}
canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 angle+=e.key==='ArrowLeft'?-.22:e.key==='ArrowRight'?.22:0
 slope+=e.key==='ArrowUp'?-.22:e.key==='ArrowDown'?.22:0
 update()
}
pause.onclick=()=>{paused=!paused;update()}
media.onchange=()=>{paused=media.matches;update()}
try{start()}catch(e){console.warn(e)}
update()

function drawWithoutGL(){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 let time=0,raf,last=0,visible=false
 const colors=['#f9401c','#ff742d','#ffb770','#ffd395']
 const points=poses[0].map(p=>p.slice())
 function frame(t){
  if(!visible||document.hidden)return
  if(t-last<40){raf=requestAnimationFrame(frame);return}
  last=t
  if(!paused&&!drag)time+=.03
  const a=angle+.26*Math.sin(time),c=Math.cos(a),s=Math.sin(a)
  const h=Math.cos(slope),v=Math.sin(slope)
  let moving=false
  ctx.clearRect(0,0,800,800)
  for(let j=0;j<N;j++){
   const p=points[j],to=poses[target][j]
   for(let k=0;k<3;k++){
    const diff=to[k]-p[k]
    if(Math.abs(diff)>.001)moving=true
    p[k]+=diff*(media.matches?1:.19)
   }
   const [x,y,z]=p,z1=z*c-x*s,scale=348/(1-(v*y+z1*h)*.25)
   ctx.fillStyle=colors[Math.floor(1.95+1.85*Math.sin(y*4+x*2+time))]
   ctx.fillRect(400+scale*(x*c+z*s),400-scale*(y*h-z1*v),4.5,4.5)
  }
  host.classList.add('rendered')
  if(!paused||moving)raf=requestAnimationFrame(frame)
 }
 function wake(){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
 canvas.width=canvas.height=800
 host.addEventListener('update',wake)
 document.addEventListener('visibilitychange',wake)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(host)
}

