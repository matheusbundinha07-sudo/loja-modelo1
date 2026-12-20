(function(){
function mix(h,t,p){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,T=t?255:0;
 function f(v){return Math.round(v+(T-v)*p)}return"#"+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
var st=document.createElement("style");
window.aplicaTema=function(){
 var cor=/^#[0-9a-f]{6}$/i.test(window.COR||"")?window.COR:"#c9a24a";
 st.textContent=":root{--sinal:"+cor+";--ouro:"+cor+";--ouro2:"+mix(cor,1,.3)+";--ouro3:"+mix(cor,0,.25)+"}";
 document.head.appendChild(st);
 var ic=document.querySelector('link[rel="icon"]');if(!ic){ic=document.createElement("link");ic.rel="icon";document.head.appendChild(ic)}
 ic.removeAttribute("type");ic.href=window.LOGO_URL||"logo.png";
 document.querySelectorAll("[data-loja]").forEach(function(e){e.textContent=window.LOJA||""});
};
document.title=document.title.replace(/Mascoto Sport|Sua loja/g,window.LOJA||"Loja");
document.addEventListener("DOMContentLoaded",window.aplicaTema);
})();
