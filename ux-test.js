
(function(){
if(window.__alpaUX)return;window.__alpaUX=1;
var css=document.createElement("style");
css.textContent=".awa{display:flex;gap:12px;align-items:center;border:1px solid #d8e9dd;background:#f4faf6;padding:12px 14px;margin:14px 0 4px;font-size:13px;line-height:1.45;color:#232323}.awa b{display:block;font-size:13.5px;margin-bottom:2px}.awa a{flex:none;background:#25d366;color:#fff!important;text-decoration:none;font-weight:600;padding:9px 12px;border-radius:4px;white-space:nowrap;font-size:13px}.awa svg{flex:none}@media(max-width:480px){.awa{flex-wrap:wrap}.awa a{width:100%;text-align:center}}";
document.head.appendChild(css);
function cards(){
 var bs=document.querySelectorAll(".add-to-cart-overlay button");
 for(var i=0;i<bs.length;i++){var b=bs[i];if(b.__ax)continue;var a=b.closest("a[href]");if(!a)continue;b.__ax=1;
  b.textContent=/kumas-numune-seti/.test(a.getAttribute("href"))?"İNCELE":"KUMAŞ SEÇ";}
}
document.addEventListener("click",function(e){
 var b=e.target&&e.target.closest&&e.target.closest(".add-to-cart-overlay button");if(!b)return;
 var a=b.closest("a[href]");if(!a)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 location.href=a.href;
},true);
var lastWa="";
function wa(){
 var box=document.querySelector(".product-detail-page-buy-box");
 if(!box){lastWa="";return}
 if(/kumas-numune-seti/.test(location.pathname))return;
 if(lastWa===location.pathname&&document.querySelector(".awa"))return;
 var old=document.querySelector(".awa");if(old)old.remove();
 lastWa=location.pathname;
 var h=document.querySelector("h1");var name=h?h.textContent.trim():document.title;
 var msg="Merhaba, "+name+" için koltuğumun modelini/kolçak tipini teyit etmek istiyorum. Fotoğraf gönderiyorum. ("+location.origin+location.pathname+")";
 var d=document.createElement("div");d.className="awa";
 d.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="#25d366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg><div style="flex:1;min-width:180px"><b>Modelinizden emin değil misiniz?</b>Koltuğunuzun fotoğrafını WhatsApp\'tan gönderin, modelini ve kolçak tipini birlikte teyit edelim.</div><a target="_blank" rel="noopener" href="https://wa.me/905347098079?text='+encodeURIComponent(msg)+'">WhatsApp\'tan sor</a>';
 box.parentNode.insertBefore(d,box.nextSibling);
}

var tsCss=".ats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:1px solid #e6e6e6;border-bottom:1px solid #e6e6e6;background:#faf9f6}.ats div{display:flex;gap:10px;align-items:center;justify-content:center;padding:14px 10px;font-size:13px;line-height:1.35;color:#232323}.ats div+div{border-left:1px solid #e6e6e6}.ats b{display:block;font-size:13.5px}.ats svg{flex:none;width:26px;height:26px;stroke:#2f4a3f;fill:none;stroke-width:1.6}.ats a{color:inherit;text-decoration:none}@media(max-width:800px){.ats{grid-template-columns:1fr 1fr}.ats div:nth-child(3){border-left:0}.ats div:nth-child(n+3){border-top:1px solid #e6e6e6}.ats div{justify-content:flex-start;font-size:12px;padding:12px}}";
var tsSt=document.createElement("style");tsSt.textContent=tsCss;document.head.appendChild(tsSt);
function strip(){
 if(location.pathname!=="/"){return}
 if(document.querySelector(".ats"))return;
 var t=document.querySelector(".text-view-main");if(!t)return;
 var sec=t;while(sec.parentElement&&sec.parentElement.tagName!=="MAIN")sec=sec.parentElement;
 if(!sec.parentElement)return;
 var d=document.createElement("section");d.className="ats";
 d.innerHTML='<div><svg viewBox="0 0 24 24"><path d="M4 20l7-7M14 4l6 6-9 9H5v-6z"/></svg><span><b>Siparişe özel üretim</b>10–15 iş gününde kargoda</span></div>'+
 '<div><svg viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l4 4v2h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg><span><b>Ücretsiz kargo</b>Tüm siparişlerde</span></div>'+
 '<div><a href="/kumas-numune-seti" style="display:flex;gap:10px;align-items:center"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/></svg><span><b>Çeşitli kumaş, yüzlerce renk</b>Numune setiyle önce görün</span></a></div>'+
 '<div><a target="_blank" rel="noopener" href="https://wa.me/905347098079" style="display:flex;gap:10px;align-items:center"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg><span><b>Model teyidi</b>WhatsApp\'tan fotoğraf gönderin</span></a></div>';
 sec.parentElement.insertBefore(d,sec);
}
function tick(){try{cards();wa();strip()}catch(e){}}
setInterval(tick,800);tick();
})();
