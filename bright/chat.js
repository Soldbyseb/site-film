/* Dec 23 2026: dresses the tawk.to chat box to match the site. Looks only: tawk.to still runs the chat, and its credit stays visible.
   Remove the chat.js line in site/theme.js to undo. */
(function(){
  var d=document,A=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/bright/chat.js').replace(/bright\/chat\.js.*$/,'v10/'),
    FACE='https://dtzulyujzhqiu.cloudfront.net/jennifercoacoarealtygroup12628/profiles/1787764469.png';
  var CSS="@font-face{font-family:SrSans;src:url("+A+"fonts/instrument-sans-latin-wght-normal.woff2) format('woff2');font-weight:400 700}@font-face{font-family:SrCaslon;src:url("+A+"fonts/libre-caslon-condensed-latin-400-normal.woff2) format('woff2')}"+
   "html body,html body *:not(svg):not(svg *):not(i){font-family:SrSans,system-ui,sans-serif!important;letter-spacing:0!important}"+
   "html body .tawk-max-container{border-radius:3px!important;background:#fff!important;border:1px solid #d5dadb!important;box-sizing:border-box!important}"+
   "html body .tawk-toolbar,html body .tawk-overlay-header{background:#14232b!important;color:#fff!important;border-radius:0!important;border-bottom:2px solid #c2a05a!important;min-height:64px!important}"+
   "html body .tawk-toolbar p.tawk-toolbar-agent-name{font:400 25px/1.45 SrCaslon,Georgia,serif!important;color:#fff!important}@media(max-width:335px){html body .tawk-toolbar p.tawk-toolbar-agent-name{font-size:21px!important}}"+
   "html body .tawk-toolbar button,html body .tawk-toolbar button svg{color:#fff!important;fill:#fff!important}"+
   "html body .tawk-chat-panel,html body .tawk-main-panel,html body .tawk-body,html body .tawk-max-content,html body .tawk-chat-panel-inner,html body .tawk-router-view{background:#fff!important}"+
   "html body .tawk-chat-bubble{border-radius:2px!important;font-size:15px!important;line-height:1.5!important;padding:12px 14px!important;box-shadow:none!important}"+
   "html body .tawk-agent-chat-bubble,html body .tawk-agent-chat-bubble *{background:#f3eee2!important;color:#14232b!important}"+
   "html body .tawk-visitor-chat-bubble,html body .tawk-visitor-chat-bubble *{background:#14232b!important;color:#fff!important}"+
   "html body .tawk-chat-name-margin{color:#4d5c64!important;font-size:13px!important}"+
   "html body .tawk-message-profile .tawk-avatar-image,html body .tawk-message-profile img{border-radius:50%!important;background:#f3eee2!important}html body .tawk-message-profile img{object-fit:cover!important;object-position:50% 15%!important}"+
   "html body .tawk-suggested-messages button{background:#fff!important;color:#14232b!important;border:1px solid #cfd5d6!important;border-radius:2px!important;box-shadow:none!important;font-size:15px!important;font-weight:500!important;line-height:1.4!important;padding:10px 14px!important;transition:background-color .15s,border-color .15s!important}"+
   "html body .tawk-suggested-messages button *{color:inherit!important}html body .tawk-suggested-messages button:hover,html body .tawk-suggested-messages button:focus-visible{background:#f8f3e8!important;border-color:#c2a05a!important}"+
   "html body .tawk-footer{background:#fff!important;border-top:1px solid #d5dadb!important;box-shadow:none!important;border-radius:0!important}"+
   "html body textarea.tawk-chatinput-editor{font-size:16px!important;color:#14232b!important;background:transparent!important}html body textarea.tawk-chatinput-editor::placeholder{color:#5b686e!important}"+
   "html body .tawk-chatinput-button svg{fill:#4d5c64!important}html body .tawk-chatinput-button:hover svg{fill:#86601a!important}"+
   "html body .tawk-min-container .tawk-button{background:#14232b!important;border:1px solid #c2a05a!important;border-radius:50%!important;box-shadow:none!important;scale:.94;transition:scale .35s cubic-bezier(.22,1,.36,1),background-color .25s!important}html body .tawk-min-container .tawk-button:active{scale:.88!important}html body .tawk-min-container .tawk-button svg{fill:#fff!important}html body .tawk-min-container .tawk-button:hover{background:#1f5a73!important;scale:1}"+
   "@media(prefers-reduced-motion:no-preference){@keyframes sr-up{from{opacity:0;translate:0 14px}}@keyframes sr-turn{from{opacity:0;rotate:-60deg;scale:.6}}@keyframes sr-line{from{clip-path:inset(0 100% 0 0)}}"+
   "html body .tawk-min-container .tawk-button svg{animation:sr-turn .4s cubic-bezier(.22,1,.36,1) both}"+
   "html body .tawk-message-block{animation:sr-up .5s cubic-bezier(.22,1,.36,1) both}html body .tawk-suggested-messages-option{animation:sr-up .5s cubic-bezier(.22,1,.36,1) both}"+
   "html.sr-open body .tawk-toolbar-agent-name{animation:sr-up .55s .1s cubic-bezier(.22,1,.36,1) both}html.sr-open body .tawk-message-block{animation-delay:.18s}html.sr-open body .tawk-suggested-messages-option{animation-delay:.32s}html.sr-open body .tawk-suggested-messages-option:nth-child(2){animation-delay:.4s}html.sr-open body .tawk-suggested-messages-option:nth-child(3){animation-delay:.48s}html.sr-open body .tawk-suggested-messages-option:nth-child(n+4){animation-delay:.56s}"+
   "html.sr-still body *{animation:none!important}"+
   "html body .tawk-suggested-messages button{transition:background-color .2s,border-color .2s,translate .35s cubic-bezier(.22,1,.36,1)!important}html body .tawk-suggested-messages button:hover{translate:-4px 0}}";
  function words(doc){
    [].forEach.call(doc.querySelectorAll('.tawk-toolbar-agent-name,.tawk-chat-name-margin'),function(p){var w=/toolbar/.test(p.className)?'Message Sebastian':'Sebastian Rivera',t=p.firstChild;if(t&&t.nodeType===3&&t.nodeValue.trim()==='Customer Support')t.nodeValue=w});
    [].forEach.call(doc.querySelectorAll('.tawk-message-block .tawk-message-profile img'),function(i){var n=i.closest('.tawk-message-block').querySelector('.tawk-chat-name-margin');if(n&&n.textContent.trim()==='Sebastian Rivera'&&i.src!==FACE){i.src=FACE;i.alt=''}});
  }
  /* tawk.to flips its window on and off in one frame. Glide it instead, both ways. */
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
  /* phones: the chat stays a small button until someone taps it. tawk.to may try to open itself or show a preview; next.css keeps those off screen. */
  var H=d.documentElement,phone=function(){return innerWidth<=820||(window.matchMedia&&matchMedia('(hover:none) and (pointer:coarse)').matches)};
  function shut(){var T=window.Tawk_API;try{if(T&&T.minimize)T.minimize()}catch(e){}}
  function glide(f,doc){
    var shown=f.style.display!=='none',leaving=null,R=doc.documentElement;
    function look(){if(f.style.getPropertyValue('border-radius')!=='3px')f.style.setProperty('border-radius','3px','important');
      if(f.style.getPropertyValue('box-shadow').indexOf('20, 35, 43')<0)f.style.setProperty('box-shadow','0 18px 48px rgba(20, 35, 43, .2)','important')}
    look();f.style.transformOrigin='100% 100%';
    if(shown&&phone()&&!H.classList.contains('sr-chat-on'))setTimeout(shut,0);
    new MutationObserver(function(){
      look();var on=f.style.display!=='none';
      if(phone()&&on&&!leaving&&!H.classList.contains('sr-chat-on')){shown=true;setTimeout(shut,0);return}
      if(calm||!f.animate){shown=on;return}
      if(leaving)return;
      if(on&&!shown){shown=true;R.classList.remove('sr-open');R.classList.add('sr-still');void R.offsetWidth;R.classList.remove('sr-still');R.classList.add('sr-open');setTimeout(function(){R.classList.remove('sr-open')},1400);
        f.animate([{translate:'0 30px',scale:'.965',filter:'opacity(0)'},{translate:'0 0',scale:'1',filter:'opacity(1)'}],{duration:460,easing:E})}
      else if(!on&&shown){shown=false;if(phone()&&!H.classList.contains('sr-chat-on'))return;f.style.setProperty('display','block','important');
        leaving=f.animate([{translate:'0 0',scale:'1',filter:'opacity(1)'},{translate:'0 22px',scale:'.975',filter:'opacity(0)'}],{duration:220,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
        var a=leaving,end=function(){if(leaving!==a)return;H.classList.remove('sr-chat-on');f.style.setProperty('display','none','important');a.cancel();setTimeout(function(){leaving=null;if(f.style.display!=='none'&&!shown){shown=true}},0)};a.onfinish=end;setTimeout(end,320)}
    }).observe(f,{attributes:true,attributeFilter:['style']});
  }
  function dress(){
    [].forEach.call(d.querySelectorAll('iframe[title="Chat widget"],iframe[title="chat widget"]'),function(f){
      var doc;try{doc=f.contentDocument}catch(e){return}
      if(!doc||!doc.head||!doc.body||doc.getElementById('sr-chat'))return;
      var s=doc.createElement('style');s.id='sr-chat';s.textContent=CSS;doc.head.appendChild(s);words(doc);
      if(doc.querySelector('.tawk-max-container'))glide(f,doc);
      else if(doc.querySelector('.tawk-min-container')){f.classList.add('sr-launch');['pointerdown','keydown','click'].forEach(function(k){doc.addEventListener(k,function(e){if(k!=='keydown'||e.key==='Enter'||e.key===' ')H.classList.add('sr-chat-on')},true)});f.style.setProperty('filter','drop-shadow(0 5px 12px rgba(20,35,43,.28))');if(!calm&&f.animate)f.animate([{scale:'.4',opacity:0},{scale:'1',opacity:1}],{duration:500,easing:E})}
      new MutationObserver(function(){words(doc)}).observe(doc.body,{childList:true,subtree:true,characterData:true});
    });
  }
  var n=0,t=setInterval(function(){dress();if(++n===60){clearInterval(t);setInterval(dress,3000)}},500);
})();
