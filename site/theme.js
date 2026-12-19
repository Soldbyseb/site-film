/* Loads the dark theme on every page of Sebastian's BoldTrail site except the homepage.
   LIVE=false: only a browser that opened a page ending in #look sees it. LIVE=true: everyone. */
(function(){
  var LIVE=false,d=document,on=LIVE;
  try{if(location.hash==='#look')sessionStorage.setItem('look','1');if(location.hash==='#nolook')sessionStorage.removeItem('look');on=on||sessionStorage.getItem('look')==='1'}catch(e){on=on||location.hash==='#look'}
  if(!on)return;
  var h=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/site/theme.js').replace(/theme\.js.*$/,'theme.css');
  if(d.readyState==='loading'&&d.currentScript)d.write('<link rel="stylesheet" href="'+h+'">');
  else{var k=d.createElement('link');k.rel='stylesheet';k.href=h;(d.head||d.documentElement).appendChild(k)}
})();
