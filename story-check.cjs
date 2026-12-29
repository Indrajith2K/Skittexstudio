const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([320,390,768,1440].map(async width=>{
 const p=await b.newPage({viewport:{width,height:850},reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(require('path').resolve('preview/about.html')).href)
 await p.evaluate(()=>document.documentElement.style.scrollBehavior='auto')
 await p.locator('[data-reel]').first().click()
 for(let i=0;i<6;i++){
 await p.locator('.cuts>div:visible img').evaluate(img=>img.decode())
 await p.keyboard.press('ArrowRight')
 }
 await p.keyboard.press('Escape')
 for(const el of await p.locator('#team button').all())await el.click()
 await p.locator('#archive').evaluate(el=>el.scrollIntoView())
 await p.locator('.leaf button').last().click()
 await p.waitForFunction(()=>document.querySelectorAll('.plate-art')[1].dataset.visible==='true')
 await p.locator('.leaf button').first().click()
 await p.waitForFunction(()=>document.querySelectorAll('.plate-art')[0].dataset.visible==='true')
 for(let i=0;i<8;i++){
 await p.locator('#chapter-'+i).evaluate(el=>el.scrollIntoView({block:'center'}))
 await p.waitForFunction(i=>document.querySelectorAll('.plate-art')[i].dataset.visible==='true',i)
 await p.locator('.plate-art[data-visible=true] img').evaluate(img=>img.decode())
 }
 for(let i=0;i<5;i++){
 await p.locator('.drawing-copy>div').nth(i).evaluate(el=>el.scrollIntoView({block:'center'}))
 await p.waitForFunction(n=>document.querySelector('.drawing-screen').dataset.shot===String(n),i)
 if(i===3){
 const r=await p.locator('.pad canvas').boundingBox()
 assert(r.y>=0&&r.y+r.height<850,JSON.stringify(r))
 await p.mouse.move(r.x+55,r.y+65)
 await p.mouse.down()
 await p.mouse.move(r.x+105,r.y+90,{steps:5})
 await p.mouse.up()
 }
 if(i===4)assert.match(await p.locator('.flight').getAttribute('d'),/ L429 119$/)
 }
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 assert.deepEqual(errors,[])
 console.log('pass',width)
 }))
 }finally{await b.close()}
})()

