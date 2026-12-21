// Personalização da loja: aplica na vitrine e cria a aba "Personalizar" no painel
(function(){
var PADRAO={ordem:["banner","titulo","abas","loja"],titulo:true,tAlin:"left",filtro:"left",col:210,foto:"4/5",raio:0,cor:"",bg:"",ink:"",fonte:"",aviso:"",avisoOn:true,anim:true,
b:{on:false,img:"",t:"",s:"",btn:"",link:"",h:360,pos:"left",v:"flex-end",foco:50,escuro:35}};
var NOMES={banner:"Banner",titulo:"Nome da loja",abas:"Categorias",loja:"Produtos"};
var SEL={banner:".banner",titulo:".intro",abas:".abas",loja:".loja"};
function junta(c){c=c||{};var o=Object.assign({},PADRAO,c);o.b=Object.assign({},PADRAO.b,c.b);o.ordem=(c.ordem||PADRAO.ordem).slice();return o}
function hexa(x){return /^#[0-9a-f]{6}$/i.test(x||"")?x:""}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}

var css=document.createElement("style");
css.textContent="#app{display:flex;flex-direction:column}.intro{text-align:var(--talin,left)}.grade{grid-template-columns:repeat(auto-fill,minmax(var(--col,210px),1fr))}.foto{aspect-ratio:var(--fr,4/5)}.foto,.tams button,button.zap,.banner,.bn-b{border-radius:var(--raio,0px)}"
+".banner{position:relative;display:flex;overflow:hidden;margin-top:16px;min-height:min(var(--bh),80vh);background:#2b2b2b;color:#fff;flex:none}.banner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.banner:after{content:'';position:absolute;inset:0;background:#000;opacity:var(--esc)}"
+".bn-c{position:relative;z-index:1;display:flex;flex-direction:column;width:100%;padding:clamp(20px,4vw,48px);gap:10px}.bn-c h2{margin:0;font:var(--dw) clamp(2.2rem,6vw,4.5rem)/.95 var(--disp);text-transform:var(--caps)}.bn-c p{margin:0;max-width:46ch;font-size:1.05rem}.bn-b{padding:12px 24px;background:var(--sinal);color:var(--onsinal);text-decoration:none;font-weight:600;transition:transform .2s}.bn-b:hover{transform:translateY(-3px)}"
+".anima .banner img{animation:zoom 1.6s cubic-bezier(.2,.8,.2,1) both}.anima .bn-c>*{animation:subir .7s .15s both}.anima.troca .detalhe{animation:subir .45s both}.anima .cx.on .cx-p{animation:desliza .35s cubic-bezier(.2,.8,.2,1)}.anima .cx.on .cx-ov{animation:surge .35s}.anima .drop.aberto .menu{animation:subir .2s}.anima .foto img{animation:surge .5s}.previa .banner img,.previa .bn-c>*{animation:none!important}button{transition:background-color .2s,border-color .2s,color .2s,transform .15s}button:active{transform:scale(.96)}html{scroll-behavior:smooth}"
+"@keyframes zoom{from{transform:scale(1.12)}}@keyframes desliza{from{transform:translateX(100%)}}@keyframes surge{from{opacity:0}}"
+"@media(min-width:761px){.f-top .loja{grid-template-columns:1fr}.f-top .filtro{position:static;display:flex;gap:12px;align-items:center}.f-top .filtro h3,.f-top .limpar{margin:0}.f-right .loja{grid-template-columns:minmax(0,1fr) 150px}.f-right .filtro{order:2}}";
document.head.appendChild(css);

/* ===== VITRINE ===== */
function vitrine(){
 var app=document.getElementById("app");if(!app)return;
 var q=new URLSearchParams(location.search),previa=q.get("previa")&&parent!==window,cfg=junta(),obs;
 function monta(){
  obs.disconnect();
  var vazio=/Nenhum produto cadastrado/.test(app.textContent);
  if(vazio&&previa&&!app.querySelector(".intro")){
   app.innerHTML='<div class="intro"><h1></h1></div><div class="abas"><button class="aba ativo">Todos</button><button class="aba">Categoria</button></div><div class="loja"><aside class="filtro"><h3>Tamanho</h3><div class="tams"><button>P</button><button>M</button><button>G</button></div></aside><div><p class="conta">Produtos de exemplo, só aparecem na prévia</p><div class="grade">'+[1,2,3,4].map(function(n){return '<div class="card"><div class="foto"></div><h2>Produto '+n+'</h2><p>R$ 99,90</p></div>'}).join("")+'</div></div></div>';
   app.querySelector("h1").textContent=window.LOJA||"";
  }
  var velho=app.querySelector(".banner"),intro=app.querySelector(".intro"),b=cfg.b;
  if(velho)velho.remove();
  if((intro||vazio)&&b.on){
   var bn=el("section","banner"),c=el("div","bn-c");
   bn.style.setProperty("--bh",(+b.h||360)+"px");bn.style.setProperty("--esc",(+b.escuro||0)/100);
   if(/^https:\/\//.test(b.img)){var im=el("img");im.src=b.img;im.alt="";im.style.objectPosition="50% "+(+b.foco)+"%";bn.appendChild(im)}
   c.style.justifyContent=b.v;c.style.alignItems={left:"flex-start",center:"center",right:"flex-end"}[b.pos];c.style.textAlign=b.pos;
   if(b.t)c.appendChild(el("h2","",b.t));if(b.s)c.appendChild(el("p","",b.s));
   if(b.btn){var a=el("a","bn-b",b.btn),l=/^https?:\/\//.test(b.link)?b.link:"";a.href=l||"#";if(l){a.target="_blank";a.rel="noopener"}else a.onclick=function(e){e.preventDefault();var g=app.querySelector(".abas");if(g)g.scrollIntoView()};c.appendChild(a)}
   bn.appendChild(c);app.appendChild(bn);
  }
  cfg.ordem.forEach(function(k,i){var e=app.querySelector(SEL[k]);if(e)e.style.order=i});
  if(intro)intro.style.display=cfg.titulo?"":"none";
  obs.observe(app,{childList:true});
 }
 function aplica(c){
  cfg=junta(c);var r=document.documentElement,cor=hexa(cfg.cor),bg=hexa(cfg.bg);
  function v(n,x){if(x)r.style.setProperty(n,x);else r.style.removeProperty(n)}
  v("--sinal",cor);v("--atx",cor);v("--onsinal",cor&&(parseInt(cor.slice(1,3),16)*.3+parseInt(cor.slice(3,5),16)*.59+parseInt(cor.slice(5),16)*.11>150?"#111111":"#ffffff"));
  v("--bg",bg);v("--ink",hexa(cfg.ink));
  [["--card",96],["--field",96],["--papel",92],["--linha",86],["--mut",45]].forEach(function(m){v(m[0],(bg||hexa(cfg.ink))&&"color-mix(in srgb,var(--bg) "+m[1]+"%,var(--ink))")});
  v("--disp",cfg.fonte&&"'"+cfg.fonte+"',sans-serif");v("--talin",cfg.tAlin);v("--col",(+cfg.col||210)+"px");v("--fr",cfg.foto);v("--raio",(+cfg.raio||0)+"px");
  var cl=document.body.classList;cl.toggle("anima",!!cfg.anim);cl.toggle("previa",!!previa);cl.toggle("f-top",cfg.filtro==="top");cl.toggle("f-right",cfg.filtro==="right");
  var av=document.querySelector(".aviso");
  if(av){if(av._o==null)av._o=av.innerHTML;else if(!cfg.aviso&&av.innerHTML!==av._o)av.innerHTML=av._o;av.style.display=cfg.avisoOn?"":"none";
   if(cfg.aviso){var fita=el("div","fita"),p=cfg.aviso.split("·");for(var i=0;i<16;i++)p.forEach(function(t){if(t.trim())fita.appendChild(el("span","",t.trim()))});av.innerHTML="";av.appendChild(fita);av.setAttribute("aria-label",cfg.aviso)}}
  monta();
 }
 obs=new MutationObserver(monta);
 aplica();
 addEventListener("hashchange",function(){var c=document.body.classList;c.add("troca");setTimeout(function(){c.remove("troca")},500)});
 if(previa){addEventListener("message",function(e){if(e.origin===location.origin&&e.data&&e.data.visual)aplica(e.data.visual)});parent.postMessage("previa-pronta",location.origin);return}
 var slug=(q.get("loja")||window.LOJA_PADRAO||"").toLowerCase();
 fetch(SUPABASE_URL+"/rest/v1/rpc/visual_publico",{method:"POST",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_slug:slug})})
 .then(function(r){return r.ok?r.json():null}).then(function(c){if(c)aplica(c)}).catch(function(){});
}

/* ===== ABA DO PAINEL ===== */
var R=null,quadro=null;
function envia(){if(quadro&&quadro.contentWindow)quadro.contentWindow.postMessage({visual:R},location.origin)}
addEventListener("message",function(e){if(e.origin===location.origin&&e.data==="previa-pronta")envia()});
window.personalizarUI=function(){
 var m=document.getElementById("main"),l=LOJAINFO;
 if(!l){m.textContent="Seu login ainda não está ligado a nenhuma loja.";return}
 if(!R)R=junta(l.visual);
 m.innerHTML='<style>.pz{display:grid;grid-template-columns:340px minmax(0,1fr);gap:24px;padding:24px;align-items:start}.pz details{border-bottom:1px solid var(--linha);padding:12px 0}.pz summary{cursor:pointer;font-weight:600}.pz label{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}.pz label>input:not([type=checkbox]):not([type=color]),.pz label>select{width:58%;padding:8px}.pz .mv{display:flex;gap:6px;align-items:center;margin-top:8px}.pz .mv span{flex:1}.pz button{padding:7px 12px}.pz iframe{position:sticky;top:12px;width:100%;height:85vh;border:1px solid var(--linha);background:#fff}@media(max-width:1000px){.pz{grid-template-columns:1fr}}</style><div class="pz"><div><h1>Personalizar loja</h1><div id="pzc"></div><p><button class="pri" id="pzs" type="button">Publicar mudanças</button> <button class="sec" id="pzr" type="button">Voltar ao original</button></p><p id="pzm" role="status"></p></div><iframe title="Prévia da loja" src="/?loja='+encodeURIComponent(l.slug)+'&previa=1"></iframe></div>';
 quadro=m.querySelector("iframe");
 var box=document.getElementById("pzc"),msg=document.getElementById("pzm"),g;
 function grupo(t,aberto){g=el("details");g.open=aberto;g.appendChild(el("summary","",t));box.appendChild(g)}
 function campo(nome,obj,k,tipo,extra){
  var lb=el("label","",nome),i=el(tipo==="select"?"select":"input");
  if(tipo==="select")extra.forEach(function(o){var p=el("option","",o[1]);p.value=o[0];i.appendChild(p)});
  else{i.type=tipo;if(extra){i.min=extra[0];i.max=extra[1]}}
  if(tipo==="checkbox")i.checked=obj[k];else i.value=obj[k]||(tipo==="color"?extra||"#888888":obj[k]);
  i.oninput=function(){obj[k]=tipo==="checkbox"?i.checked:tipo==="range"?+i.value:i.value;
   if(obj===R.b&&k!=="on"){R.b.on=true;var c=box.querySelector("input[type=checkbox]");if(c)c.checked=true}
   msg.textContent="Mudanças ainda não publicadas.";envia()};
  lb.appendChild(i);g.appendChild(lb);
 }
 function desenha(){
  box.innerHTML="";
  grupo("Banner",true);var b=R.b;campo("Mostrar banner",b,"on","checkbox");
  var lf=el("label","","Foto (até 3 MB)"),f=el("input");f.type="file";f.accept="image/*";lf.appendChild(f);g.appendChild(lf);
  f.onchange=async function(){var a=f.files[0];if(!a)return;if(a.size>3e6){msg.textContent="A foto passou de 3 MB.";return}
   msg.textContent="Enviando foto...";var n="banners/"+l.id+"-"+Date.now()+"-"+a.name.replace(/[^a-zA-Z0-9.]/g,"_"),u=await db.storage.from("fotos").upload(n,a);
   if(u.error){msg.textContent="Não foi possível enviar a foto.";return}
   b.img=db.storage.from("fotos").getPublicUrl(n).data.publicUrl;b.on=true;desenha();envia();msg.textContent="Foto enviada. Publique para os clientes verem."};
  campo("Título",b,"t","text");campo("Frase",b,"s","text");campo("Texto do botão",b,"btn","text");campo("Link do botão",b,"link","url");
  campo("Altura",b,"h","range",[180,640]);campo("Texto na horizontal",b,"pos","select",[["left","Esquerda"],["center","Centro"],["right","Direita"]]);campo("Texto na vertical",b,"v","select",[["flex-start","Em cima"],["center","No meio"],["flex-end","Embaixo"]]);
  campo("Enquadrar foto",b,"foco","range",[0,100]);campo("Escurecer",b,"escuro","range",[0,80]);
  grupo("Mover blocos");
  R.ordem.forEach(function(k,i){var d=el("div","mv");d.appendChild(el("span","",NOMES[k]));[["↑",-1],["↓",1]].forEach(function(s){var bt=el("button","sec",s[0]);bt.type="button";bt.setAttribute("aria-label",NOMES[k]+(s[1]<0?" para cima":" para baixo"));bt.disabled=!R.ordem[i+s[1]];bt.onclick=function(){R.ordem[i]=R.ordem[i+s[1]];R.ordem[i+s[1]]=k;desenha();box.children[1].open=true;msg.textContent="Mudanças ainda não publicadas.";envia()};d.appendChild(bt)});g.appendChild(d)});
  campo("Filtro de tamanho",R,"filtro","select",[["left","À esquerda"],["top","Em cima"],["right","À direita"]]);
  campo("Mostrar nome da loja",R,"titulo","checkbox");campo("Alinhar o nome",R,"tAlin","select",[["left","Esquerda"],["center","Centro"],["right","Direita"]]);
  grupo("Cores e letras");
  campo("Cor de destaque",R,"cor","color",l.cor||"#c9a24a");var t=temaDe(l.cor||"#c9a24a");campo("Fundo",R,"bg","color",t.bg);campo("Texto",R,"ink","color",t.ink);
  campo("Letra dos títulos",R,"fonte","select",[["","Do tema"],["Big Shoulders Display","Rua"],["Playfair Display","Elegante"],["Manrope","Moderna"],["Fraunces","Clássica"]]);
  grupo("Produtos e detalhes");
  campo("Tamanho dos cards",R,"col","range",[150,340]);campo("Formato da foto",R,"foto","select",[["4/5","Retrato"],["1/1","Quadrada"],["3/4","Alta"]]);campo("Cantos arredondados",R,"raio","range",[0,24]);
  campo("Faixa do topo",R,"avisoOn","checkbox");campo("Texto da faixa (separe com ·)",R,"aviso","text");campo("Animações",R,"anim","checkbox");
 }
 desenha();
 document.getElementById("pzr").onclick=function(){R=junta();desenha();quadro.src=quadro.src;msg.textContent="Original restaurado na prévia. Publique para confirmar."};
 document.getElementById("pzs").onclick=async function(){msg.textContent="Publicando...";var r=await db.from("lojas").update({visual:R}).eq("id",l.id).select().single();
  if(r.error){msg.textContent="Não foi possível publicar. Confira se você rodou o arquivo supabase.sql no Supabase.";return}
  LOJAINFO=r.data;msg.textContent="Mudanças publicadas."};
};
if(!/admin/.test(location.pathname))document.addEventListener("DOMContentLoaded",vitrine);
})();
