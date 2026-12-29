const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([390,768,1440].map(async width=>{
 const p=await b.newPage({viewport:{width,height:800}})
 await p.goto(require('url').pathToFileURL(require('path').resolve('preview/index.html')).href)
 await p.waitForSelector('.dragon-trail',{state:'attached'})
 await p.evaluate(()=>document.fonts.ready)
 const points=[]
 for(const delta of [0,400,800,400,0,99999]){
 points.push(await p.evaluate(async d=>{
 const trail=document.querySelector('.dragon-trail')
 scrollTo({top:scrollY+trail.getBoundingClientRect().top+d,behavior:'instant'})
 await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))))
 const r=trail.querySelector('img').getBoundingClientRect()
 return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2),document.querySelector('footer .logo img').style.opacity]
 },delta))
 }
 console.log(width,JSON.stringify(points))
 assert(points[2][1]-points[0][1]>350)
 assert(Math.abs(points[4][1]-points[0][1])<5)
 assert.equal(points[5][2],'1')
 }))
 }finally{await b.close()}
})()
