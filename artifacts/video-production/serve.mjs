import http from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname} from 'node:path';
const root=resolve('.');
http.createServer((req,res)=>{
  try{
    const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!path.startsWith(root+'\\')&&!path.startsWith(root+'/'))throw Error('path');
    const size=statSync(path).size;
    const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.webm':'video/webm','.mp4':'video/mp4'};
    const headers={'Content-Type':types[extname(path)]||'application/octet-stream','Accept-Ranges':'bytes'};
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    if(range){const start=Number(range[1]),end=Math.min(size-1,range[2]?Number(range[2]):size-1);res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});createReadStream(path,{start,end}).pipe(res)}
    else {res.writeHead(200,{...headers,'Content-Length':size});createReadStream(path).pipe(res)}
  }catch{res.writeHead(404);res.end()}
}).listen(8767,'127.0.0.1',()=>console.log('Video production server: http://127.0.0.1:8767'));
