const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([390,768,1440,412].map(async width=>{
 const p=await b.newPage({viewport:{width,height:800},reducedMotion:width===412?'reduce':'no-preference'})
 await p.goto(require('url').pathToFileURL(require('path').resolve('preview/index.html')).href)
 await p.waitForSelector('.dragon-trail img:visible')
 await p.waitForTimeout(1700)
 const points=[]
 for(const delta of [0,320,720,-720,-320]){
 if(delta)await p.mouse.wheel(0,delta)
 await p.waitForTimeout(250)
 points.push(await p.evaluate(()=>{
 const img=document.querySelector('.dragon-trail img')
 const r=img.getBoundingClientRect()
 return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2),scrollY,img.naturalWidth]
 }))
 if(width===1440&&delta>=0)await p.screenshot({path:'scroll-'+delta+'.png',clip:{x:0,y:0,width:98,height:800}})
 }
 console.log(width,JSON.stringify(points))
 assert(points.every(([x,y,s,n])=>x>0&&y>0&&y<800&&n>0))
 if(width!==412)assert(points[1][1]-points[2][1]>260)
 await p.locator('footer').scrollIntoViewIfNeeded()
 await p.waitForTimeout(300)
 assert.equal(await p.locator('footer .logo img').evaluate(el=>el.style.opacity),'1')
 }))
 }finally{await b.close()}
})()
