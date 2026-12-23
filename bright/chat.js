/* Dec 23 2026: dresses the tawk.to chat box to match the site. Looks only: tawk.to still runs the chat, and its credit stays visible.
   Remove the chat.js line in site/theme.js to undo. */
(function(){
  var d=document,A=(d.currentScript&&d.currentScript.src||'https://site-film.pages.dev/bright/chat.js').replace(/bright\/chat\.js.*$/,'v10/'),
    FACE='https://dtzulyujzhqiu.cloudfront.net/jennifercoacoarealtygroup12628/profiles/1787764469.png';
  var CSS="@font-face{font-family:SrSans;src:url("+A+"fonts/instrument-sans-latin-wght-normal.woff2) format('woff2');font-weight:400 700}@font-face{font-family:SrCaslon;src:url("+A+"fonts/libre-caslon-condensed-latin-400-normal.woff2) format('woff2')}"+
   "html body,html body *:not(svg):not(svg *):not(i){font-family:SrSans,system-ui,sans-serif!important;letter-spacing:0!important}"+
   "html body .tawk-max-container{border-radius:3px!important;background:#fdfdfb!important;border:1px solid #d5dadb!important;box-sizing:border-box!important}"+
   "html body .tawk-toolbar,html body .tawk-overlay-header{background:#14232b!important;color:#fff!important;border-radius:0!important;border-bottom:2px solid #c2a05a!important;min-height:64px!important}"+
   "html body .tawk-toolbar p.tawk-toolbar-agent-name{font:400 25px/1.1 SrCaslon,Georgia,serif!important;color:#fff!important}"+
   "html body .tawk-toolbar button,html body .tawk-toolbar button svg{color:#fff!important;fill:#fff!important}"+
   "html body .tawk-chat-panel,html body .tawk-main-panel,html body .tawk-body,html body .tawk-max-content{background:#fdfdfb!important}"+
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
   "html body .tawk-min-container .tawk-button{background:#14232b!important;border:1px solid #c2a05a!important;border-radius:50%!important;box-shadow:0 6px 18px rgba(20,35,43,.22)!important}html body .tawk-min-container .tawk-button svg{fill:#fff!important}html body .tawk-min-container .tawk-button:hover{background:#1f5a73!important}";
  function words(doc){
    [].forEach.call(doc.querySelectorAll('.tawk-toolbar-agent-name,.tawk-chat-name-margin'),function(p){var w=/toolbar/.test(p.className)?'Message Sebastian':'Sebastian Rivera',t=p.firstChild;if(t&&t.nodeType===3&&t.nodeValue.trim()==='Customer Support')t.nodeValue=w});
    [].forEach.call(doc.querySelectorAll('.tawk-message-block .tawk-message-profile img'),function(i){var n=i.closest('.tawk-message-block').querySelector('.tawk-chat-name-margin');if(n&&n.textContent.trim()==='Sebastian Rivera'&&i.src!==FACE){i.src=FACE;i.alt=''}});
  }
  function dress(){
    [].forEach.call(d.querySelectorAll('iframe[title="Chat widget"],iframe[title="chat widget"]'),function(f){
      var doc;try{doc=f.contentDocument}catch(e){return}
      if(!doc||!doc.head||!doc.body||doc.getElementById('sr-chat'))return;
      var s=doc.createElement('style');s.id='sr-chat';s.textContent=CSS;doc.head.appendChild(s);words(doc);
      new MutationObserver(function(){words(doc)}).observe(doc.body,{childList:true,subtree:true,characterData:true});
    });
  }
  var n=0,t=setInterval(function(){dress();if(++n===60){clearInterval(t);setInterval(dress,3000)}},500);
})();
