import {WebGLRenderer,Scene,PerspectiveCamera,TorusKnotGeometry,ShaderMaterial,Mesh,Color} from 'three'
// Same geometry and material for worker, inline preview and full-size poster.
async function createKnot(canvas){
let renderer,scene,camera,mesh

 renderer=new WebGLRenderer({canvas,alpha:true,antialias:true})
 scene=new Scene()
 camera=new PerspectiveCamera(38,1,.1,40)
 camera.position.z=6.6
 const geo=new TorusKnotGeometry(1.04,.405,256,48,2,3)
 geo.center()
 mesh=new Mesh(geo,new ShaderMaterial({
 uniforms:{pigment:{value:new Color('#c62c10')}},
 vertexShader:`
 varying vec3 n,v;varying vec2 st;
 void main(){
 vec4 eye=modelViewMatrix*vec4(position,1.);
 v=-eye.xyz;n=normalMatrix*normal;st=uv;
 gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`
 varying vec3 n,v;varying vec2 st;
 uniform vec3 pigment;
 float band(float x,float w,float soft){return 1.-smoothstep(w,w+soft,abs(x));}
 void main(){
 vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
 float edge=pow(1.-max(0.,dot(N,V)),3.);
 float key=dot(N,normalize(vec3(-.5,.82,.6)))*.5+.5;
 float lit=smoothstep(.18,.93,key);
 vec3 c=pigment*(.105+lit*1.32);
 float wave=R.y+.21*R.x-.14*sin(R.z*5.);
 c+=pigment*band(wave-.48,.12,.27)*.85;
 c+=vec3(1.,.86,.76)*band(wave-.65,.024,.15)*.82;
 c+=vec3(1.,.94,.83)*band(wave-.79,.008,.016)*.74;
 c+=vec3(1.,.8,.54)*band(R.x+.77,.015,.084)*smoothstep(-.75,.3,R.y)*.85;
 c+=vec3(.85,.76,.66)*band(R.y+.76,.018,.055)*.46;
 c+=edge*(.28+pigment*1.25);
 c*=.88+.12*cos(6.28318*st.y*45.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
 }))
 scene.add(mesh)
 

 if(typeof document!=='undefined')await renderer.compileAsync(scene,camera)
 return ({size,rx,ry,angle,color,travel=0})=>{
  camera.position.z=6.6+1.9*travel
  if(canvas.width!==size)renderer.setSize(size,size,false)
  mesh.material.uniforms.pigment.value.set(color)
  mesh.rotation.set(rx,ry,angle)
  renderer.render(scene,camera)
 }
}
if(typeof document==='undefined'){
 let surface,render
 self.onmessage=async ({data})=>{
  try{
   if(data.canvas){
    surface=data.canvas
    render=await createKnot(surface)
    render(data)
    self.postMessage('initialized')
   }else if(data.poster){
    render({...data,size:1200})
    const copy=new OffscreenCanvas(1200,1200)
    copy.getContext('2d').drawImage(surface,0,0)
    const bitmap=copy.transferToImageBitmap()
    render(data)
    self.postMessage({bitmap},[bitmap])
   }else{
    render(data)
    self.postMessage('frame')
   }
  }catch(err){self.postMessage('failed')}
 }
}else window.createKnot=createKnot
