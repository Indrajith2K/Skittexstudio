const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{await Promise.all([[360,800],[820,1180],[1366,768],[844,390]].map(async ([width,height])=>{
 const touch=width<1000
 const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(3500)
 await p.goto(require('url').pathToFileURL(require('path').resolve('preview/about.html')).href)
 const act=async selector=>touch?p.tap(selector):p.locator(selector).press('Enter')
 await act('a[href="#morning"]')
 await p.waitForTimeout(850)
 await act('.story-guide button')
 await p.waitForSelector('.memoir.still')
 await p.selectOption('.story-guide select','5')
 await p.waitForTimeout(200)
 assert(Math.abs((await p.locator('#snapbooth').boundingBox()).y-100)<10)
 await act('.story-guide button')
 await act('.expose')
 await p.waitForTimeout(1600)
 assert.equal(await p.locator('.booth strong').innerText(),'2,000,000')
 await p.selectOption('.story-guide select','7')
 await p.waitForTimeout(950)
 await act('.paper canvas')
 await p.waitForSelector('.paper.marked')
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 }))}finally{await b.close()}
})()

