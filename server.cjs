const http=require('http'),fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'dist')
const server=http.createServer((req,res)=>{
const url=new URL(req.url,'http://localhost').pathname

const ext=path.extname(url)||'.html'
const file=path.join(root,url,path.extname(url)?'':'index.html')
if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end('Page not found')}
res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.xml':'application/xml','.txt':'text/plain','.woff2':'font/woff2','.avif':'image/avif','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg'})[ext]||'application/octet-stream')
const accepts=(req.headers['accept-encoding']||'').split(',').some(entry=>entry.trim()==='br')
const hasVariant=fs.existsSync(file+'.br')
const compressed=accepts&&hasVariant
const selected=compressed?file+'.br':file
if(hasVariant)res.setHeader('Vary','Accept-Encoding')
if(compressed)res.setHeader('Content-Encoding','br')
const stat=fs.statSync(selected)
res.setHeader('Cache-Control',url.startsWith('/static/')?'public, max-age=31536000, immutable':ext==='.html'?'no-cache':'public, max-age=3600')
res.setHeader('Content-Length',stat.size)
if(req.method==='HEAD')return res.end()
fs.createReadStream(selected).pipe(res)
})
module.exports=server
if(require.main===module)server.listen(4173,'127.0.0.1')

