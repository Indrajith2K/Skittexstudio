const {chromium}=require('playwright-core')
const fs=require('fs'),server=require('./server.cjs')
const run=process.argv[2],all=run.startsWith("all")
server.listen(0,'127.0.0.1',async()=>{
const b=await chromium.launch({channel:'chrome'}),results=[]
try{
for(const [profile,width,height,mbps,rtt,cpu] of [['phone',390,844,4,100,4],['tablet',768,1024,10,50,2],['desktop',1440,900,30,20,1]]){
const p=await b.newPage({viewport:{width,height},deviceScaleFactor:cpu===1?1:2,isMobile:cpu!==1,hasTouch:cpu!==1})
const c=await p.context().newCDPSession(p)
await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true})
if(!all){
await c.send('Network.emulateNetworkConditions',{offline:false,latency:rtt,downloadThroughput:mbps*125000,uploadThroughput:125000})
await c.send('Emulation.setCPUThrottlingRate',{rate:cpu})
}
await p.addInitScript(()=>{
 window.m={lcp:0,cls:0,blocking:0}
 for(const type of ['largest-contentful-paint','layout-shift','longtask'])new PerformanceObserver(l=>l.getEntries().forEach(e=>{
 if(type==='longtask')m.blocking+=Math.max(0,e.duration-50)
 else if(type==='layout-shift'){if(!e.hadRecentInput)m.cls+=e.value}
 else {m.lcp=Math.round(e.startTime);m.element=e.element?.tagName}
 })).observe({type,buffered:true})
})
const routes=all?fs.readdirSync('preview').filter(f=>f.endsWith('.html')).map(f=>new URL(fs.readFileSync('preview/'+f,'utf8').match(/canonical" href="([^"]+)/)[1]).pathname):(run==='repeat'?['/','/','/','/about','/portfolio']:['/','/about','/portfolio'])
for(let route of routes){
const errors=[]
p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
await p.goto('http://127.0.0.1:'+server.address().port+route,{timeout:90000})
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(all?350:1800)
const metrics=await p.evaluate(()=>({...m,htmlBytes:performance.getEntriesByType('navigation')[0].encodedBodySize,cls:+m.cls.toFixed(3),fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),kb:Math.round([...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((s,e)=>s+e.encodedBodySize,0)/1000),overflow:document.documentElement.scrollWidth>innerWidth}))
if(!all){
 const selector=route==='/'?'[data-finish="1"]':route==='/about'?'[data-shape]:nth-child(2)':'[data-filter="1"]'
 const key=p.locator(selector)
 await key.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await p.waitForTimeout(250)
 await p.evaluate(sel=>{
 window.responseMs=null
 document.querySelector(sel).addEventListener('click',e=>{
 const start=e.timeStamp
 requestAnimationFrame(()=>requestAnimationFrame(()=>window.responseMs=Math.round(performance.now()-start)))
 },{once:true})
 },selector)
 await key.click({timeout:6000})
 await p.waitForFunction(()=>window.responseMs!==null)
 metrics.twoFrames=await p.evaluate(()=>window.responseMs)
 metrics.pressed=await key.getAttribute('aria-pressed')
}
results.push({profile,route,...metrics,errors});if(!all||errors.length||metrics.overflow)console.log(profile,route,JSON.stringify(metrics),errors)
p.removeAllListeners('pageerror');p.removeAllListeners('response')
fs.writeFileSync('perf-'+run+'.json',JSON.stringify(results,null,2))
}
await p.close()
}
}finally{await b.close();server.close()}
})
