const {chromium}=require('playwright-core')
const fs=require('node:fs')
const server=require('./server.cjs')
const routes=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('index.html')).map(f=>'/'+f.replaceAll('\\','/').replace(/\/?index\.html$/,''))
const sizes=[[320,640],[360,800],[375,812],[390,844],[412,915],[430,932],[844,390],[768,1024],[820,1180],[1024,768],[1440,900],[1920,1080]]
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 const issues=[],checks=[]
 let count=0
 async function check(){
  while(sizes.length){
   const [width,height]=sizes.shift()
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<=1024,isMobile:width<=1024})
   p.setDefaultTimeout(5500)
   let route
   const fail=msg=>issues.push([width,route,msg])
   p.on('pageerror',e=>fail(e.message))
   p.on('response',r=>{if(r.status()>=400)fail(r.url())})
   for(route of routes){
    try{
     await p.goto('http://127.0.0.1:'+server.address().port+route)
     await p.waitForFunction(()=>!document.documentElement.classList.contains('boot'))
     const errors=await p.evaluate(async()=>{
      await document.fonts.ready
      const errors=[]
      await Promise.all(Array.from(document.images).filter(i=>i.getAttribute('src')).map(async i=>{
       i.loading='eager'
       try{await i.decode()}catch{errors.push('image '+i.src)}
      }))
      if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page overflow')
      for(const el of document.querySelectorAll('h1,h2,h3,p,summary,header,button')){
       if(!el.clientWidth||!el.clientHeight)continue
       if(el.scrollWidth>el.clientWidth+4&&getComputedStyle(el).overflowX==='visible')errors.push(el.tagName+' '+el.innerText.slice(0,24))
      }
      return errors
     })
     errors.forEach(fail)
     if(await p.locator('#menu').isVisible()){
      await p.tap('#menu')
      await p.waitForSelector('nav.show')
      if(await p.locator('nav').evaluate(n=>n.getBoundingClientRect().bottom>innerHeight+1&&getComputedStyle(n).overflowY!=='auto'))fail('menu height')
      await p.tap('#menu')
     }
     const paint=await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime)
     checks.push({width,height,route,firstPaintMs:paint})
     await p.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
     if(route==='/'){
      await p.goto('http://127.0.0.1:'+server.address().port+'/#why')
      await p.waitForFunction(()=>{
       const why=document.querySelector('#why')
       const offset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)+parseFloat(getComputedStyle(why).scrollMarginTop)
       return Math.abs(why.getBoundingClientRect().top-offset)<2
      })
     }
     count++
    }catch(e){fail(e.message.slice(0,90))}
   }
   await p.close()
   console.log(width,routes.length,issues.length)
  }
 }
 try{await Promise.all([check(),check(),check()])
 fs.writeFileSync('responsive-results.json',JSON.stringify({count,issues,checks},null,2))
 if(issues.length)process.exitCode=1
 }finally{await browser.close();server.close()}
})
