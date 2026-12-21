// Personalização da loja: aplica na vitrine e cria a aba "Personalizar" no painel
(function(){
var PADRAO={ordem:["banner","titulo","abas","loja"],titulo:true,tAlin:"left",filtro:"left",col:210,foto:"4/5",raio:0,cor:"",cor2:"",fonteTexto:"",bg:"",ink:"",fonte:"",aviso:"",avisoOn:true,anim:true,
b:{on:false,img:"",imgs:[],fit:"cover",tempo:5,t:"",s:"",btn:"",link:"",h:360,pos:"left",v:"flex-end",foco:50,escuro:35}};
var NOMES={banner:"Banner",titulo:"Nome da loja",abas:"Categorias",loja:"Produtos"};
var SEL={banner:".banner",titulo:".intro",abas:".abas",loja:".loja"};
function junta(c){c=c||{};var o=Object.assign({},PADRAO,c);o.b=Object.assign({},PADRAO.b,c.b);o.b.imgs=(o.b.imgs.length?o.b.imgs:[o.b.img]).filter(Boolean);o.b.img="";o.bc=c.bc?Object.assign({},o.b,c.bc):null;if(o.bc)o.bc.imgs=(c.bc.imgs||[]).filter(Boolean);o.ordem=(c.ordem||PADRAO.ordem).slice();return o}
function hexa(x){return /^#[0-9a-f]{6}$/i.test(x||"")?x:""}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}

var css=document.createElement("style");
css.textContent="main#app{display:flex;flex-direction:column}.intro{text-align:var(--talin,left)}.grade{grid-template-columns:repeat(auto-fill,minmax(var(--col,210px),1fr))}.foto{aspect-ratio:var(--fr,4/5)}.foto,.tams button,button.zap,.banner,.bn-b{border-radius:var(--raio,0px)}"
+".aviso,button.zap,.cx-c{background:var(--cor2,var(--ink));color:var(--cor2tx,var(--bg))}button.zap,.cx-c{border-color:var(--cor2,var(--ink))}.banner{position:relative;display:flex;overflow:hidden;margin-top:16px;min-height:min(var(--bh),80vh);background:#2b2b2b;color:#fff;flex:none}.banner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bn-t{position:absolute;inset:0;display:flex;transition:transform .7s cubic-bezier(.6,0,.2,1)}.banner .bn-t img{position:static;flex:0 0 100%;min-width:0}.banner .bn-s{position:absolute;top:50%;margin-top:-22px;z-index:2;width:44px;height:44px;padding:0 0 4px;border:0;border-radius:50%;background:rgba(255,255,255,.9);color:#111;font-size:28px;line-height:1}.banner .bn-s:hover{background:var(--sinal);color:var(--onsinal)}.banner.varias .bn-c{padding-left:72px;padding-right:72px}.banner:after{content:'';position:absolute;inset:0;background:#000;opacity:var(--esc)}"
+".bn-c{position:relative;z-index:1;display:flex;flex-direction:column;width:100%;padding:clamp(20px,4vw,48px);gap:10px}.bn-c h2{margin:0;font:var(--dw) clamp(2.2rem,6vw,4.5rem)/.95 var(--disp);text-transform:var(--caps)}.bn-c p{margin:0;max-width:46ch;font-size:1.05rem}.bn-b{padding:12px 24px;background:var(--sinal);color:var(--onsinal);text-decoration:none;font-weight:600;transition:transform .2s}.bn-b:hover{transform:translateY(-3px)}"
+".anima .banner img{animation:zoom 1.6s cubic-bezier(.2,.8,.2,1) both}.anima .bn-c>*{animation:subir .7s .15s both}.anima.troca .detalhe{animation:subir .45s both}.anima .cx.on .cx-p{animation:desliza .35s cubic-bezier(.2,.8,.2,1)}.anima .cx.on .cx-ov{animation:surge .35s}.anima .drop.aberto .menu{animation:subir .2s}.anima .foto img{animation:surge .5s}.previa .banner img,.previa .bn-c>*{animation:none!important}button{transition:background-color .2s,border-color .2s,color .2s,transform .15s}button:active{transform:scale(.96)}html{scroll-behavior:smooth}"
+"@media(max-width:480px){.topo{gap:8px}.topo nav{gap:10px}.topo nav a,.cx-btn{font-size:.85rem}.marca{font-size:1.15rem;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}"
+"@keyframes zoom{from{transform:scale(1.12)}}@keyframes desliza{from{transform:translateX(100%)}}@keyframes surge{from{opacity:0}}"
+"@media(min-width:761px){.f-top .loja{grid-template-columns:1fr}.f-top .filtro{position:static;display:flex;gap:12px;align-items:center}.f-top .filtro h3,.f-top .limpar{margin:0}.f-right .loja{grid-template-columns:minmax(0,1fr) 150px}.f-right .filtro{order:2}}";
document.head.appendChild(css);

/* ===== CORES E LETRAS (vitrine e painel) ===== */
var FONTES=[["","Do tema"],["Big Shoulders Display","Rua",":wght@700;800"],["Playfair Display","Elegante",":wght@600;700"],["Manrope","Moderna",":wght@400;700"],["Fraunces","Clássica",":wght@400;700"],["Poppins","Redonda",":wght@400;700"],["Montserrat","Limpa",":wght@400;700"],["Space Grotesk","Tech",":wght@400;700"],["Oswald","Forte",":wght@400;700"],["Bebas Neue","Impacto",""],["Lora","Revista",":wght@400;700"],["Pacifico","Manuscrita",""]];
function fonte(n){var f=FONTES.filter(function(x){return x[0]===n})[0];if(!n||!f||document.querySelector('link[data-f="'+n+'"]'))return;var l=el("link");l.rel="stylesheet";l.dataset.f=n;l.href="https://fonts.googleapis.com/css2?family="+n.replace(/ /g,"+")+f[2]+"&display=swap";document.head.appendChild(l)}
function contraste(c){return c&&(parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.59+parseInt(c.slice(5),16)*.11>150?"#111111":"#ffffff")}
function cores(c){
 c=c||{};var r=document.documentElement,a=hexa(c.cor),b=hexa(c.cor2),bg=hexa(c.bg),ink=hexa(c.ink);
 function v(n,x){if(x)r.style.setProperty(n,x);else r.style.removeProperty(n)}
 v("--sinal",a);v("--atx",a);v("--ouro",a);v("--onsinal",contraste(a));
 v("--cor2",b);v("--cor2tx",contraste(b));v("--side",b);v("--sidetx",contraste(b));
 v("--bg",bg);v("--ink",ink);
 [["--card",96],["--field",96],["--papel",92],["--linha",86],["--mut",45]].forEach(function(m){v(m[0],(bg||ink)&&"color-mix(in srgb,var(--bg) "+m[1]+"%,var(--ink))")});
 fonte(c.fonte);fonte(c.fonteTexto);v("--disp",c.fonte&&"'"+c.fonte+"',sans-serif");v("--corpo",c.fonteTexto&&"'"+c.fonteTexto+"',sans-serif");
}

/* ===== VITRINE ===== */
function vitrine(){
 var app=document.getElementById("app");if(!app)return;
 var q=new URLSearchParams(location.search),previa=q.get("previa")&&parent!==window,cfg=junta(),obs,giro,at=0,tela=matchMedia("(max-width:760px)"),previaCel=null;
 function noCel(){return previaCel===null?tela.matches:previaCel}
 if(tela.addEventListener)tela.addEventListener("change",function(){monta()});
 function monta(){
  obs.disconnect();
  var vazio=/Nenhum produto cadastrado/.test(app.textContent);
  if(vazio&&previa){
   app.innerHTML='<div class="intro"><h1></h1></div><div class="abas"><button class="aba ativo">Todos</button><button class="aba">Categoria</button></div><div class="loja"><aside class="filtro"><h3>Tamanho</h3><div class="tams"><button>P</button><button>M</button><button>G</button></div></aside><div><p class="conta">Produtos de exemplo, só aparecem na prévia</p><div class="grade">'+[1,2,3,4].map(function(n){return '<div class="card"><div class="foto"></div><h2>Produto '+n+'</h2><p>R$ 99,90</p></div>'}).join("")+'</div></div></div>';
   app.querySelector("h1").textContent=window.LOJA||"";
  }
  clearInterval(giro);var velho=app.querySelector(".banner"),intro=app.querySelector(".intro"),b=noCel()&&cfg.bc||cfg.b;
  if(velho)velho.remove();
  if((intro||vazio)&&b.on){
   var bn=el("section","banner"),c=el("div","bn-c");
   bn.style.setProperty("--bh",(+b.h||360)+"px");bn.style.setProperty("--esc",(+b.escuro||0)/100);
   var fs=b.imgs.filter(function(u){return /^https:\/\//.test(u)}),tr=el("div","bn-t");
   fs.forEach(function(u){var im=el("img");im.src=u;im.alt="";im.style.objectFit=b.fit;im.style.objectPosition="50% "+(+b.foco)+"%";tr.appendChild(im)});
   bn.appendChild(tr);
   if(fs.length>1){
    var vai=function(n){at=(n+fs.length)%fs.length;tr.style.transform="translateX(-"+at*100+"%)"};
    var liga=function(){clearInterval(giro);giro=setInterval(function(){vai(at+1)},(+b.tempo||5)*1000)};
    [["‹",-1,"Foto anterior"],["›",1,"Próxima foto"]].forEach(function(x){var s=el("button","bn-s",x[0]);s.type="button";s.setAttribute("aria-label",x[2]);s.style[x[1]<0?"left":"right"]="12px";s.onclick=function(){vai(at+x[1]);liga()};bn.appendChild(s)});
    var x0=null;bn.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});bn.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){vai(at+(dx<0?1:-1));liga()}},{passive:true});
    bn.classList.add("varias");vai(at);liga();
   }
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
  cfg=junta(c);window.VISUAL=cfg;document.dispatchEvent(new Event("visual"));cores(cfg);var r=document.documentElement;
  function v(n,x){if(x)r.style.setProperty(n,x);else r.style.removeProperty(n)}
  v("--talin",cfg.tAlin);v("--col",(+cfg.col||210)+"px");v("--fr",cfg.foto);v("--raio",(+cfg.raio||0)+"px");
  var cl=document.body.classList;cl.toggle("anima",!!cfg.anim);cl.toggle("previa",!!previa);cl.toggle("f-top",cfg.filtro==="top");cl.toggle("f-right",cfg.filtro==="right");
  var av=document.querySelector(".aviso");
  if(av){if(av._o==null)av._o=av.innerHTML;else if(!cfg.aviso&&av.innerHTML!==av._o)av.innerHTML=av._o;av.style.display=cfg.avisoOn?"":"none";
   if(cfg.aviso){var fita=el("div","fita"),p=cfg.aviso.split("·");for(var i=0;i<16;i++)p.forEach(function(t){if(t.trim())fita.appendChild(el("span","",t.trim()))});av.innerHTML="";av.appendChild(fita);av.setAttribute("aria-label",cfg.aviso)}}
  monta();
 }
 obs=new MutationObserver(monta);
 aplica();
 addEventListener("hashchange",function(){var c=document.body.classList;c.add("troca");setTimeout(function(){c.remove("troca")},500)});
 if(previa){addEventListener("message",function(e){if(e.origin===location.origin&&e.data&&e.data.visual){previaCel=!!e.data.cel;aplica(e.data.visual)}});parent.postMessage("previa-pronta",location.origin);return}
 var slug=(window.SLUG_URL||window.LOJA_PADRAO||"").toLowerCase();
 fetch(SUPABASE_URL+"/rest/v1/rpc/visual_publico",{method:"POST",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_slug:slug})})
 .then(function(r){return r.ok?r.json():null}).then(function(c){if(c)aplica(c)}).catch(function(){});
}

