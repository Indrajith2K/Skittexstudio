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
assert.equal(await p.locator('audio,.film-mute').count(),0)
await p.click('.film-toggle')
const paused=await p.locator('#short-film input').inputValue()
await p.waitForTimeout(150)
assert.equal(await p.locator('#short-film input').inputValue(),paused)
for(let i=0;i<8;i++){
 await p.locator('#short-film input').evaluate((el,i)=>{el.value=i*6+3;el.dispatchEvent(new Event('input'))},i)
 await p.locator('.film-frame img').evaluate(el=>el.decode())
 if(i===0&&width===390)await p.screenshot({path:'movie-test.jpg'})
 assert(await p.locator('.film-frame').evaluate(el=>el.clientWidth>120&&el.clientHeight>80))
 assert(await p.locator('#short-film').evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1))
}
await p.click('.film-toggle')
await p.keyboard.press('Escape')
await p.waitForSelector('#short-film',{state:'hidden'})
assert.deepEqual(errors,[])
console.log(width,'passed')
}))}finally{await b.close()}
})()


