const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([[390,844],[768,1024],[1440,900],[844,390],[320,568]].map(async ([width,height])=>{
const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(4500)
await p.goto(require('url').pathToFileURL(require('path').resolve('preview/about.html')).href)
await p.click('#play-story')
await p.waitForFunction(()=>document.querySelector('#short-film input').value>0.3)
const voice=p.locator('#short-film audio')
assert(await voice.evaluate(a=>!a.paused&&a.currentTime>0&&Math.abs(a.duration-48)<.1))
await p.click('.film-mute')
assert(await voice.evaluate(a=>a.muted))
await p.click('.film-mute')
await p.click('.film-toggle')
assert(await voice.evaluate(a=>!a.muted&&a.paused))
for(let i=0;i<8;i++){
 await p.locator('#short-film input').evaluate((el,i)=>{el.value=i*6+3;el.dispatchEvent(new Event('input'))},i)
 assert(await voice.evaluate((a,t)=>Math.abs(a.currentTime-t)<.1,i*6+3))
 await p.locator('.film-frame img').evaluate(el=>el.decode())
 if(i===0&&width===390)await p.screenshot({path:'movie-test.jpg'})
 assert(await p.locator('.film-frame').evaluate(el=>el.clientWidth>120&&el.clientHeight>80))
 assert(await p.locator('#short-film').evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1))
}
await p.click('.film-toggle')
await p.keyboard.press('Escape')
await p.waitForFunction(()=>document.querySelector('#short-film audio').paused)
assert.deepEqual(errors,[])
console.log(width,'passed')
}))}finally{await b.close()}
})()


