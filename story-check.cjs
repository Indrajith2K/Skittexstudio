const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([320,390,768,1440,2506].map(async width=>{
 const p=await b.newPage({viewport:{width,height:850},reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(require('path').resolve('preview/about.html')).href)
 await p.evaluate(()=>document.documentElement.style.scrollBehavior='auto')
 if(width===390||width===1440)await p.screenshot({path:'narrative'+width+'.jpg'})
 await p.locator('[data-reel]').first().click()
 for(let i=0;i<6;i++){
 await p.locator('.cuts>div:visible img').evaluate(img=>img.decode())
 await p.keyboard.press('ArrowRight')
 }
 await p.keyboard.press('Escape')
 assert.equal(await p.locator('.scene-print').count(),8)
 const gap=await p.evaluate(()=>document.querySelector('#drawing-story').getBoundingClientRect().top-Math.max(...Array.from(document.querySelector('#team').children,el=>el.getBoundingClientRect().bottom)))
 assert(gap>=0&&gap<140,'gap '+gap)
 assert.equal(await p.locator('.travel-story img').count(),1)
 assert.equal(await p.locator('.silence figure img').getAttribute('src'),'home-alive-story.png')
 await p.locator('.memoir summary').click();for(const img of await p.locator('.memoir img:visible').all()){
 await img.scrollIntoViewIfNeeded()
 await img.evaluate(el=>el.decode())
 }
 await p.locator('.paper canvas').evaluate(el=>el.scrollIntoView({block:'center'}))
 const r=await p.locator('.paper canvas').boundingBox()
 await p.mouse.move(r.x+50,r.y+65)
 await p.mouse.down()
 await p.mouse.move(r.x+155,r.y+120,{steps:10})
 await p.mouse.up()
 assert(await p.locator('.paper canvas').evaluate(el=>el.getContext('2d').getImageData(0,0,810,540).data.some(x=>x)))
 await p.locator('.paper button').click()
 await p.locator('.memoir summary').click()
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 assert.deepEqual(errors,[])
 console.log('pass',width)
 }))
 }finally{await b.close()}
})()


