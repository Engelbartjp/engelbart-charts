window.__rep='running';window.__zip=null;(async()=>{try{
const DEOB=t=>{const dc=h=>{const k=parseInt(h.substr(0,2),16);let o='';for(let i=2;i<h.length;i+=2)o+=String.fromCharCode(parseInt(h.substr(i,2),16)^k);return o};return t.replace(/<script data-cfasync="false" src="\/cdn-cgi\/scripts\/[^"]*email-decode\.min\.js"><\/script>/g,'').replace(/href="\/cdn-cgi\/l\/email-protection#([0-9a-f]+)"/g,(m,h)=>'href="mailto:'+dc(h)+'"').replace(/<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]<\/span>/g,(m,h)=>dc(h))};
const fb=DEOB(await (await fetch('/__nope__'+Date.now(),{cache:'no-store'})).text());const files=new Map();const seen=new Set();let q=['/','/events','/robots.txt','/sitemap.xml','/favicon.svg','/impressum.html','/privacy.html','/datenschutz.html','/fonts.css','/fonts-mincho.css','/llms.txt','/en/','/en/column-galapagos.html','/column-galapagos.html'];
const one=async p=>{const r=await fetch(p,{cache:'no-store'});const ct=(r.headers.get('content-type')||'').split(';')[0];let b=await r.arrayBuffer();let txt=/html|css|xml|text/.test(ct)?new TextDecoder().decode(b):'';if(/html/.test(ct)&&txt.includes('cdn-cgi')){txt=DEOB(txt);b=new TextEncoder().encode(txt).buffer}if(p!=='/'&&txt===fb)return[];const fin=new URL(r.url).pathname;let name=/\.[a-z0-9]+$/i.test(p)?p:(fin.endsWith('/')?fin+'index.html':p+'.html');name=name.replace(/^\//,'');if(name==='')name='index.html';if(p==='/')name='index.html';files.set(name,b);const out=[];
 if(/html|css|xml/.test(ct)){for(const m of txt.matchAll(/(?:href|src|content)=["']([^"'#]+)["']|url\(["']?([^"')]+)["']?\)|<loc>([^<]+)<\/loc>/g)){let u=(m[1]||m[2]||m[3]||'').trim();if(!u)continue;if(/^https?:\/\/(www\.)?engelbart\.digital/.test(u))u=u.replace(/^https?:\/\/(www\.)?engelbart\.digital/,'')||'/';else if(/^(data:|mailto:|https?:|\/\/|javascript:|tel:)/.test(u)||/\s/.test(u)||u.length>200)continue;try{u=new URL(u,location.origin+fin).pathname}catch(e){continue}if(!/^\/[\w\-./%]*$/.test(u))continue;if(u.startsWith('/cdn-cgi/'))continue;out.push(u)}}return out};
while(q.length){const batch=[];while(q.length&&batch.length<16){const p=q.shift();if(seen.has(p))continue;seen.add(p);batch.push(p)}const res=await Promise.all(batch.map(one));for(const l of res)for(const u of l)if(!seen.has(u))q.push(u)}
const dec=b=>new TextDecoder().decode(b),enc=s=>new TextEncoder().encode(s).buffer,rep=[];
{const G=await (await fetch('https://raw.githubusercontent.com/Engelbartjp/engelbart-charts/d2eaa00ab7fbe5d7c3948a3f172d7a5fc0cb3bcf/gast.json',{cache:'no-store'})).json();const S='column-galapagos.html';const N='column-gaststaettengesetz.html';
for(const [L,pre] of [['ja',''],['en','en/']]){const c=G[L];let t=dec(files.get(pre+S));const oldH=t.match(/<h1>([^<]*)<\/h1>/)[1];const oldD=t.match(/<meta name="description" content="([^"]*)"/)[1];
 t=t.split(oldH).join(c.title).split(oldD).join(c.desc).split(S).join(N);
 t=t.replace(/<span class="kick">[^<]*<\/span>/,'<span class="kick">'+c.kick+'</span>');
 t=t.replace(/(<div class="by">[\s\S]*?<\/b>)[\s\S]*?(<\/div><\/div>)/,(m,x,y)=>x+c.by+y);
 t=t.replace(/<article>[\s\S]*<\/article>/,()=>'<article>\n'+c.body+'\n</article>');
 t=t.replace(/<div class="note">[\s\S]*?<\/div>/,()=>'<div class="note">'+c.note+'</div>');
 t=t.replace(/<div class="cta"><b>[\s\S]*?<\/b><p>[\s\S]*?<\/p>/,()=>'<div class="cta"><b>'+c.cta_b+'</b><p>'+c.cta_p+'</p>');
 if(t.includes('ガラパゴス')&&L==='ja'||t.includes('Galápagos')&&L==='en')throw new Error('left '+L);files.set(pre+N,enc(t));
 let ix=dec(files.get(pre+'index.html'));const card=ix.match(/<article class="pub">[\s\S]*?<\/article>/)[0];
 let nc=card.replace(/<span class="tag">[^<]*<\/span>/,'<span class="tag">'+c.card_tag+'</span>').replace(/<h3>[\s\S]*?<\/h3>/,'<h3>'+c.title+'</h3>').replace(/<p>[\s\S]*?<\/p>/,()=>'<p>'+c.card_p+'</p>').split(S).join(N);
 ix=ix.replace(card,nc+'\n    '+card);files.set(pre+'index.html',enc(ix));rep.push(L+':ok')}
let sm=dec(files.get('sitemap.xml'));const blocks=sm.match(/<url><loc>[^<]*column-galapagos[\s\S]*?<\/url>/g)||[];for(const bl of blocks)sm=sm.replace(bl,bl+bl.split(S).join(N));files.set('sitemap.xml',enc(sm));
let ll=dec(files.get('llms.txt'));ll=ll.replace(/^(- \[Column: Galápagos[^\n]*)$/m,(m)=>m+'\n- [Column: Opening a restaurant in Berlin under the 2027 restaurant law (English)](https://engelbart.digital/en/'+N+'), [Japanese](https://engelbart.digital/'+N+')');files.set('llms.txt',enc(ll));rep.push('sm:'+blocks.length+' ll:'+ll.includes(N))}
for(const k of [...files.keys()])if(k.startsWith('cotw/'))files.delete(k);
window.__files=files;
const T=new Uint32Array(256);for(let k=0;k<256;k++){let c=k;for(let j=0;j<8;j++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[k]=c>>>0}
const crc=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
const parts=[],cen=[];let off=0;
for(const [name,buf] of files){const u=new Uint8Array(buf),nb=new TextEncoder().encode(name),c=crc(u);
 const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint32(14,c,true);h.setUint32(18,u.length,true);h.setUint32(22,u.length,true);h.setUint16(26,nb.length,true);
 parts.push(h.buffer,nb,u);
 const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint32(16,c,true);e.setUint32(20,u.length,true);e.setUint32(24,u.length,true);e.setUint16(28,nb.length,true);e.setUint32(42,off,true);
 cen.push(e.buffer,nb);off+=30+nb.length+u.length}
let cl=0;for(const x of cen)cl+=x.byteLength;
const z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.size,true);z.setUint16(10,files.size,true);z.setUint32(12,cl,true);z.setUint32(16,off,true);
window.__zip=new Blob([...parts,...cen,z.buffer],{type:'application/zip'});
let cf=0;for(const [k,v] of files)if(/\.(html|xml|txt|css)$/.test(k)&&dec(v).includes('cdn-cgi'))cf++;
window.__rep=rep.join(' ')+' cfleft:'+cf+' files:'+files.size+' zip:'+window.__zip.size+' map:'+dec(files.get('events/index.html')).includes('function renderMap')+' shippori:'+[...files.keys()].filter(k=>k.startsWith('fonts/shippori/')).length;
}catch(e){window.__rep='ERR '+e}})();'started'