/* ===== FOTOS: reduz antes de enviar, então pode escolher foto grande ===== */
var MAXMB=30;
window.reduz=async function(f,max){
 if(f.size>MAXMB*1e6)throw new Error("grande");
 if(/gif|svg/.test(f.type))return f;
 try{var im=await createImageBitmap(f),k=Math.min(1,(max||2400)/Math.max(im.width,im.height)),c=document.createElement("canvas");
  c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);
  var b=await new Promise(function(r){c.toBlob(r,"image/webp",.88)});
  return b&&b.type==="image/webp"&&b.size<f.size?new File([b],f.name.replace(/\.\w+$/,"")+".webp",{type:b.type}):f}
 catch(e){return f}
};
/* troca todo "Choose file" do painel por um botão de adicionar foto */
function botoes(){
 document.querySelectorAll('input[type=file]:not([data-up])').forEach(function(i){
  i.dataset.up=1;var z=el("label","up"),t=el("span","up-t","Adicionar foto"),s=el("small","",(i.multiple?"Toque ou arraste várias fotos":"Toque ou arraste uma foto")+" · até "+MAXMB+" MB");
  i.parentNode.insertBefore(z,i);z.append(el("b","","+"),t,s,i);
  i.addEventListener("change",function(){if(!i.multiple){var a=i.files[0];t.textContent=a?a.name:"Adicionar foto";z.style.setProperty("--mini",a?"url("+URL.createObjectURL(a)+")":"none");z.classList.toggle("tem",!!a)}});
 });
}
var CHAVES=["cor","cor2","bg","ink","fonte","fonteTexto"],aplicado=null;
var MODELOS=[["Preto e Dourado","#d4af37","#000000","#0f0e0c","#f5efe0","Playfair Display","Manrope"],["Minimalista","#111111","#111111","#ffffff","#161616","Montserrat","Montserrat"],["Neon","#00e5ff","#7b2ff7","#0b0b16","#eef0ff","Space Grotesk","Space Grotesk"],["Boutique","#c2607a","#4a2233","#fff6f4","#3a1f2b","Lora","Poppins"],["Esportivo","#ff5a1f","#10233f","#f4f6f8","#10233f","Bebas Neue","Poppins"],["Natural","#8a9a5b","#3f4a2e","#f6f3ea","#2b2f22","Fraunces","Manrope"]];
function meuTema(){
 var lista=document.getElementById("temas"),l=LOJAINFO;
 if(!lista||!l){var j=JSON.stringify(l&&l.visual);if(l&&j!==aplicado){aplicado=j;cores(l.visual)}return}
 if(lista.dataset.meu)return;lista.dataset.meu=1;aplicado=null;cores(l.visual);
 var D={},base=temaDe(l.cor||"#c9a24a"),limpar=false;CHAVES.forEach(function(k){D[k]=(l.visual||{})[k]||""});
 var cx=el("div","mt");lista.after(cx);
 cx.innerHTML='<h3>Modelos prontos</h3><div class="mt-m"></div><button type="button" class="sec mt-b">Personalizar do meu jeito</button><div class="mt-e" hidden><div class="mt-c"></div><div class="mt-p"><h4>Nome da sua loja</h4><p>Assim ficam os textos da loja.</p><span class="a">Cor principal</span><span class="b">Cor secundária</span></div></div><button type="button" class="pri mt-s">Salvar meu tema</button><p class="msg" role="status"></p>';
 var msg=cx.querySelector(".msg"),ed=cx.querySelector(".mt-e"),campos=cx.querySelector(".mt-c");
 function mostra(){cores(D);msg.textContent="Prévia. Clique em Salvar meu tema para publicar."}
 function desenha(){campos.innerHTML="";
  [["cor","Cor principal",base.acc],["cor2","Cor secundária",base.ink],["bg","Fundo",base.bg],["ink","Texto",base.ink]].forEach(function(x){var lb=el("label","",x[1]),i=el("input");i.type="color";i.value=D[x[0]]||x[2];i.oninput=function(){D[x[0]]=i.value;mostra()};lb.appendChild(i);campos.appendChild(lb)});
  [["fonte","Letra dos títulos"],["fonteTexto","Letra dos textos"]].forEach(function(x){var lb=el("label","",x[1]),i=el("select");FONTES.forEach(function(f){var o=el("option","",f[0]?f[1]+" ("+f[0]+")":f[1]);o.value=f[0];i.appendChild(o)});i.value=D[x[0]];i.onchange=function(){D[x[0]]=i.value;mostra()};lb.appendChild(i);campos.appendChild(lb)})}
 MODELOS.forEach(function(m){var b=el("button","",m[0]);b.type="button";fonte(m[5]);b.style.cssText="background:"+m[3]+";color:"+m[4]+";font-family:'"+m[5]+"';border-bottom:8px solid "+m[1];b.onclick=function(){CHAVES.forEach(function(k,i){D[k]=m[[1,2,3,4,5,6][i]]});limpar=false;desenha();mostra()};cx.querySelector(".mt-m").appendChild(b)});
 cx.querySelector(".mt-b").onclick=function(){ed.hidden=!ed.hidden};
 function grava(msgOk){var novo=Object.assign({},l.visual,D);return db.from("lojas").update({visual:novo}).eq("id",l.id).select().single().then(function(r){if(r.error){msg.textContent="Não foi possível salvar: "+r.error.message;return}l.visual=LOJAINFO.visual=novo;R=null;msg.textContent=msgOk})}
 cx.querySelector(".mt-s").onclick=function(){limpar=false;grava("Seu tema foi salvo.")};
 lista.addEventListener("click",function(e){var t=e.target.closest(".tm");if(!t)return;CHAVES.forEach(function(k){D[k]=""});base=temaDe(t.dataset.c);limpar=true;cores(D);desenha()});
 var cs=document.getElementById("cs");if(cs)cs.addEventListener("click",function(){if(limpar)grava("Tema salvo.")});
 desenha();
}
function painel(){
 var css=el("style");css.textContent="input[type=color]{-webkit-appearance:auto!important;appearance:auto!important;width:64px;height:38px!important;padding:3px!important;border:1px solid var(--linha)!important;border-radius:10px!important;background:var(--card)!important;cursor:pointer}.mt{margin:6px 0 18px}.mt-m{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:12px}.mt-m button{height:76px;border:1px solid var(--linha);border-radius:14px;font-size:1.05rem;cursor:pointer}.mt-m button:hover{transform:translateY(-3px);box-shadow:0 8px 20px var(--sombra)}.mt .mt-b{width:100%;margin-bottom:12px}.mt-e{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-bottom:12px}.mt-e[hidden]{display:none}.mt-c label{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.mt-c select{width:60%}.mt-c input{width:60px;height:36px;border:0;background:none}.mt-p{background:var(--bg);color:var(--ink);font-family:var(--corpo);border:1px solid var(--linha);border-radius:16px;padding:18px}.mt-p h4{margin:0;font:700 1.8rem var(--disp)}.mt-p span{display:inline-block;margin-right:8px;padding:9px 14px;border-radius:10px}.mt-p .a{background:var(--sinal);color:var(--onsinal)}.mt-p .b{background:var(--cor2,var(--ink));color:var(--cor2tx,var(--bg))}";
 document.head.appendChild(css);new MutationObserver(meuTema).observe(document.body,{childList:true,subtree:true});
 var s=el("style");s.textContent=".up{position:relative;display:flex!important;flex-direction:column;align-items:center;gap:4px;width:100%;margin:8px 0;padding:18px 12px;text-align:center;cursor:pointer;border:1px dashed var(--sinal);border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--sinal) 14%,transparent),transparent 70%);transition:box-shadow .25s,transform .25s}.up:hover,.up:focus-within{box-shadow:0 0 0 3px color-mix(in srgb,var(--sinal) 30%,transparent),0 0 28px color-mix(in srgb,var(--sinal) 45%,transparent);transform:translateY(-2px)}.up b{width:44px;height:44px;border-radius:50%;background:var(--sinal) var(--mini,none) center/cover;color:var(--onsinal);font:300 30px/42px sans-serif}.up.tem b{color:transparent}.up-t{font-weight:700;word-break:break-all}.up small{opacity:.65}.up input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}";
 s.textContent+='.shell{--vidro:linear-gradient(160deg,color-mix(in srgb,var(--card) 96%,var(--sinal)),var(--card) 60%);--borda:color-mix(in srgb,var(--sinal) 22%,var(--linha));--brilho:0 0 0 1px color-mix(in srgb,var(--sinal) 40%,transparent),0 10px 30px color-mix(in srgb,var(--sinal) 22%,transparent)}.shell .main{background-image:radial-gradient(circle at 90% 0,color-mix(in srgb,var(--sinal) 14%,transparent),transparent 45%),linear-gradient(color-mix(in srgb,var(--ink) 4%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--ink) 4%,transparent) 1px,transparent 1px);background-size:100% 100%,32px 32px,32px 32px}.shell .box,.shell .kpi,.shell .pd,.shell .vr,.shell .it,.shell .lp,.shell .pz-k{background:var(--vidro);border:1px solid var(--borda);border-radius:18px;box-shadow:0 4px 18px var(--sombra);transition:transform .25s,box-shadow .25s,border-color .25s}.shell .box,.shell .kpi,.shell .pd{padding-left:18px;padding-right:18px}.shell .vr,.shell .it,.shell .lp{margin-bottom:8px;padding-left:12px;padding-right:12px}.shell .box:hover,.shell .kpi:hover,.shell .pd:hover,.shell .it:hover,.shell .lp:hover,.shell .pz-k:hover{box-shadow:var(--brilho);border-color:var(--sinal)}.shell .kpi:hover{transform:translateY(-4px)}.shell .it.on,.shell .lp.sel{border-color:var(--sinal);box-shadow:var(--brilho)}.shell .main input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),.shell .main select,.shell .main textarea{border:1px solid var(--borda);border-radius:12px}.shell .main input:focus,.shell .main select:focus,.shell .main textarea:focus{outline:0;border-color:var(--sinal);box-shadow:var(--brilho)}.shell .pri,.shell .sec,.shell .seg button,.shell .step button,.shell .ltam button,.shell .chips span,.shell .bt-ok,.shell .bt-no{border-radius:12px;transition:box-shadow .2s,transform .2s,background-color .2s}.shell .pri:hover,.shell .sec:hover,.shell .seg button:hover{box-shadow:var(--brilho);transform:translateY(-2px)}.shell .pri{background:linear-gradient(120deg,var(--sinal),color-mix(in srgb,var(--sinal) 65%,#7b5cff));border:0}.shell .side .nv{border-radius:12px;transition:transform .2s,background-color .2s,box-shadow .2s}.shell .side .nv:hover{transform:translateX(4px)}.shell .side .nv.on{box-shadow:0 0 22px color-mix(in srgb,var(--sinal) 65%,transparent)}.shell .vend>*,.shell #lista>*{animation:subir .4s both}@keyframes subir{from{opacity:0;transform:translateY(12px)}}@media(prefers-reduced-motion:reduce){.shell *{animation:none!important;transition:none!important}}';
 document.head.appendChild(s);new MutationObserver(botoes).observe(document.body,{childList:true,subtree:true});botoes();
}

