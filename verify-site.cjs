const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict'),server=require('./server.cjs')
const files=fs.readdirSync('preview').filter(f=>f.endsWith('.html'))
const titles=new Set(),descriptions=new Set()
for(const f of files){
 const html=fs.readFileSync('preview/'+f,'utf8')
 titles.add(html.match(/<title>(.*?)<\/title>/)[1])
 descriptions.add(html.match(/name="description" content="([^"]+)/)[1])
 const data=JSON.parse(html.match(/application\/ld\+json">([^<]+)/)[1])['@graph']
 assert(data.some(x=>x.url===html.match(/rel="canonical" href="([^"]+)/)[1]))
 assert(fs.existsSync('dist/'+new URL(data[2].image).pathname.slice(1)))
 assert.equal(html.match(/<h1>/g)?.length,1)
}
assert.equal(titles.size,30);assert.equal(descriptions.size,30)
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([390,768,1440].map(async width=>{
 const p=await browser.newPage({viewport:{width,height:900},hasTouch:width<1000,reducedMotion:'reduce'})
 p.setDefaultTimeout(6500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const go=async path=>{await p.goto('http://127.0.0.1:'+server.address().port+path);await p.evaluate(()=>document.fonts.ready)}
 for(let i=3;i<=8;i++){
 await go(new URL(require('./content/pages.json')[i].url).pathname)
 for(const j of [1,2,0]){
 await p.locator('[data-take="'+j+'"]').click()
 assert.equal(await p.locator('.takes [aria-pressed=true]').getAttribute('data-take'),String(j))
 assert.equal(await p.locator('.field p:visible').count(),1)
 }
 if(i===4)await p.locator('.field').screenshot({path:'game-test-brand'+width+'.jpg'})
 if(i!==8){
 await p.locator('.field a').click()
 await p.waitForURL('**/contact?*')
 assert.match(await p.locator('textarea').inputValue(),/caught my eye/)
 }
 }
 await go('/portfolio')
 await p.keyboard.press('Tab')
 await p.keyboard.press('Enter')
 assert.equal(await p.evaluate(()=>document.activeElement.id),'content')
 await p.locator('.feature-work').first().screenshot({path:'game-test-feature'+width+'.jpg'})
 for(const j of [1,2,0]){
 await p.locator('[data-filter="'+j+'"]').click()
 assert.equal(await p.locator('.project:visible').count(),[7,2,5][j])
 }
 assert.deepEqual(errors,[])
 console.log(width,'services, brief links, portfolio, skip link passed')
 }))
 }finally{await browser.close();server.close()}
})
