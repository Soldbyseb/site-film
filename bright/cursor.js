/* Gold cursor for every page (Dec 22 2026): a dot that is the pointer, and a thin ring that glides after it and opens over anything clickable.
   Mouse and trackpad only. Text boxes, maps and the chat keep the normal pointer. Remove the cursor.js line in site/theme.js to undo. */
(function(){
  var d=document,mm=function(q){return window.matchMedia&&matchMedia(q).matches};
  if(!mm('(hover:hover) and (pointer:fine)')||mm('(prefers-contrast:more)')||mm('(forced-colors:active)'))return;
  function start(){
    if(d.getElementById('lux-dot'))return;
    var calm=mm('(prefers-reduced-motion: reduce)'),H='html.lux:not(#a):not(#b):not(#c)',PLAIN='input:not([type=submit],[type=button],[type=checkbox],[type=radio],[type=image]),textarea,[contenteditable=true],iframe,.leaflet-container,.gm-style,[class*=vue-map]';
    var st=d.createElement('style');
    st.textContent=H+','+H+' *{cursor:none!important}'+
      H+' :is(input:not([type=submit],[type=button],[type=checkbox],[type=radio]),textarea){cursor:text!important}'+
      H+' :is(.leaflet-container,.gm-style){cursor:grab!important}'+H+' :is(.leaflet-container,.gm-style) *{cursor:inherit!important}'+H+' :is(.leaflet-interactive,.leaflet-container a){cursor:pointer!important}'+
      '#lux-dot,#lux-ring{position:fixed;left:0;top:0;z-index:2147483646;pointer-events:none;border-radius:50%;opacity:0;transition:opacity .2s;will-change:transform;box-sizing:border-box}'+
      '#lux-dot{width:11px;height:11px;margin:-5.5px 0 0 -5.5px}#lux-ring{width:38px;height:38px;margin:-19px 0 0 -19px}'+
      '#lux-dot i,#lux-ring i{display:block;width:100%;height:100%;border-radius:50%;box-sizing:border-box}'+
      '#lux-dot i{background:linear-gradient(140deg,#ecd08f,#b8893a 62%,#94691f);box-shadow:0 0 0 1.5px #fff,0 1px 5px rgba(20,35,43,.5);transition:transform .25s cubic-bezier(.22,1,.36,1)}'+
      '#lux-ring i{border:1.5px solid #bd9242;box-shadow:0 0 0 .5px rgba(255,255,255,.75),inset 0 0 0 .5px rgba(255,255,255,.55);transition:transform .4s cubic-bezier(.22,1,.36,1),background-color .3s}'+
      '.lux-over #lux-ring i{transform:scale(1.55);background-color:rgba(212,174,96,.2)}.lux-over #lux-dot i{transform:scale(.6)}'+
      '.lux-down #lux-ring i{transform:scale(.8)}.lux-over.lux-down #lux-ring i{transform:scale(1.3)}'+
      '.lux-show #lux-dot,.lux-show #lux-ring{opacity:1}@media print{#lux-dot,#lux-ring{display:none}}';
    d.head.appendChild(st);
    var mk=function(id){var e=d.createElement('div');e.id=id;e.setAttribute('aria-hidden','true');e.appendChild(d.createElement('i'));d.documentElement.appendChild(e);return e},ring=mk('lux-ring'),dot=mk('lux-dot'),R=d.documentElement;
    /* the homepage lives in its own box: tell it too */
    function inside(){var h=d.getElementById('sr-home');if(!h||!h.shadowRoot||h.shadowRoot.getElementById('lux-in'))return;var s=d.createElement('style');s.id='lux-in';s.textContent=':host-context(html.lux) *,.lux-in *{cursor:none!important}.lux-in input[type=email]{cursor:text!important}';h.shadowRoot.appendChild(s);[].forEach.call(h.shadowRoot.children,function(c){if(c.tagName!=='STYLE'&&c.tagName!=='LINK')c.classList.add('lux-in')})}
    var x=0,y=0,rx=0,ry=0,going=false,last=0,seen=false;
    function step(t){var dt=Math.min(.05,(t-last)/1000||.016);last=t;var k=calm?1:1-Math.exp(-dt*15);rx+=(x-rx)*k;ry+=(y-ry)*k;
      if(Math.abs(x-rx)+Math.abs(y-ry)<.1){rx=x;ry=y;going=false}else requestAnimationFrame(step);
      ring.style.transform='translate3d('+rx.toFixed(2)+'px,'+ry.toFixed(2)+'px,0)'}
    function look(e){var t=(e.composedPath&&e.composedPath()[0])||e.target;if(!t||!t.closest)return;
      R.classList.toggle('lux-show',!t.closest(PLAIN));
      R.classList.toggle('lux-over',!!t.closest('a[href],button,summary,select,label,[role=button],[onclick],input[type=submit],input[type=button],input[type=checkbox],input[type=radio],.dropdown-toggle,.owl-prev,.owl-next'))}
    addEventListener('pointermove',function(e){if(e.pointerType&&e.pointerType!=='mouse')return;x=e.clientX;y=e.clientY;
      if(!seen){seen=true;rx=x;ry=y;R.classList.add('lux');inside()}
      dot.style.transform='translate3d('+x+'px,'+y+'px,0)';look(e);if(!going){going=true;last=performance.now();requestAnimationFrame(step)}},{passive:true});
    addEventListener('pointerdown',function(){R.classList.add('lux-down')},{passive:true});
    addEventListener('pointerup',function(){R.classList.remove('lux-down')},{passive:true});
    addEventListener('dragend',function(){R.classList.remove('lux-down')});
    d.addEventListener('mouseout',function(e){if(!e.relatedTarget||e.relatedTarget.tagName==='IFRAME')R.classList.remove('lux-show')});
    addEventListener('blur',function(){R.classList.remove('lux-show','lux-down')});
  }
  if(d.readyState==='complete')start();else addEventListener('load',start);
})();
