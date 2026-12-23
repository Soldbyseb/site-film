/* BRIGHT: the new bright site (Dec 22 2026), homepage and every other page. true = live for everyone. false = the dark site is back,
   and only a browser that opens a page ending in #bright sees the new one (undo: #nobright). Files: bright/ and v10/. */
var BRIGHT=true;
var SR_BRIGHT=(function(){
  var d=document,on=BRIGHT;
  try{if(location.hash==='#bright')sessionStorage.setItem('bright','1');if(location.hash==='#nobright')sessionStorage.removeItem('bright');on=on||sessionStorage.getItem('bright')==='1'}catch(e){on=on||location.hash==='#bright'}
  if(!on)return false;
  var base=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/site\/theme\.js.*$/,'')+'bright/',home=/^\/(index\.php)?$/.test(location.pathname)&&location.search.length<2;
  /* Links from Facebook, texts and ads carry a tracking tag (?fbclid=...), and BoldTrail answers those with its search page.
     If a tag is all there is, send the visitor to the real homepage. */
  if(!home&&/^\/(index\.php)?$/.test(location.pathname)&&location.search){
    var only=location.search.slice(1).split('&').every(function(q){return !q||/^(fbclid|gclid|gbraid|wbraid|msclkid|ttclid|igsh|igshid|mc_cid|mc_eid|utm_[a-z]+|ref|source|v|_ga|_gl|si)(=|$)/i.test(q)});
    if(only){d.documentElement.style.visibility='hidden';location.replace(location.origin+'/'+location.hash);return true}
  }
  function css(h){if(d.readyState==='loading'&&d.currentScript)d.write('<link rel="stylesheet" href="'+h+'">');else{var k=d.createElement('link');k.rel='stylesheet';k.href=h;(d.head||d.documentElement).appendChild(k)}}
  /* NEXT (Dec 23 2026): repaired porch film, plain fast cursor, tidy listing buttons, search opens on the local area.
     true = live for everyone since Dec 23 2026. false = back to how it was, preview with #next. */
  var NEXT=true;
  try{if(location.hash==='#next')sessionStorage.setItem('next','1');if(location.hash==='#nonext')sessionStorage.removeItem('next');NEXT=NEXT||sessionStorage.getItem('next')==='1'}catch(e){NEXT=NEXT||location.hash==='#next'}
  window.SR_NEXT=NEXT;
  if(NEXT){var ch=d.createElement('script');ch.async=true;ch.src=base+'chat.js?v=4';(d.head||d.documentElement).appendChild(ch)}
  if(!NEXT){var cu=d.createElement('script');cu.async=true;cu.src=base+'cursor.js?v=1';(d.head||d.documentElement).appendChild(cu)}
  if(!home){css(base+'theme.css?v=2');if(NEXT)css(base+'next.css?v=3');d.addEventListener('DOMContentLoaded',function(){[].forEach.call(d.querySelectorAll('#footer h2'),function(h){if(h.textContent.trim()==='THE COA GROUP')h.textContent='The Coa Group'})});return true}
  d.documentElement.className+=' sr-bright-home';
  /* the old film's footer script looks for #srf by id: never let it find it */
  var real=d.getElementById;d.getElementById=function(id){return id==='srf'?null:real.apply(d,arguments)};
  css(base+'home.css?v=2');if(NEXT)css(base+'next.css?v=3');
  var k=d.createElement('script');k.async=false;k.src=base+'home.js?v=8';(d.head||d.documentElement).appendChild(k);
  return true;
})();
/* FILM5: new house film (site/film.js), homepage only. true = live for everyone since Dec 21 2026; set false to go back to the old film. */
var FILM5=true;
var SRF_FILM5=(function(){if(SR_BRIGHT)return;
  var d=document;if(!/^\/(index\.php)?$/.test(location.pathname))return false;
  var on=FILM5;
  try{if(location.hash==='#film5')sessionStorage.setItem('film5','1');if(location.hash==='#nofilm5')sessionStorage.removeItem('film5');on=on||sessionStorage.getItem('film5')==='1'}catch(e){on=on||location.hash==='#film5'}
  if(location.hash==='#nofilm5')on=FILM5;
  if(!on)return false;
  /* retire the old footer script for good: whenever it runs, it finds no #srf (film.js uses querySelector) */
  var real=d.getElementById;
  d.getElementById=function(id){return id==='srf'?null:real.apply(d,arguments)};
  var base=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'');
  var c=d.createElement('link');c.rel='stylesheet';c.setAttribute('data-film','');c.href=base+'film.css?v=11';(d.head||d.documentElement).appendChild(c);
  var k=d.createElement('script');k.async=false;
  /* PACE: a little more scroll room between film sections, nothing else. false = preview only, open the homepage ending in #slow (undo: #noslow). true = everyone. */
  var PACE=true;
  try{if(location.hash==='#slow'){sessionStorage.setItem('slow','1');sessionStorage.setItem('lower','1')}if(location.hash==='#noslow')sessionStorage.removeItem('slow');PACE=PACE||sessionStorage.getItem('slow')==='1'}catch(e){PACE=PACE||location.hash==='#slow'}
  window.SRF_PACE=PACE;
  k.src=base+'film.js?v=13';
  (d.head||d.documentElement).appendChild(k);
  return true;
})();
/* Dec 20 2026: one-swipe-per-section turned OFF (Sebastian asked to go back to the old site). Blocks those scroll handlers on the homepage so it scrolls like before. Delete this block to undo. */
(function(){if(SR_BRIGHT)return;var hp=/^\/(index\.php)?$/.test(location.pathname);if(!hp||SRF_FILM5)return;
var stop=function(e){e.stopImmediatePropagation()};
['wheel','touchmove','touchend'].forEach(function(t){addEventListener(t,stop,{passive:true})});
addEventListener('keydown',function(e){if(['ArrowDown','ArrowUp','PageDown','PageUp',' '].indexOf(e.key)>-1)e.stopImmediatePropagation()});
})();
/* Loads the dark theme on every page of Sebastian's BoldTrail site except the homepage.
   LIVE=false: only a browser that opened a page ending in #look sees it. LIVE=true: everyone. */
