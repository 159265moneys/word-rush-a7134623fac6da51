import fs from 'node:fs/promises';
import crypto from 'node:crypto';
await fs.rm('dist',{recursive:true,force:true});
await fs.mkdir('dist',{recursive:true});
for (const file of ['index.html','style.css','manifest.webmanifest','src','assets']) await fs.cp(file,`dist/${file}`,{recursive:true});
const files = [];
async function walk(dir) {
  for (const e of await fs.readdir(dir,{withFileTypes:true})) {
    const p = `${dir}/${e.name}`;
    if (e.isDirectory()) await walk(p); else files.push(p.replace('dist/','./'));
  }
}
await walk('dist');
const hash = crypto.createHash('sha256');
for (const file of files.sort()) hash.update(await fs.readFile(file.replace('./','dist/')));
const version = hash.digest('hex').slice(0,12);
await fs.writeFile('dist/sw.js', `const CACHE='dopa-${version}';\nconst FILES=${JSON.stringify(['./',...files])};\nself.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dopa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});`);
await fs.writeFile('dist/.nojekyll','');
console.log(`Built ${files.length} files · ${version}`);
