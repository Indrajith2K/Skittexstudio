
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Points,Vector2,CatmullRomCurve3,Vector3} from 'three'

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const hero=document.querySelector('.hero')
const stage=document.querySelector('.stage')
const demo=document.querySelector('.demo')
const sequence=document.querySelector('.sequence')
const work=document.querySelector('#studio section')
const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,t)=>a+(b-a)*t
function start(){
 const canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power'})
 if(!context)return
 const renderer=new WebGLRenderer({canvas,context,alpha:true})
 canvas.className='dust'
 canvas.setAttribute('aria-hidden','true')
 const scene=new Scene(),camera=new PerspectiveCamera(42,1,1,5000)
 const path=new CatmullRomCurve3([[.61,.63,0],[.27,.89,.05],[-.35,.85,.16],[-.59,.51,.1],[-.46,.2,-.1],[0,0,-.18],[.47,-.2,-.08],[.58,-.54,.1],[.24,-.88,.19],[-.32,-.87,.04],[-.64,-.62,-.09]].map(v=>new Vector3(...v)))
 const pos=[],seeds=[],count=innerWidth<720?6200:13000
 for(let i=0;i<count;i++){
  const u=(i+.5)/count,p=path.getPointAt(u),d=path.getTangentAt(u)
  const angle=i*2.39996,rad=.15+.035*Math.cos(u*22)+Math.pow(Math.random(),14)*.24
  const width=rad*Math.cos(angle)
  pos.push(p.x-width*d.y,p.y+width*d.x,p.z+rad*Math.sin(angle))
  seeds.push(u,Math.random(),Math.random())
 }
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(pos,3))
 geo.setAttribute('seed',new Float32BufferAttribute(seeds,3))
 const uniforms={travel:{value:0},time:{value:0},phase:{value:0},size:{value:1},resolution:{value:1},box:{value:new Vector2()},rotationXY:{value:new Vector2()}}
 const mat=new ShaderMaterial({uniforms,transparent:true,depthWrite:false,
 vertexShader:`
 attribute vec3 seed;
 uniform float travel,time,phase,size,resolution;
 uniform vec2 box,rotationXY;
 varying vec4 tint;
 void main(){
 float a=seed.x*6.2831853;
 float b=seed.y*6.2831853;
 float t=time*.46;
 vec3 p=position;
 p.z+=.08*sin(3.*a+t);
 float yaw=rotationXY.x+.23*sin(t);
 float tilt=rotationXY.y+.1*cos(t);
 p.xz=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*p.xz;
 p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
 p*=size;
 float spread=sin(phase*3.141593);
 float beat=sin(15.707963*travel);
 float turn=beat*beat;
 float f=a+t*.14+travel*3.141593;
 vec2 rect=vec2(cos(f),sin(f));
 rect=rect*box/pow(pow(abs(rect.x),12.)+pow(abs(rect.y),12.),1./12.);
 float jitter=(seed.z-.5)*(12.+100.*pow(seed.y,7.));
 vec3 frame=vec3(rect+vec2(cos(b),sin(b))*jitter,cos(4.*f+t)*12.+jitter);
 vec3 swirl=vec3(cos(a*2.+b+t)*1.7,sin(a*3.+t)*.78+.18*cos(b*2.),sin(a+t+b)) * size;
 float arc=6.283185*travel+f;
 frame.z+=turn*size*.36*sin(arc*2.+b*.2);
 frame.xy+=turn*size*.065*vec2(sin(arc*3.),cos(arc*2.));
 p=mix(p,frame,phase)+spread*swirl;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=resolution*(.85+1.65*pow(seed.z,4.))*clamp(850./(-mv.z),.68,1.55);
 float light=.5+.5*sin(3.*a-t*2.+position.z*5.);
 vec3 color=mix(vec3(.34,.048,.02),vec3(1.,.35,.065),light);
 color=mix(color,vec3(1.,.73,.25),step(.94,seed.y)*light);
 tint=vec4(color,(.45+.43*seed.y)*(1.-.78*spread));
 }`,
 fragmentShader:`
 varying vec4 tint;
 void main(){
 float r=length(gl_PointCoord-.5);
 gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.25,.5,r)));
 }`})
 const pointer=new Vector2()
 const cloud=new Points(geo,mat)
 cloud.frustumCulled=false
 scene.add(cloud)
 document.body.prepend(canvas)
 let w,h,raf,prev=-40,px=0,py=0,measures,dirty=true
 function resize(){
  w=innerWidth;h=innerHeight
  camera.aspect=w/h
  camera.position.z=h/(2*Math.tan(Math.PI*42/360))
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,w<800?1.3:1.6))
  uniforms.resolution.value=renderer.getPixelRatio()
  renderer.setSize(w,h,false)
  dirty=true
 }
 function measure(){
  const hr=document.querySelector("#why").getBoundingClientRect(),dr=demo.getBoundingClientRect(),wr=work.getBoundingClientRect()
  const panel=demo.firstElementChild
  const active=[...demo.children].find(el=>el.offsetWidth)||panel
  const width=active.offsetWidth
  measures={stageHeight:stage.offsetHeight,hr,dr,wr,width,heroMark:hr.top+hr.height*.6,height:active.offsetHeight,top:sequence.getBoundingClientRect().top,end:sequence.getBoundingClientRect().bottom}
  dirty=false
 }
 function render(t){
  if(document.hidden||reduced.matches)return
  if(dirty)measure()
  const {hr,dr,wr,width,height,top,end,heroMark}=measures
  if(top>h||wr.top<h*.7){canvas.style.opacity='0';return}
  raf=requestAnimationFrame(render)
  if(t-prev<(w<800?30:15))return
  prev=t
  const into=smooth((h-top)/h),out=smooth((h-end)/h)
  const mobile=w<=940
  const cx=mix(mix(hr.left+hr.width*(mobile?.82:.80),dr.left+dr.width/2,into),wr.left+wr.width/2,out)
  const cy=mix(mix(mobile?heroMark:hr.top+hr.height*.44,dr.top+dr.height/2,into),wr.top+wr.height/2,out)
  const radius=mobile?(w<=700?Math.min(w*.117,51):Math.min(w*.104,82)):Math.min(w*.15,h*.24)
  const travel=clamp(-top/Math.max(1,end-top-measures.stageHeight))
  uniforms.travel.value=travel
  const tilt=Math.sin(travel*Math.PI*5)
  cloud.rotation.y=tilt*.17
  cloud.rotation.x=.11*Math.sin(travel*Math.PI*10)
  cloud.rotation.z=tilt*.048
  uniforms.time.value=t*.001
  uniforms.phase.value=into
  uniforms.box.value.set(mix(width,wr.width,out)*.51+9,mix(height,wr.height,out)*.51+9)
  uniforms.size.value=radius
  uniforms.rotationXY.value.lerp(pointer.set(px,py),.06)
  cloud.position.set(cx-w/2,h/2-cy+Math.sin(t*.001)*6*(1-into),0)
  canvas.style.opacity=(mobile?.72+.18*into:1)*smooth(into*3)*(1-out)*smooth((wr.top/h-.7)/.30)
  renderer.render(scene,camera);if(!document.body.classList.contains('webgl')&&renderer.info.render.calls>0)document.body.classList.add('webgl')
 }
 function wake(){
  cancelAnimationFrame(raf)
  dirty=true
  if(!document.hidden&&!reduced.matches)raf=requestAnimationFrame(render)
  else canvas.style.opacity='0'
 }
 resize()
 canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(raf);canvas.remove();document.body.classList.remove('webgl')})
 addEventListener('resize',()=>{resize();wake()})
 addEventListener('pointermove',e=>{px=(e.clientX/w-.5)*.85;py=(e.clientY/h-.5)*.6})
 addEventListener('scroll',wake,{passive:true})
 document.addEventListener('visibilitychange',wake)
 reduced.addEventListener('change',wake)
 const watch=new ResizeObserver(wake);watch.observe(demo);watch.observe(hero.querySelector('h1'));document.fonts.ready.then(wake)
 wake()
}
const nearStage=new IntersectionObserver(entries=>{
 if(reduced.matches||!entries.some(entry=>entry.isIntersecting))return
 nearStage.disconnect()
 try{start()}catch(error){console.warn('Using simplified studio animation',error)}
},{rootMargin:'600px 0px'})
nearStage.observe(sequence)
reduced.addEventListener('change',()=>{if(!reduced.matches&&!document.querySelector('.dust')){nearStage.unobserve(sequence);nearStage.observe(sequence)}})