(function(){if(SR_BRIGHT)return;
  var LIVE=true,d=document,on=LIVE;
  try{if(location.hash==='#look')sessionStorage.setItem('look','1');if(location.hash==='#nolook')sessionStorage.removeItem('look');on=on||sessionStorage.getItem('look')==='1'}catch(e){on=on||location.hash==='#look'}
  if(!on)return;
  var h=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'theme.css');
  if(d.readyState==='loading'&&d.currentScript)d.write('<link rel="stylesheet" href="'+h+'">');
  else{var k=d.createElement('link');k.rel='stylesheet';k.href=h;(d.head||d.documentElement).appendChild(k)}
})();
/* Dec 20 2026 homepage polish (unslop pass): loads site/home.css and cleans up template text on the homepage only. Delete this block to undo. */
(function(){if(SR_BRIGHT)return;var d=document;if(!/^\/(index\.php)?$/.test(location.pathname))return;
  var h=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'home.css');
  var k=d.createElement('link');k.rel='stylesheet';k.href=h;(d.head||d.documentElement).appendChild(k);
  function txt(sel,from,to){[].forEach.call(d.querySelectorAll(sel),function(e){if(e.textContent.replace(/\s+/g,' ').trim()===from)e.textContent=to})}
  function fix(){
    txt('#classicBtn .ai-toggle-text','CLASSIC','Classic');
    txt('#aiBtn .ai-toggle-text','SEARCH WITH AI','Search with AI');
    txt('#latest-blogs h1','Latest Blog Posts','Latest blog posts');
    [].forEach.call(d.querySelectorAll('#latest-blogs .post-read-more a'),function(a){var n=a.firstChild;if(n&&n.nodeType===3&&/Read More/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace('Read More','Read more')});
    [].forEach.call(d.querySelectorAll('#latest-blogs .post-content'),function(p){var w=d.createTreeWalker(p,4),n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?\s*/gu,'').replace(/([a-z0-9%][.!?:])([A-Z])/g,'$1 $2').replace(/([a-z])([A-Z][a-z]+ )/g,'$1. $2')});
    txt('.page-wrapper h1','Areas We Cover','Areas we cover');
    txt('.listings .page-header h2','Just Reduced','Just reduced');
    txt('.listings .page-header h2','Open Houses','Open houses');
    txt('.kv-featured-areas-widget h2','Featured Areas','Featured areas');
    txt('#footer h2','THE COA GROUP','The Coa Group');
    txt('a','Show More...','Show more');
    [].forEach.call(d.querySelectorAll('.page-wrapper > .listings .page-header'),function(h){if(h.querySelector('.srb-mls'))return;var p=d.createElement('p');p.className='srb-mls';p.textContent='MLS listings from various brokerages';h.appendChild(p)});
    var nt=d.querySelector('.srb-note');if(nt&&/House pictured is a digital rendering/.test(nt.textContent))nt.textContent=nt.textContent.replace('House pictured is a digital rendering.','Film is a digital rendering. Buy, sell and signup photos are past Coa Group listings.');
    [].forEach.call(d.querySelectorAll('img[src*="v2/buy.jpg"],img[src*="v2/sell.jpg"]'),function(i){i.alt=/buy/.test(i.src)?'Dining room in a past Coa Group listing':'Two-family home, a past Coa Group listing'});
    var p=d.querySelector('.srb-newsletter p');if(p&&/delivered right to your inbox/.test(p.textContent))p.textContent='Market updates and new listings for Massachusetts and southern New Hampshire, by email.';
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',fix);else fix();
})();

/* Lower half of the homepage (site/lower.js + lower.css). LOWER=false: preview only, open the homepage ending in #lower (undo: #nolower). true = everyone. */
(function(){if(SR_BRIGHT)return;
  var LOWER=true,d=document;if(!/^\/(index\.php)?$/.test(location.pathname))return;
  var on=LOWER;
  try{if(location.hash==='#lower')sessionStorage.setItem('lower','1');if(location.hash==='#nolower')sessionStorage.removeItem('lower');on=on||sessionStorage.getItem('lower')==='1'}catch(e){on=on||location.hash==='#lower'}
  if(!on)return;
  var base=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'');
  var c=d.createElement('link');c.rel='stylesheet';c.href=base+'lower.css?v=15';(d.head||d.documentElement).appendChild(c);
  var k=d.createElement('script');k.async=false;k.src=base+'lower.js?v=13';(d.head||d.documentElement).appendChild(k);
})();
