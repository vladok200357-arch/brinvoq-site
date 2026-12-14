import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
const root = resolve(process.env.SITE_DIST || 'dist');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain'};
createServer(async(req,res)=>{
  try {
    const url = new URL(req.url,'http://127.0.0.1');
    const path = decodeURIComponent(url.pathname);
    let file = resolve(root,`.${path}`);
    if (!file.startsWith(root+sep) && file!==root) throw Error('Invalid path');
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/')) {res.writeHead(308,{Location:path+'/'+url.search});res.end();return;}
      file=resolve(file,'index.html');
    }
    const content=await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:content);
  } catch {
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
    res.end(await readFile(resolve(root,'404.html')));
  }
}).listen(Number(process.env.PORT || 4173),'127.0.0.1',()=>console.log('Production files: http://127.0.0.1:4173/ (real directory routing and 404)'));
