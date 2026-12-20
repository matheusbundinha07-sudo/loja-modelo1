(function(){
// ===== TEMAS PRONTOS =====
// A loja guarda no banco (coluna "cor") a cor de destaque do tema escolhido.
// Por isso o destaque (acc) de cada tema precisa ser único. Não precisa mexer no banco.
var BODY="'Archivo',system-ui,-apple-system,'Segoe UI',sans-serif";
window.TEMAS=[
 {id:"ouro",nome:"Noite & Ouro",dark:1,acc:"#c9a24a",on:"#17130a",atx:"#c9a24a",bg:"#0d0c0a",card:"#16140f",soft:"#1f1c14",ink:"#f4ecd8",mut:"#a39a82",line:"#2d281b",disp:"'Playfair Display',Georgia,serif",caps:"none",dw:"700"},
 {id:"rua",nome:"Rua",acc:"#ffd400",on:"#111111",atx:"#111111",bg:"#ffffff",card:"#ffffff",soft:"#efefec",ink:"#111111",mut:"#777777",line:"#e6e6e3",disp:"'Big Shoulders Display','Arial Narrow',Impact,sans-serif",caps:"uppercase",dw:"800"},
 {id:"rose",nome:"Rosé",acc:"#d4457a",on:"#ffffff",atx:"#d4457a",bg:"#fbf3f3",card:"#fffafa",soft:"#f4e3e6",ink:"#3a1f2b",mut:"#8d6b77",line:"#ecd5da",disp:"'Playfair Display',Georgia,serif",caps:"none",dw:"700"},
 {id:"oceano",nome:"Oceano",dark:1,acc:"#22c1d6",on:"#042029",atx:"#22c1d6",bg:"#08131f",card:"#0e1e2f",soft:"#13293f",ink:"#e5f2fb",mut:"#7f9bb3",line:"#1c3550",disp:"'Manrope',system-ui,sans-serif",caps:"none",dw:"800"},
 {id:"floresta",nome:"Floresta",acc:"#2f6b4f",on:"#ffffff",atx:"#2f6b4f",bg:"#f3f0e6",card:"#fbf9f2",soft:"#e8e4d5",ink:"#1d2a22",mut:"#6c7a70",line:"#dcd7c4",disp:"'Fraunces',Georgia,serif",caps:"none",dw:"600"},
 {id:"rubi",nome:"Rubi",dark:1,acc:"#e0232d",on:"#ffffff",atx:"#ff5a62",bg:"#0b0b0c",card:"#141416",soft:"#1d1d20",ink:"#f5f5f5",mut:"#9a9aa0",line:"#2a2a2e",disp:"'Big Shoulders Display','Arial Narrow',Impact,sans-serif",caps:"uppercase",dw:"800"}
];
function rgb(h){var n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]}
function hex(a){return"#"+((1<<24)+(a[0]<<16)+(a[1]<<8)+a[2]).toString(16).slice(1)}
function mixc(a,b,p){var x=rgb(a),y=rgb(b);return hex([0,1,2].map(function(i){return Math.round(x[i]+(y[i]-x[i])*p)}))}
window.mixc=mixc;
function temaDe(cor){
 cor=(cor||"").toLowerCase();
 for(var i=0;i<TEMAS.length;i++)if(TEMAS[i].acc===cor)return TEMAS[i];
 var b=TEMAS[0],o={};for(var k in b)o[k]=b[k];
 o.acc=cor;o.atx=mixc(cor,"#ffffff",.15);o.on=parseInt(cor.slice(1),16)>0x888888?"#111111":"#ffffff";o.id="custom";return o;
}
window.temaDe=temaDe;

var st=document.createElement("style");
var slug=(new URLSearchParams(location.search).get("loja")||"").toLowerCase();
var ehAdmin=/admin/.test(location.pathname);
if(!slug){try{slug=ehAdmin?(localStorage.getItem("slugAdmin")||""):(window.LOJA_PADRAO||"")}catch(e){slug=window.LOJA_PADRAO||""}}
var chave="cor-"+slug,cache=null;
try{cache=localStorage.getItem(chave)}catch(e){}
if(cache&&/^#[0-9a-f]{6}$/i.test(cache))window.COR=cache;else cache=null;

// sem tema guardado, esconde a página até saber o tema da loja (evita piscar a cor errada)
var veu=null;
function mostra(){if(veu){veu.remove();veu=null}}
if(!cache){veu=document.createElement("style");veu.textContent="body{opacity:0}";document.head.appendChild(veu);setTimeout(mostra,2000)}

function aplica(real){
 var cor=/^#[0-9a-f]{6}$/i.test(window.COR||"")?window.COR:"#c9a24a";
 var t=temaDe(cor),d=t.dark;
 var v={
  bg:t.bg,card:t.card,papel:t.soft,pap:t.soft,ink:t.ink,mut:t.mut,linha:t.line,line:t.line,
  h1s:t.caps==="uppercase"?"clamp(4rem,15vw,11rem)":"clamp(2.6rem,8vw,6rem)",h1l:t.caps==="uppercase"?".82":".98",ls:t.caps==="uppercase"?".05em":".005em",sinal:t.acc,onsinal:t.on,atx:t.atx,disp:t.disp,corpo:BODY,caps:t.caps,dw:t.dw,
  field:d?t.bg:mixc(t.card,"#ffffff",.6),brd:mixc(t.line,t.ink,.22),hov:mixc(t.card,t.acc,.07),sel:mixc(t.card,t.acc,.15),
  ouro:t.acc,ouro2:mixc(t.acc,"#ffffff",.3),ouro3:mixc(t.acc,"#000000",.25),
  erro:d?"#ff7a72":"#c4161c",ok:d?"#59d98a":"#1b7f3b",sombra:d?"rgba(0,0,0,.45)":"rgba(40,30,20,.08)"
 };
 var s="html:root{color-scheme:"+(d?"dark":"light")+";";
 for(var k in v)s+="--"+k+":"+v[k]+";";
 st.textContent=s+"}";
 if(document.head&&!st.parentNode)document.head.appendChild(st);
 var mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.setAttribute("content",t.bg);
 var ic=document.querySelector('link[rel="icon"]');if(!ic){ic=document.createElement("link");ic.rel="icon";document.head.appendChild(ic)}
 if(window.LOGO_URL){ic.removeAttribute("type");ic.href=window.LOGO_URL}else{var ch=String(window.LOJA||"").trim().charAt(0).toUpperCase();if(!/[A-Z0-9À-Ý]/.test(ch))ch="L";ic.type="image/svg+xml";ic.href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="'+t.acc+'"/><text x="32" y="45" font-size="38" font-weight="700" text-anchor="middle" font-family="Georgia,serif" fill="'+t.on+'">'+ch+'</text></svg>')}
 document.querySelectorAll("[data-loja]").forEach(function(e){e.textContent=window.LOJA||""});
 if(real){try{localStorage.setItem(chave,cor)}catch(e){}mostra()}
}
window.aplicaTema=function(){aplica(true)};
window.previaTema=function(){aplica(false)};
document.title=document.title.replace(/Mascoto Sport|Sua loja/g,window.LOJA||"Loja");
document.addEventListener("DOMContentLoaded",function(){aplica(false)});
if(cache)aplica(false);
})();
