/* The bright homepage (Dec 22 2026). Built by hand from Sebastian's approved preview. Loaded by site/theme.js when BRIGHT is on.
   Lives in its own shadow root, so BoldTrail's styles can't reach it. BoldTrail's footer (MLS disclaimers) stays below it. */
(function(){
const A=(document.currentScript?document.currentScript.src:'https://site-film.pages.dev/bright/home.js').replace(/bright\/home\.js.*$/,'v10/');
// Dec 23 2026: the drone part of the film, repaired so the porch (railing, columns, window, lamp, chairs) is the same all the way in
const A1=window.SR_NEXT?A.replace(/v10\/$/,'v12/'):A;
const CSS=`
:host{all:initial;display:block;color-scheme:light;--paper:#fdfdfb;--ink:#14232b;--soft:#4d5c64;--line:#d5dadb;--sea:#1f5a73;--gold:#c2a05a;--gold-lt:#f8dda2;--gold-dk:#86601a;--g:max(5vw,20px,env(safe-area-inset-left,0px));--gr:max(5vw,20px,env(safe-area-inset-right,0px));--e:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;min-width:0;margin:0}
:host{background:var(--paper);color:var(--ink);font:400 17px/1.6 Sans,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3{font:400 clamp(44px,6.4vw,104px)/1 Caslon,Georgia,serif;letter-spacing:-.018em;text-wrap:balance}
a{color:inherit;text-underline-offset:5px;text-decoration-thickness:1px}
a:focus-visible{outline:2px solid var(--sea);outline-offset:4px}
img{display:block;max-width:100%}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;background:var(--ink);color:#fff;font-weight:500;text-decoration:none;border-radius:2px;transition:background-color .2s,transform .2s var(--e)}
.btn:hover{background:var(--sea);transform:translateY(-2px)}
.btn.w{background:#fff;color:var(--ink)}.btn.w:hover{background:var(--gold-lt)}.btn.au{background:var(--gold);color:#14100a}.btn.au:hover{background:#d8ae5c}
.alt{display:inline-flex;align-items:center;min-height:52px;font-weight:500}
.acts{display:flex;flex-wrap:wrap;gap:8px 28px;margin-top:28px}

header{position:fixed;z-index:9;inset:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:calc(env(safe-area-inset-top,0px) + 14px) var(--gr) 14px var(--g);color:var(--ink);transition:background-color .3s}
header.on{color:var(--ink);background:var(--paper);box-shadow:0 1px 0 rgba(194,160,90,.5)}header::before{content:"";position:absolute;z-index:-1;inset:0 0 -60px;background:linear-gradient(rgba(10,22,30,.74),rgba(10,22,30,.5) 45%,rgba(10,22,30,0));opacity:0;transition:opacity .3s;pointer-events:none}header.lit{color:#fff;text-shadow:0 1px 10px rgba(10,22,30,.7)}.say:not(#s4) :is(h1,h2,p,.alt){text-shadow:0 1px 14px rgba(10,22,30,.75)}.say a:focus-visible,header.lit a:focus-visible{outline-color:#fff}header.lit::before{opacity:1}
header .me{font:400 27px/1 Caslon,serif;text-decoration:none;white-space:nowrap}
header .me small{display:block;margin-top:5px;font:500 13px/1.2 Sans,sans-serif;color:var(--gold-dk);transition:color .3s}header.lit .me small{color:var(--gold-lt)}
nav{display:flex;gap:clamp(18px,2.4vw,38px);font-size:15px;font-weight:500}
nav a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;white-space:nowrap}
nav a:hover{text-decoration:underline}

#film{height:760vh;position:relative}
#stage{position:sticky;top:0;height:100vh;height:100lvh;overflow:hidden}
#shot{position:absolute;inset:0;overflow:hidden;will-change:clip-path}
#shot>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#still{object-position:50% 50%}
canvas{opacity:0}canvas.on{opacity:1}
#shade{background:radial-gradient(75% 95% at 0 100%,rgba(10,22,30,.82),rgba(10,22,30,.55) 42%,rgba(10,22,30,0) 76%);transition:opacity .4s}
.say{position:absolute;left:var(--g);bottom:clamp(64px,12vh,128px);width:min(620px,calc(100% - var(--g) - var(--gr)));color:#fff;pointer-events:none;opacity:0;transition:opacity .35s}
.say.on{pointer-events:auto;opacity:1;transition:opacity .6s}
.say>*{transform:translateY(22px);transition:transform .9s var(--e)}
.say.on>*{transform:none}
.say.on p{transition-delay:.06s}.say.on .acts{transition-delay:.12s}
.say h1{font-size:clamp(68px,10vw,168px);line-height:.92;white-space:nowrap}
.say h2{font-size:clamp(46px,6vw,96px)}
.say p{margin-top:20px;max-width:42ch;font-size:19px;line-height:1.5}
#s4{color:var(--ink);bottom:auto;top:50%;translate:0 -50%;width:36vw}
#s4 h2{font-size:clamp(44px,5.4vw,92px)}
#s4 p{color:var(--soft)}
#frame{position:absolute;inset:calc(14% - 12px) calc(5% - 12px) calc(10% - 12px) calc(46% - 12px);border:1px solid var(--gold);clip-path:inset(0 100% 0 0);pointer-events:none}
.fine{position:absolute;left:var(--g);bottom:20px;padding:4px 10px;background:rgba(10,22,30,.62);color:#fff;font-size:13px;transition:opacity .3s}
#bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--gold);transform:scaleX(0);transform-origin:0 0;transition:transform .4s,opacity .6s}

.band{padding:clamp(88px,13vw,200px) var(--gr) 0 var(--g)}
#about{display:grid;grid-template-columns:5fr 6fr;gap:clamp(32px,7vw,120px);align-items:end}
#about figcaption{margin-top:10px;font-size:13px;color:var(--soft)}
#about img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%}
#about h2{font-size:clamp(42px,5.4vw,88px)}
#about p{margin-top:28px;max-width:46ch;font-size:19px;color:var(--soft)}
#ways{display:grid;grid-template-columns:7fr 5fr;gap:clamp(56px,6vw,104px) clamp(24px,5vw,88px)}
#ways article:nth-child(2){margin-top:clamp(0px,16vw,240px)}
#ways .pic{overflow:hidden}
#ways img{width:100%;aspect-ratio:3/2;object-fit:cover;transition:transform 1.1s var(--e)}
#ways article:nth-child(2) img{aspect-ratio:1}
#ways article:hover img{transform:scale(1.025)}
#ways small,.src{display:block;margin-top:10px;font-size:13px;color:var(--soft)}
#ways h2{margin-top:28px;font-size:clamp(40px,4.6vw,72px)}
#ways p{margin-top:16px;max-width:44ch;color:var(--soft)}
#num{display:grid;grid-template-columns:auto 1fr;gap:24px clamp(32px,6vw,96px);align-items:end}
#num b{font:400 clamp(72px,11vw,184px)/.86 Caslon,serif;letter-spacing:-.035em;font-variant-numeric:lining-nums}
#num p{max-width:36ch;font-size:19px;text-wrap:balance}
#num b{display:flex;line-height:1;white-space:nowrap}
#num .w{position:relative;display:block;height:1em;clip-path:inset(0 -.12em);-webkit-mask-image:linear-gradient(transparent,#000 13%,#000 87%,transparent);mask-image:linear-gradient(transparent,#000 13%,#000 87%,transparent);-webkit-mask-clip:no-clip;mask-clip:no-clip}
#num .w>span{visibility:hidden}
#num .w>div{position:absolute;inset:0 -.2em auto;text-align:center;will-change:transform}
#num .w>div>span{display:block;height:1em;letter-spacing:0}
blockquote{font:italic 400 clamp(44px,7.4vw,124px)/1.02 Caslon,serif;letter-spacing:-.015em;text-wrap:balance;max-width:14em}
blockquote i{color:var(--gold)}blockquote i:last-child{margin-left:-.16em}
.who{margin-top:24px;color:var(--soft)}
.q2{margin:clamp(48px,7vw,104px) 0 0 auto;max-width:460px}
.q2 q{font:400 30px/1.2 Caslon,serif;quotes:"“" "”"}
#towns h2{font-size:clamp(40px,4.6vw,72px)}
#towns .two{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,5vw,88px);margin-top:48px}
#towns h3{font:500 17px/1.4 Sans,sans-serif;letter-spacing:0;color:var(--soft);padding-bottom:14px}
#towns li a{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);transition:border-color .3s;padding:14px 0 16px;font:400 clamp(34px,4.6vw,74px)/1.05 Caslon,serif;letter-spacing:-.015em;text-decoration:none;transition:padding .5s var(--e),color .2s}
#towns ul{list-style:none;padding:0;border-top:1px solid var(--gold)}#towns li:first-child a{border-top:0}
#towns li a::after{color:var(--gold);content:"";width:.42em;height:.42em;border:solid;border-width:1.5px 1.5px 0 0;transform:translateX(-14px) rotate(45deg);opacity:0;transition:transform .5s var(--e),opacity .2s}
#towns li a:is(:hover,:focus-visible){color:var(--sea);padding-left:18px}
#towns li a:is(:hover,:focus-visible)::after{opacity:1;transform:translateX(-6px) rotate(45deg)}
#end{position:relative;margin-top:clamp(96px,14vw,220px)}
#end img{width:100%;height:min(82vh,56vw);min-height:460px;object-fit:cover;object-position:50% 70%}
#end>div{position:relative;z-index:2;padding:0 var(--gr) clamp(40px,5vw,72px) var(--g);display:grid;grid-template-columns:1fr auto;align-items:end;gap:20px 48px}
#end h2{font-size:clamp(48px,7.4vw,124px)}
#end .acts{margin:0 0 10px}
#end .fine{z-index:2}
footer{border-top:1px solid var(--gold);padding:40px var(--gr) calc(40px + env(safe-area-inset-bottom,0px)) var(--g);display:flex;flex-wrap:wrap;gap:12px 48px;justify-content:space-between;font-size:14px;color:var(--soft)}
footer p{max-width:64ch}
@media(max-width:820px){
 nav a:not(.k){display:none}
 #film{height:640vh}
 #frame{inset:calc(11% - 8px) calc(5% - 8px) calc(41% - 8px)}
 #shade{background:linear-gradient(0deg,rgba(10,22,30,.74),rgba(10,22,30,.42) 34%,rgba(10,22,30,0) 62%)}
 .say{bottom:clamp(76px,12vh,110px)}.say p{font-size:17px}
 #s4{width:auto;right:var(--gr);top:auto;translate:0;bottom:clamp(40px,8vh,84px)}
 #about,#ways,#num,#end>div{grid-template-columns:minmax(0,1fr)}
 #ways article:nth-child(2){margin-top:0}
 #towns .two{grid-template-columns:1fr;gap:48px}
}
@media(prefers-reduced-motion:reduce){#film{height:100vh}#s2,#s3,#s4,#frame{display:none}*,*::before,*::after{transition:none!important}}

a,button,summary{cursor:var(--hand,pointer)}
nav details{position:relative}nav summary{display:inline-flex;align-items:center;min-height:44px;list-style:none}nav summary::-webkit-details-marker{display:none}
nav summary::after{content:"";width:6px;height:6px;margin:-3px 0 0 8px;border:solid;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
nav .drop{position:absolute;right:-20px;top:46px;min-width:200px;padding:10px 0;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-top:1px solid var(--gold);text-shadow:none;box-shadow:0 14px 32px rgba(20,35,43,.12)}
nav .drop a{display:flex;padding:0 20px}nav .drop a:hover{color:var(--gold-dk)}nav .drop .sm,nav .k .c{display:none}
#blog h2{font-size:clamp(40px,4.6vw,72px)}
#posts{display:grid;grid-template-columns:1fr 1fr;gap:40px clamp(24px,5vw,88px);margin-top:48px}
#posts article{border-top:1px solid var(--gold);padding-top:24px}
#posts h3{font-size:clamp(28px,2.8vw,42px);line-height:1.1}#posts h3 a{text-decoration:none}#posts h3 a:hover{text-decoration:underline;text-decoration-color:var(--gold)}
#posts small{display:block;margin-top:14px;font-size:14px;color:var(--soft)}#posts p{margin-top:12px;max-width:52ch;color:var(--soft)}
#mail{margin-top:clamp(56px,7vw,104px);display:grid;grid-template-columns:1fr 1fr;gap:24px clamp(24px,5vw,88px);align-items:end}
#mail h3{font-size:clamp(28px,2.8vw,42px);line-height:1.1}
#mail form{display:flex;gap:12px;margin:0}#mail form>*:not(input,button){display:none}
#mail input[type=email]{flex:1;min-height:52px;padding:0 16px;font:400 16px Sans,sans-serif;color:var(--ink);background:#fff;border:1px solid #a9b1b3;border-radius:2px}
#mail button{min-height:52px;padding:0 26px;border:0;border-radius:2px;background:var(--ink);color:#fff;font:500 17px Sans,sans-serif}#mail button:hover{background:var(--sea)}
@media(max-width:820px){nav{gap:16px}nav .drop .sm{display:flex}nav .k .c{display:inline}nav .k .l{display:none}nav a.k{text-decoration:underline}nav .drop{right:0}#posts,#mail{grid-template-columns:minmax(0,1fr)}}
`;
const HTML=()=>`<header id="top"><a class="me" href="#top">Sebastian Rivera<small>The Coa Group at eXp Realty</small></a><nav aria-label="Main"><a data-l="search">Search homes</a><a href="#ways">Buy or sell</a><a href="#towns">Towns</a><a class="k" href="tel:+19789948669"><span class="l">(978) 994-8669</span><span class="c">Call me</span></a><details><summary>Menu</summary><div class="drop"><a class="sm" data-l="search">Search homes</a><a class="sm" href="#ways">Buy or sell</a><a class="sm" href="#towns">Towns</a><a href="#about">About me</a><a data-p="blog.php">Blog</a><a data-p="resources.php">Resources</a><a data-p="contact.php">Contact</a><a data-p="login.php">Log in</a></div></details></nav></header>
<main>
<section id="film" aria-label="Welcome"><div id="stage">
 <div id="shot"><picture><source media="(max-aspect-ratio:4/5)" srcset="${A1}film/first-m.jpg"><img id="still" src="${A1}film/first.jpg" alt="Computer-generated aerial view of a shingled house on a rocky point above the ocean" style="width:100%;height:100%;object-fit:cover"></picture><canvas aria-hidden="true"></canvas><div id="shade"></div><div id="bar"></div></div>
 <div id="frame"></div>
 <div class="say on" id="s1"><h1>Come on in</h1><p>I’m Sebastian. I help people buy and sell homes in Massachusetts and southern New Hampshire.</p><div class="acts"><a class="btn au" data-l="search">Search homes</a><a class="alt" data-l="value">What’s mine worth?</a></div></div>
 <div class="say" id="s2"><h2>Buying your first?</h2><p>Think you can’t afford it yet? Ask me. We’ll start with your budget, your timing and what’s possible right now.</p><div class="acts"><a class="btn w" data-l="contact">Ask me about buying</a></div></div>
 <div class="say" id="s3"><h2>Selling yours?</h2><p>Start with an online estimate. Then we’ll talk price, marketing and timing.</p><div class="acts"><a class="btn w" data-l="value">Get my estimate</a></div></div>
 <div class="say" id="s4"><h2>Straight answers, all the way to the keys</h2><p>Steady updates, and a clear next step every time we talk.</p></div>
 <p class="fine">Computer-generated film, not a listing</p>
</div></section>

<section class="band" id="about"><figure><img src="https://dtzulyujzhqiu.cloudfront.net/jennifercoacoarealtygroup12628/profiles/1787764469.png" alt="Sebastian Rivera, smiling, in a white shirt"><figcaption>Licensed in Massachusetts and New Hampshire</figcaption></figure><div><h2>If it’s not a good move for you, I’ll say so</h2><p>I know what it’s like to pack up, move and start over. Nobody handed me a map, so I built my path from the ground up.</p><p>That’s how I work with you. We figure out where you are, where you want to be, and what it really takes to get there. If the answer is “not yet,” I’ll tell you that too, and we’ll make a plan.</p><div class="acts"><a class="btn" href="tel:+19789948669">Call (978) 994-8669</a><a class="alt" href="sms:+19789948669">Text me</a></div></div></section>

<section class="band" id="reviews"><blockquote><i>“</i>Sebastian at the Coa Realty Group is the best.<i>”</i></blockquote><p class="who">Tashana, bought in Lawrence</p><div class="q2"><q>Everyone is so welcoming, professional, and supportive.</q><p class="who">Karina C., Google review of the team</p></div></section>

<section class="band" id="ways">
 <article><div class="pic"><img src="${A}buy.jpg" alt="Sunny dining room with a blue wall and tall windows" loading="lazy"></div><small>Past Coa Group listing</small><h2>Find one you can afford</h2><p>We’ll work out the monthly number first, then go look at homes that fit it.</p><div class="acts"><a class="btn" data-l="search">Search homes</a><a class="alt" data-l="contact">Ask a question</a></div></article>
 <article><div class="pic"><img src="${A}sell.jpg" alt="White two-family home with a columned front porch" loading="lazy"></div><small>Past Coa Group listing</small><h2>Sell without guessing</h2><p>Listing expired, or didn’t sell on your own? We’ll look at price, photos and marketing, then decide what to change.</p><div class="acts"><a class="btn" data-l="contact">Ask why it didn’t sell</a><a class="alt" data-l="value">Get my estimate</a></div><span class="src">Online estimate, not an appraisal</span></article>
</section>

<section class="band" id="num"><b role="img" aria-label="$487,450">$487,450</b><p>The median price of a single-family home sold in Manchester, NH in November 2026. <a data-l="post">Read what it means</a>, or <a data-l="contact">ask me about your town</a></p></section>

<section class="band" id="towns"><h2>Where are you looking?</h2><div class="two"><div><h3>Massachusetts</h3><ul id="ma"></ul></div><div><h3>New Hampshire</h3><ul id="nh"></ul></div></div><div class="acts"><a class="btn" data-l="search">Search every town</a></div></section>

<section class="band" id="blog"><h2>From the blog</h2><div id="posts"></div><div id="mail"><h3>New listings and market updates, by email</h3></div></section>

<section id="end"><div><h2>Tell me what you’re thinking</h2><div class="acts"><a class="btn au" href="tel:+19789948669">Call (978) 994-8669</a><a class="alt" href="sms:+19789948669">Text me</a></div></div><img src="${A}river.jpg" alt="Computer-generated aerial view of a white farmhouse beside a wide river" loading="lazy"><p class="fine">Computer-generated image, not a listing</p></section>
</main>
`;
function start(){
const d=document;if(d.getElementById('sr-home'))return;
// what BoldTrail put on the page that we still need
const posts=[...d.querySelectorAll('#latest-blogs .post')].slice(0,2).map(p=>{const a=p.querySelector('.post-title a'),m=/([A-Z][a-z]+ \d{1,2},? \d{4})/.exec((p.querySelector('.post-meta')||p).textContent),c=p.querySelector('.post-content');return{t:a?a.textContent.trim():'',u:a?a.href:'',d:m?m[1]:'',x:c?c.textContent.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?/gu,'').replace(/\s+/g,' ').replace(/([a-z0-9%][.!?:])([A-Z])/g,'$1 $2').replace(/([a-z])([A-Z][a-z]+ )/g,'$1. $2').trim():''}}).filter(p=>p.t);
const form=d.querySelector('.srb-newsletter form'),old=d.getElementById('srf-old');
d.querySelectorAll('style').forEach(s=>{if(/#srf\b/.test(s.textContent)&&s.textContent.length>5000)s.remove()});
d.querySelectorAll('#srf').length&&d.querySelectorAll('#srf').forEach(e=>{e.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src')});e.remove()});
const host=d.createElement('div');host.id='sr-home';d.body.insertBefore(host,d.body.firstChild);
const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style>'+HTML();
const box=root.getElementById('posts');
posts.forEach(p=>{const a=d.createElement('article'),h=d.createElement('h3'),l=d.createElement('a'),s=d.createElement('small'),x=d.createElement('p');l.textContent=p.t;l.href=p.u;s.textContent=p.d;const m=p.x.slice(0,230).match(/^[\s\S]*[a-z%0-9][.!?](?=\s|$)/);x.textContent=m&&m[0].length>50?m[0]:p.x.slice(0,150).replace(/\s\S*$/,'')+'…';h.append(l);a.append(h);if(p.d)a.append(s);a.append(x);box.append(a)});
if(!posts.length)box.remove();
if(form){form.querySelectorAll('input,button').forEach(e=>e.removeAttribute('style'));const e=form.querySelector('input[type=email]');if(e)e.setAttribute('aria-label','Your email');root.getElementById('mail').append(form)}else root.getElementById('mail').remove();
if(!posts.length&&!form)root.getElementById('blog').remove();

const S=location.origin+'/',$=q=>root.querySelector(q),$$=q=>[...root.querySelectorAll(q)];
const L={search:S+'index.php?advanced=1&types%5B%5D=1&types%5B%5D=2&types%5B%5D=3&beds=0&baths=0&min=150000&max=750000&sortby=listings.listingdate+DESC&rtype=map'+(window.SR_NEXT?'&polygons%5B%5D=-71.60%2C43.00%2C-71.50%2C43.06%2C-71.36%2C43.04%2C-71.25%2C42.92%2C-71.00%2C42.87%2C-70.98%2C42.76%2C-71.05%2C42.62%2C-71.20%2C42.56%2C-71.43%2C42.55%2C-71.50%2C42.70%2C-71.58%2C42.85%2C-71.60%2C43.00':''),value:S+'seller/valuation/',contact:S+'contact.php',post:S+'blog/Manchester%2C+NH+Market+Update%3A+What+November%27s+Numbers+Mean+for+You'};
$$('[data-l]').forEach(a=>a.href=L[a.dataset.l]);if(window.SR_NEXT)$('#towns .acts .btn').textContent='Open the full search';$$('[data-p]').forEach(a=>a.href=S+a.dataset.p);
const T=[['ma','Haverhill','g30_drt7qkec'],['ma','Methuen','g30_drt7h53z','Methuen+Town'],['ma','Lawrence','g30_drt6utkg'],['ma','Boston','g30_drt2zfr7'],['nh','Manchester','g30_drthw1pd'],['nh','Nashua','g30_drt5jnjz'],['nh','Concord','g30_drtjgtgv'],['nh','Exeter','plc-3301525300']];
for(const[s,n,k,d]of T){const li=document.createElement('li'),a=document.createElement('a');a.textContent=n;a.href=S+'index?advanced=1&rtype=map&display='+(d||n)+'&pak=city:'+k+'&beds=0&baths=0&min=0&max=100000000';li.append(a);$('#'+s).append(li)}

// the film: scroll position picks the frame; frames arrive coarse to fine
const BASE=A+'film/',film=$('#film'),shot=$('#shot'),cv=$('canvas'),pen=cv.getContext('2d',{alpha:false}),bar=$('#bar'),head=$('header'),shade=$('#shade'),fine=$('#stage .fine'),frame_=$('#frame');
const says=[1,2,3,4].map(i=>$('#s'+i)),CUE=[[-1,.09],[.25,.37],[.49,.6],[.86,9]],PLAY=.79,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tall=innerWidth/innerHeight<.8,kind=tall?'m':'d',cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
let N=1,blobs=[],live=new Map,busy=new Set,drawn=-1,pos=0,vel=0,last=0,vis=true;
cv.width=tall?620:1600;cv.height=tall?1080:900;
const goal=()=>calm?0:cl(-film.getBoundingClientRect().top/(film.offsetHeight-innerHeight));
// some phones refuse the quick way of opening a picture: use a plain image instead
const plain=b=>new Promise((ok,no)=>{const m=new Image(),u=URL.createObjectURL(b);m.onload=()=>{m.close=()=>URL.revokeObjectURL(u);ok(m)};m.onerror=no;m.src=u});
const decode=b=>self.createImageBitmap?createImageBitmap(b).catch(()=>plain(b)):plain(b);
function want(i){if(i<0||i>=N||!blobs[i]||live.has(i)||busy.has(i)||busy.size>9)return;busy.add(i);decode(blobs[i]).then(m=>{live.set(i,m)}).catch(()=>{}).finally(()=>busy.delete(i))}
function near(i,has){for(let d=0;d<N;d++){if(has(i-d))return i-d;if(has(i+d))return i+d}return -1}
function draw(x,dir){
 const c=Math.round(x),b=near(c,i=>!!blobs[i]);if(b<0)return;want(b);
 for(let d=1;d<=12;d++){want(c+d*dir);if(d<5)want(c-d*dir)}
 // between two neighbouring frames, mix them, so slow scrolling has no visible steps
 const lo=Math.floor(x),f=x-lo,A=live.get(lo),B=live.get(lo+1);let tag,base,over=0;
 if(A&&(f<.04||B)){tag=lo+':'+(f<.04?0:f.toFixed(2));base=A;over=f<.04?0:f}
 else{const k=near(c,i=>live.has(i));if(k<0)return;tag=k+':0';base=live.get(k)}
 if(tag!==drawn){pen.globalAlpha=1;pen.drawImage(base,0,0,cv.width,cv.height);if(over){pen.globalAlpha=over;pen.drawImage(B,0,0,cv.width,cv.height)}drawn=tag;cv.classList.add('on');cv.dataset.f=tag}
 if(live.size>26)for(const[i,m]of live)if(Math.abs(i-c)>13){m.close();live.delete(i)}
}
// every frame of the film is used once; this table keeps the camera speed even
const PACE=[0.0,0.0099,0.0206,0.0314,0.0424,0.054,0.0661,0.0784,0.0908,0.1032,0.116,0.1291,0.1416,0.1543,0.1687,0.1847,0.202,0.2203,0.2383,0.2565,0.2754,0.2942,0.3123,0.3287,0.3425,0.3545,0.3669,0.3798,0.3934,0.4077,0.4226,0.4377,0.4524,0.4666,0.4807,0.4949,0.5096,0.5248,0.5408,0.5569,0.5722,0.5862,0.5989,0.6102,0.6202,0.6287,0.6363,0.6433,0.6507,0.661,0.6744,0.6902,0.7078,0.7262,0.7457,0.7666,0.7883,0.8095,0.8307,0.8533,0.8771,0.9021,0.9292,0.9562,0.9785,0.9931,1.0],FULL=527;
const toFrame=q=>{let i=1;while(i<PACE.length-1&&PACE[i]<q)i++;const a=PACE[i-1],b=PACE[i];return cl(Math.min(FULL-1,(i-1)*8+(q-a)/(b-a)*(Math.min(FULL-1,i*8)-(i-1)*8))/(FULL-1))*(N-1)};
const toPos=f=>{const x=f/(N-1)*(FULL-1),i=Math.min(PACE.length-2,Math.floor(x/8)),e=Math.min(FULL-1,(i+1)*8);return PACE[i]+(PACE[i+1]-PACE[i])*(x-i*8)/(e-i*8)};
let dir=1;
function frame(t){
 requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!vis)return;
 let g=goal();if(N>1&&g<PLAY)g=toPos(Math.round(toFrame(g/PLAY)))*PLAY; // always come to rest on a sharp frame
 if(calm)pos=g;else{const w=tall?17:10,k=w*dt,q=1/(1+k+.48*k*k+.235*k*k*k),d=pos-g,h=(vel+w*d)*dt;vel=(vel-w*h)*q;pos=g+(d+h)*q;if(Math.abs(pos-g)<3e-5&&Math.abs(vel)<1e-3){pos=g;vel=0}}
 if(Math.abs(vel)>1e-4)dir=vel>0?1:-1;
 if(N>1)draw(toFrame(cl(pos/PLAY)),dir);
 says.forEach((s,i)=>s.classList.toggle('on',pos>(i===3&&tall?.9:CUE[i][0])&&pos<CUE[i][1]));
 // the last move: the film settles into the page as a picture
 const z=ease(cl((pos-.8)/.12)),w=innerWidth<=820;
 shot.style.clipPath=z?(w?`inset(${z*28}% ${z*5}% ${z*24}% ${z*5}%)`:`inset(${z*14}% ${z*5}% ${z*10}% ${z*46}%)`):'none';
shot.style.transform=z&&w?`translateY(${-z*17}%)`:'none';head.classList.toggle('lit',pos<.72&&vis);
 const k=ease(cl((pos-.92)/.05));frame_.style.clipPath=`inset(0 ${(1-k)*100}% 0 0)`;
 shade.style.opacity=says[0].classList.contains('on')||says[1].classList.contains('on')||says[2].classList.contains('on')?1:0;
 fine.style.opacity=z>.02?0:1;head.classList.toggle('on',scrollY>film.offsetHeight-innerHeight*.98);
}
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(!vis){head.classList.add('on');head.classList.remove('lit');live.forEach(m=>m.close());live.clear();drawn=-1}}).observe(film);
says.forEach((s,i)=>s.addEventListener('focusin',()=>{if(!s.classList.contains('on'))scrollTo(0,film.offsetTop+(film.offsetHeight-innerHeight)*[0,.31,.55,1][i])}));
addEventListener('resize',()=>{if((innerWidth/innerHeight<.8)!==tall)location.reload()});
if(!calm)(async()=>{try{
 N=tall?263:527;blobs=new Array(N);
 const ix=(await(await fetch(A1+'film/index.json')).json())[kind];
 for(let p=0;p<5;p++){let buf;for(let t=0;;t++){try{const q=await fetch((p<2?A1+'film/':BASE)+kind+p+'.bin');if(!q.ok)throw 0;buf=await q.arrayBuffer();break}catch(e){if(t>3)throw e;await new Promise(z=>setTimeout(z,800*(t+1)))}}let o=0;for(const[i,n]of ix[p]){blobs[i]=new Blob([buf.slice(o,o+n)],{type:'image/webp'});o+=n}bar.style.transform='scaleX('+(p+1)/5+')'}
 bar.style.opacity=0}catch(e){bar.style.opacity=0}})();
pos=goal();requestAnimationFrame(frame);

// the price rolls like the wheels of a combination lock, each time it scrolls into view
{const b=$('#num b'),txt=b.textContent;
 if(!calm&&b.animate&&window.IntersectionObserver){b.textContent='';const wheels=[];
  [...txt].forEach(c=>{const s=document.createElement('span');if(/\d/.test(c)){s.className='w';const hold=document.createElement('span');hold.textContent=c;const strip=document.createElement('div'),turns=1+Math.floor(wheels.length/2),end=turns*10+ +c;for(let i=0;i<=end;i++){const d=document.createElement('span');d.textContent=i%10;strip.append(d)}strip.style.transform='translateY(-'+end+'em)';s.append(hold,strip);wheels.push([strip,end])}else s.textContent=c;b.append(s)});
  let inView=false;new IntersectionObserver(es=>{const e=es[es.length-1];if(e.intersectionRatio>=.6&&!inView){inView=true;wheels.forEach(([el,end],i)=>el.animate([{transform:'translateY(0)',easing:'cubic-bezier(.16,.84,.3,1)'},{transform:'translateY(-'+(end+.09)+'em)',offset:.9,easing:'ease-out'},{transform:'translateY(-'+end+'em)'}],{duration:1300+i*260,fill:'backwards'}))}else if(!e.isIntersecting)inView=false},{threshold:[0,.6]}).observe(b)}
}
// in-page links
root.addEventListener('click',e=>{const a=e.target.closest('a');const d=$('nav details');if(d.open&&!e.target.closest('details'))d.open=false;if(!a)return;const h=a.getAttribute('href')||'';if(h[0]==='#'){e.preventDefault();d.open=false;const t=$(h);if(h==='#top')scrollTo({top:0,behavior:calm?'auto':'smooth'});else if(t)scrollTo({top:t.getBoundingClientRect().top+scrollY-(h==='#towns'||h==='#about'||h==='#ways'?-40:0),behavior:'auto'})}});

d.querySelectorAll('#footer h2').forEach(h=>{if(h.textContent.trim()==='THE COA GROUP')h.textContent='The Coa Group'});
d.documentElement.classList.add('sr-ready');
}
const go=()=>{try{start()}catch(e){console.error('bright home',e);document.documentElement.classList.remove('sr-bright-home')}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
