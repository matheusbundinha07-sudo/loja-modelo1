(function(){
function mix(h,t,p){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,T=t?255:0;
 function f(v){return Math.round(v+(T-v)*p)}return"#"+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
var cor=/^#[0-9a-f]{6}$/i.test(window.COR||"")?COR:"#c9a24a";
var s=document.createElement("style");
s.textContent=":root{--sinal:"+cor+";--ouro:"+cor+";--ouro2:"+mix(cor,1,.3)+";--ouro3:"+mix(cor,0,.25)+"}";
document.title=document.title.replace(/Mascoto Sport|Sua loja/g,window.LOJA||"Loja");
var ic=document.querySelector('link[rel="icon"]');if(!ic){ic=document.createElement("link");ic.rel="icon";document.head.appendChild(ic)}
ic.href=window.LOGO_URL||"logo.png";ic.removeAttribute("type");
document.addEventListener("DOMContentLoaded",function(){
 document.head.appendChild(s);
 document.querySelectorAll("[data-loja]").forEach(function(e){e.textContent=window.LOJA});
});
})();
