/* Dec 20 2026: one-swipe-per-section turned OFF (Sebastian asked to go back to the old site). Blocks those scroll handlers on the homepage so it scrolls like before. Delete this block to undo. */
(function(){var hp=/^\/(index\.php)?$/.test(location.pathname);if(!hp)return;
var stop=function(e){e.stopImmediatePropagation()};
['wheel','touchmove','touchend'].forEach(function(t){addEventListener(t,stop,{passive:true})});
addEventListener('keydown',function(e){if(['ArrowDown','ArrowUp','PageDown','PageUp',' '].indexOf(e.key)>-1)e.stopImmediatePropagation()});
})();
/* Loads the dark theme on every page of Sebastian's BoldTrail site except the homepage.
   LIVE=false: only a browser that opened a page ending in #look sees it. LIVE=true: everyone. */
(function(){
  var LIVE=true,d=document,on=LIVE;
  try{if(location.hash==='#look')sessionStorage.setItem('look','1');if(location.hash==='#nolook')sessionStorage.removeItem('look');on=on||sessionStorage.getItem('look')==='1'}catch(e){on=on||location.hash==='#look'}
  if(!on)return;
  var h=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'theme.css');
  if(d.readyState==='loading'&&d.currentScript)d.write('<link rel="stylesheet" href="'+h+'">');
  else{var k=d.createElement('link');k.rel='stylesheet';k.href=h;(d.head||d.documentElement).appendChild(k)}
})();
