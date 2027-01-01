const {chromium}=require('playwright-core')
const fs=require('fs'),server=require('./server.cjs')
server.listen(0,'127.0.0.1',async()=>{
 const rows=[]
 const profiles=process.argv[4]==='slow'
  ? [['slow-phone',360,800,6,1.6,150]]
  : [['phone',390,844,4,4,100],['tablet',768,1024,2,10,50],['desktop',1440,900,1,30,20]]
 try{
 for(let n=0;n<Number(process.argv[3]||1);n++)for(const [profile,width,height,rate,mbps,rtt] of profiles){
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:rate===1?1:2,isMobile:rate>1,hasTouch:rate>1})
 p.on('pageerror',e=>console.log(e.message))
 const c=await p.context().newCDPSession(p)
 await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true})
 await c.send('Network.emulateNetworkConditions',{offline:false,latency:rtt,downloadThroughput:mbps*125000,uploadThroughput:125000})
 await c.send('Emulation.setCPUThrottlingRate',{rate})
 await p.addInitScript(()=>{
 window.m={lcp:0,cls:0,blocking:0,maxTask:0}
 new MutationObserver((_,o)=>{if(document.querySelector('.lab.ready')){m.ready=Math.round(performance.now());o.disconnect()}}).observe(document,{subtree:true,attributes:true,attributeFilter:['class']})
 for(const type of ['largest-contentful-paint','layout-shift','longtask'])new PerformanceObserver(l=>l.getEntries().forEach(e=>{
 if(type==='longtask'){m.blocking+=Math.max(0,e.duration-50);m.maxTask=Math.max(m.maxTask,e.duration)}
 else if(type==='layout-shift'){if(!e.hadRecentInput){m.cls+=e.value;m.shift=e.sources.map(x=>[x.node?.nodeName,x.node?.className?.toString(),x.previousRect.y,x.currentRect.y])}}
 else m.lcp=Math.round(e.startTime)
 })).observe({type,buffered:true})
 })
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 await p.waitForSelector('.lab.ready',{timeout:30000})
 await p.waitForTimeout(1200)
 const row=await p.evaluate(()=>({...m,dom:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd|0,worker:document.querySelector('.lab').dataset.mode,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,overflow:document.documentElement.scrollWidth>innerWidth}))
 await p.locator('[data-finish="1"]').click()
 await p.waitForSelector('[data-finish="1"][aria-pressed="true"]')
 console.log(profile,row)
 rows.push({profile,...row});fs.writeFileSync('cold-'+process.argv[2]+'.json',JSON.stringify(rows,null,2))
 }finally{await b.close()}
 }
 }finally{server.close()}
})
