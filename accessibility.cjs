const {chromium}=require('playwright-core'),fs=require('fs'),server=require('./server.cjs')
const axe=require('axe-core').source
const report=[]
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([390,1440].map(async width=>{
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 for(const file of fs.readdirSync('preview').filter(f=>f.endsWith('.html'))){
 const route=new URL(fs.readFileSync('preview/'+file,'utf8').match(/canonical" href="([^"]+)/)[1]).pathname
 await p.goto('http://127.0.0.1:'+server.address().port+route)
 await p.evaluate(()=>document.fonts.ready)
 await p.addScriptTag({content:axe})
 const violations=await p.evaluate(async()=>{
 const result=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
 return result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({where:n.target.join(' '),why:n.failureSummary}))}))
 })
 report.push({width,route,violations})
 }
 }))
 const seen=new Set()
 for(const r of report)for(const v of r.violations){
 if(!seen.has(v.id))console.log(v.id,r.route,v.nodes[0])
 seen.add(v.id)
 }
 console.log(report.length,'scans,',report.filter(r=>r.violations.length).length,'with findings')
 if(report.some(r=>r.violations.length))process.exitCode=1
 fs.writeFileSync('accessibility-results.json',JSON.stringify(report,null,2))
 }finally{await browser.close();server.close()}
})
