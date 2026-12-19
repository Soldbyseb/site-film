(function(){
function start(){
const root=document.getElementById('srf');if(!root||root.classList.contains('live'))return;
const cover=document.querySelector('.main .content > .cover');if(!cover)return;
// the theme clips the page wrapper, which would stop the film from holding still while you scroll
const wrap=document.querySelector('.page-wrapper');if(wrap){wrap.style.setProperty('overflow','visible','important');wrap.style.setProperty('overflow-x','clip','important')}
cover.parentNode.insertBefore(root,cover);document.body.classList.add('srf-on');root.classList.add('live');
const $=s=>document.querySelector(s),film=$('#srf-film'),track=$('#srf-track'),says=[1,2,3,4].map(i=>$('#srf-say'+i)),top_=$('#srf-top'),shade=$('#srf-shade'),bar=$('#srf-load'),B=root.dataset.film;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,tall=innerHeight>innerWidth*1.05;
// when each block of words is on screen, as a share of the whole film
const copy=[[-1,-.5,0.06,0.0966],[0.1512,0.1853,0.2872,0.3513],[0.4795,0.5217,0.6585,0.7256],[.915,.948,9,10]];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
let pos=0,vel=0,last=performance.now(),ready=false;
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<821,reel=$('#srf-reel'),pen=reel.getContext('2d',{alpha:false});
// Pictures are drawn on a canvas, ahead of the scroll, and neighbours are blended so there are no visible steps.
let src=null,drawn='';
const pad=k=>String(k);
// ---------- phones and tablets: packed pictures, decoded off the main thread ----------
function stills(){
 const dir=tall?'m':'w',n=tall?MN:WN,packs=tall?8:4,blobs=new Array(n).fill(null),live=new Map(),busy=new Set();let got=0;
 reel.width=tall?640:1280;reel.height=tall?1028:720;
 const get=async k=>{for(let t=0;t<3;t++){try{const r=await fetch(B+dir+k+'.json');if(r.ok)return await r.json()}catch(e){}}return[]};
 const put=list=>{for(const[i,b]of list){const raw=atob(b),u=new Uint8Array(raw.length);for(let q=0;q<raw.length;q++)u[q]=raw.charCodeAt(q);blobs[i]=new Blob([u],{type:'image/webp'});got++}bar.style.transform='scaleX('+cl(got/n)+')';if(got===n)bar.style.opacity=0;drawn=''};
 (async()=>{put(await get(0));for(let k=1;k<packs;k+=2){const a=await Promise.all([get(k),k+1<packs?get(k+1):[]]);put(a[0]);put(a[1])}})();
 const open_=b=>self.createImageBitmap?createImageBitmap(b).catch(()=>viaImg(b)):viaImg(b);
 const viaImg=b=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=URL.createObjectURL(b)});
 const want=i=>{if(i<0||i>=n||!blobs[i]||live.has(i)||busy.has(i)||busy.size>5)return;busy.add(i);open_(blobs[i]).then(m=>{live.set(i,m);drawn=''}).catch(()=>{}).finally(()=>busy.delete(i))};
 return{n,at:i=>live.get(i),near(i){for(let d=0;d<n;d++){if(live.has(i-d))return i-d;if(live.has(i+d))return i+d}return-1},
  ahead(x,dir_){const c=Math.round(x);let have=false;for(let d=0;d<=14;d++){want(c+d*dir_);if(d<7)want(c-d*dir_)}
   if(!blobs[c]){for(let d=1;d<n;d++){if(blobs[c-d]){want(c-d);break}if(blobs[c+d]){want(c+d);break}}}
   for(const[i,m]of live)if(Math.abs(i-c)>22&&live.size>30){m.close&&m.close();live.delete(i)}}};
}
// ---------- computers: the film file, decoded in short groups straight to pictures ----------
function boxes(v,a,b){const o={};while(a+8<=b){let z=v.getUint32(a),h=8;const t=String.fromCharCode(v.getUint8(a+4),v.getUint8(a+5),v.getUint8(a+6),v.getUint8(a+7));if(z===1){z=Number(v.getBigUint64(a+8));h=16}if(!z)z=b-a;o[t]=[a+h,a+z];a+=z}return o}
function table(buf){
 const v=new DataView(buf),top=boxes(v,0,buf.byteLength);let b=top.moov;for(const t of['trak','mdia','minf','stbl'])b=boxes(v,b[0],b[1])[t];
 const t=boxes(v,b[0],b[1]),u=(x,k)=>v.getUint32(x[0]+k);
 const e=t.stsd[0]+8,desc=boxes(v,e+8+78,e+v.getUint32(e)).avcC,avcC=new Uint8Array(buf.slice(desc[0],desc[1]));
 const n=u(t.stsz,8),size=i=>u(t.stsz,12+4*i),key=[];for(let i=0;i<u(t.stss,4);i++)key.push(u(t.stss,8+4*i)-1);
 const big=!!t.co64,ct=t.co64||t.stco,nc=u(ct,4),off=c=>big?Number(v.getBigUint64(ct[0]+8+8*c)):u(ct,8+4*c),ns=u(t.stsc,4),pos_=[];let s=0;
 for(let r=0;r<ns;r++){const f=u(t.stsc,8+12*r)-1,per=u(t.stsc,12+12*r),end=r+1<ns?u(t.stsc,8+12*(r+1))-1:nc;for(let c=f;c<end;c++){let o=off(c);for(let k=0;k<per&&s<n;k++,s++){pos_.push([o,size(s)]);o+=size(s)}}}
 return{n,key,pos:pos_,avcC,codec:'avc1.'+[...avcC.slice(1,4)].map(x=>x.toString(16).padStart(2,'0')).join('')};
}
async function motion(buf){
 const T=table(buf),cfg={codec:T.codec,description:T.avcC,codedWidth:1600,codedHeight:900,optimizeForLatency:true};
 // plain decoding lets the page keep finished frames without copying them; otherwise copy
 let keep=false;try{keep=(await VideoDecoder.isConfigSupported({...cfg,hardwareAcceleration:'prefer-software'})).supported}catch(e){}
 if(keep)cfg.hardwareAcceleration='prefer-software';else if(!(await VideoDecoder.isConfigSupported(cfg)).supported)throw 0;
 reel.width=1600;reel.height=900;const G=T.key.length,first=g=>T.key[g],end=g=>g+1<G?T.key[g+1]:T.n,groupOf=i=>{let g=Math.min(G-1,Math.floor(i/(T.key[1]||T.n)));while(first(g)>i)g--;while(end(g)<=i)g++;return g};
 const groups=new Map(),full=new Set();let todo=[],working=false,jobs=[];
 const dec=new VideoDecoder({output:f=>{const i=f.timestamp,g=groupOf(i);let m=groups.get(g);if(!m)groups.set(g,m=new Map());if(keep){m.set(i,f);if(Math.abs(i-pos*(T.n-1))<3)drawn='';return}const p=createImageBitmap(f).then(b=>{f.close();m.set(i,b);if(Math.abs(i-pos*(T.n-1))<3)drawn=''},()=>f.close());jobs.push(p)},error:()=>{src=null;seekFilm(buf)}});dec.configure(cfg);
 async function pump(){if(working)return;working=true;
  while(todo.length&&dec.state==='configured'){const g=todo.shift();if(full.has(g))continue;
   for(let i=first(g);i<end(g);i++){const[o,z]=T.pos[i];dec.decode(new EncodedVideoChunk({type:i===first(g)?'key':'delta',timestamp:i,data:new Uint8Array(buf,o,z)}))}
   await dec.flush();await Promise.all(jobs);jobs=[];full.add(g);
   if(groups.size>9){let far=-1,fd=0;for(const k of groups.keys()){const d=Math.abs(k-groupOf(Math.round(pos*(T.n-1))));if(d>fd){fd=d;far=k}}if(far>=0&&far!==g){for(const m of groups.get(far).values())m.close();groups.delete(far);full.delete(far)}}}
  working=false}
 const at=i=>{const g=groups.get(groupOf(i));return g&&g.get(i)};
 return{n:T.n,at,near(i){for(let d=0;d<T.n;d++){if(i-d>=0&&at(i-d))return i-d;if(i+d<T.n&&at(i+d))return i+d}return-1},
  ahead(x,dir_){const g=groupOf(cl(Math.round(x),0,T.n-1));todo=[g,g+dir_,g+2*dir_,g-dir_,g+3*dir_].filter(k=>k>=0&&k<G&&!full.has(k));pump()}};
}
// last resort: let the browser's own video player jump to the spot
function seekFilm(buf){film.src=URL.createObjectURL(new Blob([buf],{type:'video/mp4'}));film.load();film.addEventListener('loadeddata',()=>{ready=true;film.classList.add('on')},{once:true})}
async function load(){
 const r=await fetch(B+'film.mp4');if(!r.ok)throw 0;
 const rd=r.body.getReader(),parts=[];let got=0;
 for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;bar.style.transform='scaleX('+cl(got/WIDE)+')'}
 const all=new Uint8Array(got);let o=0;for(const p of parts){all.set(p,o);o+=p.length}bar.style.opacity=0;
 try{if(!self.VideoDecoder||!self.createImageBitmap)throw 0;src=await motion(all.buffer)}catch(e){seekFilm(all.buffer)}
}
const WIDE=17997166,MN=301,WN=151;
function paint(x,dir_){
 const a=Math.floor(x),f=x-a,A=src.at(a),B=f>.02?src.at(a+1):null;src.ahead(x,dir_);
 const tag=A?a+':'+(B?f.toFixed(2):0):'~'+src.near(Math.round(x));if(tag===drawn)return;
 const base=A||src.at(+tag.slice(1));if(!base)return;
 pen.globalAlpha=1;pen.drawImage(base,0,0,reel.width,reel.height);
 if(A&&B){pen.globalAlpha=f;pen.drawImage(B,0,0,reel.width,reel.height)}
 drawn=tag;reel.dataset.f=x.toFixed(2);reel.classList.add('on');
}
function words(t){says.forEach((el,i)=>{const c=copy[i],a=Math.min(ss(c[0],c[1],t),1-ss(c[2],c[3],t));el.style.opacity=a;el.style.visibility=a<.02?'hidden':'visible';el.style.transform=calm?'':`translateY(${(1-a)*16}px)`});const e=ss(0.8939,.948,t);top_.style.opacity=e;shade.style.opacity=1-e*.75}
// a weighted glide toward the scroll position: no jerk when the wheel ticks, no overshoot
const GLIDE=touch?.11:.21;
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const h=track.offsetHeight-innerHeight,goal=h>0?cl((-track.getBoundingClientRect().top)/h):0;
 if(calm)pos=goal;else{const w=2/GLIDE,k=w*dt,e=1/(1+k+.48*k*k+.235*k*k*k),d=pos-goal,q=(vel+w*d)*dt;vel=(vel-w*q)*e;pos=goal+(d+q)*e;if(Math.abs(pos-goal)<1e-5&&Math.abs(vel)<1e-4){pos=goal;vel=0}}
 pos=cl(pos);words(pos);
 if(src)paint(pos*(src.n-1),vel<-1e-4?-1:1);
 else if(ready&&!film.seeking){const want=pos*(film.duration-.02);if(Math.abs(film.currentTime-want)>.01)film.currentTime=want}
 requestAnimationFrame(frame);
}

// keep the film flush with the very top of the page, whatever the theme's own spacing is
function seat(){root.style.marginTop='0px';const y=root.getBoundingClientRect().top+scrollY;root.style.marginTop=(-y)+'px'}
seat();addEventListener('resize',seat);addEventListener('load',seat);
const lite=navigator.connection&&navigator.connection.saveData;
if(!lite){if(touch)src=stills();else load().catch(()=>{src=stills()})}requestAnimationFrame(frame);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();