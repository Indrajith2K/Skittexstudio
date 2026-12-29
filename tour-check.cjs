const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve('preview/index.html')).href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([[390,844],[768,1024],[1440,900],[320,620],[412,860,'reduce']].map(async ([width,height,reducedMotion])=>{
  const page=await browser.newPage({viewport:{width,height},reducedMotion})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await page.evaluate(()=>document.documentElement.style.scrollBehavior='auto')
  for(let n=0;n<5;n++){
   await page.locator('[data-step="'+n+'"]').click()
   await page.waitForSelector('.stage[data-n="'+n+'"]')
   if(n<4)await page.locator('.cue').click()
  }
  for(let k=0;k<5;k++){
   await page.waitForTimeout(400)
   const r=await page.locator('.wyrm').boundingBox()
   await page.mouse.click(r.x+r.width/2,r.y+r.height/2)
  }
  assert.match(await page.locator('.cue').textContent(),/5\/5/)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  assert.equal(await page.locator('#making').count(),0)
  await page.locator('#why').scrollIntoViewIfNeeded()
  assert.equal(await page.locator('.dragon-trail').count(),0)
  await page.waitForSelector('header .logo img:visible')
  await page.locator('footer').scrollIntoViewIfNeeded()
  await page.waitForSelector('footer .logo img:visible')
  await page.locator('#printLab').click()
  await page.waitForSelector('.editor:visible')
  assert.deepEqual(errors,[])
  console.log(width,'passed')
  await page.close()
 }))
 }finally{await browser.close()}
})()