/* ===== ABA DO PAINEL ===== */
var R=null,quadro=null,guia=0,cel=false;
function envia(){if(quadro&&quadro.contentWindow)quadro.contentWindow.postMessage({visual:R,cel:cel},location.origin)}
addEventListener("message",function(e){if(e.origin===location.origin&&e.data==="previa-pronta")envia()});
var CSS=".pz{display:grid;grid-template-columns:400px minmax(0,1fr);gap:24px;padding:24px;align-items:start;color:var(--ink)}.pz button{color:var(--ink)}.pz h1{margin:0 0 14px}.pz-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px}.pz button{border:1px solid var(--linha);background:var(--card);border-radius:10px;padding:9px 10px;cursor:pointer}.pz button.on{background:var(--sinal);border-color:var(--sinal);color:var(--onsinal);font-weight:700}.pz-g button{display:flex;flex-direction:column;align-items:center;font-size:.8rem}.pz-g i{font-style:normal;font-size:1.25rem}.pz-k{background:var(--card);border:1px solid var(--linha);border-radius:18px;padding:4px 16px 14px;margin-bottom:12px}.pz-k h3{margin:14px 0 0;font-size:1rem}.pz-f{margin-top:14px}.pz-f>span{display:flex;justify-content:space-between;margin-bottom:6px;font-size:.85rem;font-weight:600}.pz .pz-f input[type=text],.pz .pz-f input[type=url]{width:100%;padding:11px 12px;border:1px solid var(--linha);border-radius:10px}.pz input[type=range]{width:100%;accent-color:var(--sinal)}.pz input[type=color]{width:100%;height:42px;border:0;background:none;cursor:pointer}.pz-s{display:flex;flex-wrap:wrap;gap:6px}.pz-s button{flex:1}.pz-l{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-weight:600;cursor:pointer}.pz .pz-l input{appearance:none;width:46px;height:26px;margin:0;border-radius:20px;background:radial-gradient(circle at 13px 13px,#fff 9px,#999 10px);transition:.2s}.pz .pz-l input:checked{background:radial-gradient(circle at 33px 13px,#fff 9px,var(--sinal) 10px)}.pz-t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.pz-t figure{margin:0}.pz-t img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}.pz-t figure div{display:flex;gap:4px}.pz-t button{flex:1;padding:4px}.pz-t .up{margin:0;padding:8px;aspect-ratio:1;justify-content:center}.pz-t .up small{display:none}.pz-t .up-t{font-size:.75rem}.pz-m{display:flex;align-items:center;gap:6px;margin-top:8px}.pz-m span{flex:1;font-weight:600}.pz-p{position:sticky;bottom:0;padding:12px 0;background:var(--bg);display:flex;flex-wrap:wrap;gap:8px}.pz .pz-p .pub{flex:1;background:var(--sinal);color:var(--onsinal);font-weight:700}.pz-p p{width:100%;margin:0;font-size:.85rem}.pz-v{position:sticky;top:12px;text-align:center}.pz-v iframe{width:100%;height:82vh;margin-top:10px;border:1px solid var(--linha);border-radius:18px;background:#fff;transition:width .35s}.pz-v.cel iframe{width:390px;max-width:100%}@media(max-width:1000px){.pz{grid-template-columns:1fr}.pz-v{position:static}}";
window.personalizarUI=function(){
 var m=document.getElementById("main"),l=LOJAINFO;
 if(!l){m.textContent="Seu login ainda não está ligado a nenhuma loja.";return}
 if(!R)R=junta(l.visual);var TP=function(){R.tipo=(l.visual||{}).tipo;R.taxa=(l.visual||{}).taxa;R.categorias=(l.visual||{}).categorias};TP();
 m.innerHTML='<style>'+CSS+'</style><div class="pz"><div><h1>Personalizar loja</h1><div class="pz-g"></div><div id="pzc"></div><div class="pz-p"><button class="pub" id="pzs" type="button">Publicar mudanças</button><button id="pzr" type="button">Voltar ao original</button><p id="pzm" role="status"></p></div></div><div class="pz-v'+(cel?" cel":"")+'"><div class="pz-s"><button type="button" data-d="">Computador</button><button type="button" data-d="1">Celular</button></div><iframe title="Prévia da loja" src="/'+encodeURIComponent(l.slug)+'?previa=1"></iframe></div></div>';
 quadro=m.querySelector("iframe");
 var box=m.querySelector("#pzc"),msg=m.querySelector("#pzm"),abas=m.querySelector(".pz-g"),g;
 function mudou(){msg.textContent="Mudanças ainda não publicadas.";envia()}
 function botao(txt,fn,on,nome){var b=el("button",on?"on":"",txt);b.type="button";if(nome)b.setAttribute("aria-label",nome);b.onclick=fn;return b}
 m.querySelectorAll("[data-d]").forEach(function(b){b.classList.toggle("on",!!b.dataset.d===cel);b.onclick=function(){cel=!!b.dataset.d;m.querySelector(".pz-v").classList.toggle("cel",cel);m.querySelectorAll("[data-d]").forEach(function(x){x.classList.toggle("on",x===b)});desenha();envia()}});
 function cartao(t){g=el("section","pz-k");g.appendChild(el("h3","",t));box.appendChild(g)}
 function liga(obj,k,v){obj[k]=v;if((obj===R.b||obj===R.bc)&&k!=="on")obj.on=true;mudou()}
 function chave(nome,obj,k){var lb=el("label","pz-l",nome),i=el("input");i.type="checkbox";i.checked=obj[k];i.onchange=function(){liga(obj,k,i.checked)};lb.appendChild(i);g.appendChild(lb)}
 function campo(nome,obj,k,tipo,x){
  var d=el("div","pz-f"),t=el("span","",nome);d.appendChild(t);g.appendChild(d);
  if(tipo==="op"){var s=el("div","pz-s");x.forEach(function(o){s.appendChild(botao(o[1],function(){liga(obj,k,o[0]);[].forEach.call(s.children,function(c){c.classList.toggle("on",c===this)},this)},obj[k]===o[0]))});d.appendChild(s);return}
  var i=el("input"),n=el("em");i.type=tipo;i.setAttribute("aria-label",nome);if(tipo==="range"){i.min=x[0];i.max=x[1];t.appendChild(n)}
  i.value=tipo==="color"?obj[k]||x:obj[k];n.textContent=i.value;
  i.oninput=function(){n.textContent=i.value;liga(obj,k,tipo==="range"?+i.value:i.value)};d.appendChild(i);
 }
 function fotos(){
  var b=cel&&R.bc||R.b,t=el("div","pz-t");g.appendChild(t);
  b.imgs.forEach(function(u,i){var f=el("figure"),im=el("img"),a=el("div");im.src=u;im.alt="Foto "+(i+1);
   function troca(j){b.imgs.splice(i,1);if(j!=null)b.imgs.splice(j,0,u);desenha();mudou()}
   var e=botao("◀",function(){troca(i-1)},0,"Mover para antes"),d=botao("▶",function(){troca(i+1)},0,"Mover para depois");e.disabled=!i;d.disabled=i===b.imgs.length-1;
   a.append(e,botao("✕",function(){troca()},0,"Remover foto"),d);f.append(im,a);t.appendChild(f)});
  var i=el("input");i.type="file";i.accept="image/*";i.multiple=true;var w=el("div");w.appendChild(i);t.appendChild(w);
  i.onchange=async function(){var lista=[].slice.call(i.files),erros=0;
   for(var n=0;n<lista.length;n++){msg.textContent="Enviando foto "+(n+1)+" de "+lista.length+"...";
    try{var a=await reduz(lista[n]),p="banners/"+l.id+"-"+Date.now()+"-"+a.name.replace(/[^a-zA-Z0-9.]/g,"_"),u=await db.storage.from("fotos").upload(p,a);if(u.error)throw u.error;b.imgs.push(db.storage.from("fotos").getPublicUrl(p).data.publicUrl);b.on=true}catch(e){erros++}}
   desenha();mudou();if(erros)msg.textContent=erros+" foto(s) não foram enviadas. Confira se têm até "+MAXMB+" MB.";};
 }
 var H=[["left","Esquerda"],["center","Centro"],["right","Direita"]];
 var GUIAS=[["🖼️","Banner",function(){var b=R.b;
   if(cel){
    cartao("Banner do celular");
    g.appendChild(el("p","",R.bc?"O celular tem um banner próprio. O que você mudar aqui não altera o computador.":"O celular está usando o mesmo banner do computador."));
    g.appendChild(botao(R.bc?"Voltar a usar o do computador":"Fazer um banner só para o celular",function(){
     if(R.bc){if(!confirm("Apagar o banner do celular e usar o do computador?"))return;R.bc=null}
     else{R.bc=Object.assign({},R.b,{imgs:R.b.imgs.slice(),h:220})}
     desenha();mudou()}));
    if(!R.bc)return;b=R.bc;
   }else{cartao("Banner do computador");g.appendChild(el("p","","Para mudar o do celular, toque em Celular acima da prévia."))}
   cartao("Fotos do banner");chave("Mostrar banner",b,"on");fotos();campo("Passar sozinho a cada (segundos)",b,"tempo","range",[2,15]);
   cartao("Texto e botão");campo("Título",b,"t","text");campo("Frase",b,"s","text");campo("Texto do botão",b,"btn","text");campo("Link do botão",b,"link","url");campo("Posição na horizontal",b,"pos","op",H);campo("Posição na vertical",b,"v","op",[["flex-start","Em cima"],["center","Meio"],["flex-end","Embaixo"]]);
   cartao("Ajuste da imagem");campo("Altura do banner",b,"h","range",[180,720]);campo("Como a foto aparece",b,"fit","op",[["cover","Preencher"],["contain","Inteira"]]);campo("Enquadramento",b,"foco","range",[0,100]);campo("Escurecer",b,"escuro","range",[0,80])}],
  ["↕️","Posições",function(){cartao("Ordem na página");
   R.ordem.forEach(function(k,i){var d=el("div","pz-m");d.appendChild(el("span","",NOMES[k]));[["↑",-1],["↓",1]].forEach(function(s){var bt=botao(s[0],function(){R.ordem[i]=R.ordem[i+s[1]];R.ordem[i+s[1]]=k;desenha();mudou()},0,NOMES[k]+(s[1]<0?" para cima":" para baixo"));bt.disabled=!R.ordem[i+s[1]];d.appendChild(bt)});g.appendChild(d)});
   cartao("Alinhamento");campo("Filtro de tamanho",R,"filtro","op",[["left","Esquerda"],["top","Em cima"],["right","Direita"]]);chave("Mostrar nome da loja",R,"titulo");campo("Nome da loja",R,"tAlin","op",H)}],
  ["🎨","Cores",function(){var t=temaDe(l.cor||"#c9a24a");cartao("Cores");campo("Destaque",R,"cor","color",t.acc);campo("Fundo",R,"bg","color",t.bg);campo("Texto",R,"ink","color",t.ink);campo("Cor secundária",R,"cor2","color",t.ink);
   cartao("Letras");campo("Títulos",R,"fonte","op",FONTES);campo("Textos",R,"fonteTexto","op",FONTES)}],
  ["✨","Detalhes",function(){cartao("Produtos");campo("Tamanho dos cards",R,"col","range",[150,340]);campo("Formato da foto",R,"foto","op",[["4/5","Retrato"],["1/1","Quadrada"],["3/4","Alta"]]);campo("Cantos arredondados",R,"raio","range",[0,24]);
   cartao("Faixa do topo e movimento");chave("Mostrar faixa",R,"avisoOn");campo("Texto da faixa (separe com ·)",R,"aviso","text");chave("Animações",R,"anim")}]];
 function desenha(){
  abas.innerHTML="";box.innerHTML="";
  GUIAS.forEach(function(x,n){var b=botao("",function(){guia=n;desenha()},n===guia);b.append(x[1]);abas.appendChild(b)});
  GUIAS[guia][2]();
 }
 desenha();
 m.querySelector("#pzr").onclick=function(){R=junta();TP();desenha();quadro.src=quadro.src;msg.textContent="Original restaurado na prévia. Publique para confirmar."};
 m.querySelector("#pzs").onclick=async function(){msg.textContent="Publicando...";var r=await db.from("lojas").update({visual:R}).eq("id",l.id).select().single();
  if(r.error){msg.textContent="Não foi possível publicar: "+r.error.message;return}
  LOJAINFO=r.data;msg.textContent="Mudanças publicadas."};
};
document.addEventListener("DOMContentLoaded",/^\/admin/.test(location.pathname)?painel:vitrine);
})();
