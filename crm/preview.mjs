import { preview } from 'vite';
import { simulation } from './simulation.mjs';
import { origin,pages } from '../src/seo.js';
import { Readable } from 'node:stream';

const verify = process.argv.includes('--turnstile');
const port = verify ? 4194 : 4193;
const host = '127.0.0.1:'+port;
const trusted = verify ? 'http://'+host : origin;
async function localWidget() {
  // Receive the separate local widget pair through a private pipe only.
  let input = '';
  for await (const chunk of process.stdin) input += chunk;
  const [siteKey,secret] = input.trim().split('|');
  if (![siteKey,secret].every(v=>typeof v==='string' && /^[A-Za-z0-9_-]{20,128}$/.test(v) && !/^[123]x0{10}/.test(v))) {
    throw Error('Local Turnstile configuration missing or invalid');
  }
  return {siteKey,secret,origin:trusted};
}
const sim = simulation(verify ? await localWidget() : undefined);
await preview({preview:{host:'127.0.0.1',port,strictPort:true, cors:false},plugins:[{
  name:'local-synthetic-crm',
  configurePreviewServer(server) {
    server.middlewares.use(async (req,res,next)=>{
      if (req.headers.host !== host) return res.writeHead(403).end();
      if(req.url !== '/api/enquiries'){
        const path = req.url.split('?')[0];
        if(path!=='/' && Object.hasOwn(pages,path)) req.url=path+'.html';
        return next();
      }
      if(req.method!=='GET' && req.headers.origin!=='http://'+host) return res.writeHead(403).end();
      try {
        const post = req.method==='POST';
        const response = await sim.run(new Request(trusted+req.url,{method:req.method,
          headers:{Origin:trusted,'Content-Type':req.headers['content-type'] || '','CF-Connecting-IP':'127.0.0.1'},
          ...(post?{body:Readable.toWeb(req),duplex:'half'}:{})}));
        res.writeHead(response.status,Object.fromEntries(response.headers)).end(await response.text());
      } catch { res.writeHead(503).end(); }
    });
  }
}]});
console.log('Synthetic preview http://'+host+'/contact');
