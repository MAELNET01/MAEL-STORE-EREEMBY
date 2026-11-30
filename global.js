(() => {
  "use strict";
  const show = () => {
    if (new URLSearchParams(location.search).get("mael-theme-test") !== "1") return;
    if (document.getElementById("mael-theme-test")) return;
    const badge = document.createElement("div");
    badge.id = "mael-theme-test";
    badge.setAttribute("role", "status");
    Object.assign(badge.style, {
      position: "fixed", bottom: "12px", left: "12px", zIndex: "2147483647",
      padding: "10px 14px", borderRadius: "8px", font: "14px system-ui",
      background: "#222", color: "#fff", pointerEvents: "none"
    });
    const check = () => {
      const css = getComputedStyle(document.documentElement).getPropertyValue("--mael-theme-test").trim();
      badge.textContent = "GitHub JS OK | CSS " + (css === "conectado" ? "OK" : "pendente");
    };
    document.body.appendChild(badge);
    check();
    window.addEventListener("load", check, { once: true });
    setTimeout(check, 1500);
    setTimeout(check, 5000);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show, { once: true });
  else show();
})();




/* V25: reference storefront sections, real native product metadata and actions. */
(() => {
  "use strict";
  if (window.__maelThemeV44) return;
  window.__maelThemeV44 = true;
  const root=document.documentElement;
  const isPreview=()=>location.hostname==="88u23u8ifj.erbystores.com" &&
    location.pathname==="/";
  const findSearch=()=>[...document.querySelectorAll('input[type="search"],input[placeholder*="Pesquisar" i],input[placeholder*="Buscar" i]')].find(el=>!el.closest("#mael-preview-home"));
  const findCatalog=()=>document.getElementById("COMPONENT_PRODUCTS_CARDS")||document.getElementById("mael-native-products");
  const findCategories=()=>document.getElementById("COMPONENT_CATEGORYS_CARDS_ALL")||document.getElementById("mael-native-categories");
  function navigate(kind){
    if(kind==="delivery"){document.getElementById("mael-v22-delivery")?.scrollIntoView({block:"start"});return;}
    if(kind==="offers"){const offer=document.getElementById("mael-v21-offers")||document.querySelector(".mael-v18-offer");if(offer){offer.scrollIntoView({block:"center",behavior:"auto"});return;}}
    const target=kind==="categories"?findCategories():findCatalog();
    if(target && target.getClientRects().length && (target.textContent.trim() || target.querySelector("a,img,button"))){
      target.scrollIntoView({block:"start",behavior:"auto"});return;
    }
    // Old working storefront used /category for the native catalog.
    // Prefer a native link on the current store, then the same-origin legacy route.
    const nativeLink=[...document.querySelectorAll('a[href]')].find(a=>{
      if(a.closest("#mael-preview-home"))return false;
      try{const u=new URL(a.getAttribute("href"),location.origin);return u.origin===location.origin&&u.pathname.replace(/\/$/,"")==="/category";}catch{return false;}
    });
    if(nativeLink){nativeLink.click();return;}
    location.assign("/category");
  }
  function make(){
    const el=document.createElement("section");
    el.id="mael-preview-home";el.setAttribute("aria-label","Catálogo");
    el.innerHTML=`

      <div class="mael-v33-chrome">
        <div class="mael-v33-top w-full ed-navy-surface border-b border-[#1E3A52]/80 text-white py-1.5 px-3 sm:px-4 text-[11px]"><div class="mael-v33-top-inner max-w-[1440px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar"><div class="flex items-center gap-2 shrink-0 py-0.5"><span class="mael-v33-top-icon w-5 h-5 rounded-md bg-[#0F253A] border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></svg></span><span class="font-titleFont font-bold text-white tracking-tight">Produtos digitais</span></div><div class="flex items-center gap-2 shrink-0 py-0.5"><span class="mael-v33-top-icon w-5 h-5 rounded-md bg-[#0F253A] border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span><span class="font-titleFont font-bold text-white tracking-tight">Formas de pagamento</span></div><div class="flex items-center gap-2 shrink-0 py-0.5"><span class="mael-v33-top-icon w-5 h-5 rounded-md bg-[#0F253A] border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/></svg></span><span class="font-titleFont font-bold text-white tracking-tight">Entrega digital</span></div><div class="flex items-center gap-2 shrink-0 py-0.5"><span class="mael-v33-top-icon w-5 h-5 rounded-md bg-[#0F253A] border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14v4a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2Zm18 0v4a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2Z"/></svg></span><span class="font-titleFont font-bold text-white tracking-tight">Atendimento</span></div></div></div>
        <div class="mael-v33-main w-full h-20 bg-white/95 border-b border-[#DCE8F2] backdrop-blur-md transition-all"><div class="mael-v33-main-inner h-full px-4 max-w-[1440px] mx-auto flex items-center justify-between">
          <button class="mael-v33-brand flex items-center gap-3 group cursor-pointer text-left" type="button" data-go="top"><span class="mael-v33-logo w-11 h-11 rounded-xl object-cover border border-[#DCE8F2] shadow-xs bg-[#081420] shrink-0">M</span><span class="flex flex-col"><span class="mael-v33-wordmark font-titleFont font-extrabold text-lg sm:text-xl tracking-tight text-[#0B1728] leading-none">MAEL <span class="ed-brand-text-gradient font-extrabold">STORE</span></span><span class="text-[10px] font-medium text-[#475E73] tracking-widest uppercase mt-1">Produtos digitais</span></span></button>
          <nav class="mael-nav flex items-center gap-1" aria-label="Navegação Principal"><button type="button" data-go="top" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-bold text-[#0B1728] bg-[#E8F4FB]">Início<span class="absolute bottom-0 left-4 right-4 h-0.5 ed-accent-bar rounded-full"></span></button><button type="button" data-go="products" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-medium text-[#475E73] hover:text-[#0B1728] hover:bg-[#F2F7FB]">Loja</button><button type="button" data-go="offers" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-medium text-[#475E73] hover:text-[#0B1728] hover:bg-[#F2F7FB]">Ofertas</button><button type="button" data-go="orders" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-medium text-[#475E73] hover:text-[#0B1728] hover:bg-[#F2F7FB]">Meus Pedidos</button><button type="button" data-go="delivery" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-medium text-[#475E73] hover:text-[#0B1728] hover:bg-[#F2F7FB]">Como Funciona</button><button type="button" data-go="contact" class="mael-v33-nav-link px-5 py-2 text-sm font-titleFont transition-all rounded-full cursor-pointer relative font-medium text-[#475E73] hover:text-[#0B1728] hover:bg-[#F2F7FB]">Contato</button></nav>
        </div></div>
        <div class="mael-v33-tools w-full bg-[#F2F7FB]/95 border-b border-[#DCE8F2] backdrop-blur-md"><div class="mael-v33-tools-inner max-w-[1440px] mx-auto px-4">
          <div class="mael-v33-category relative"><button type="button" class="mael-v33-category-button w-full flex items-center justify-between gap-2.5 px-4 bg-white border border-[#DCE8F2] rounded-xl text-[#0B1728] font-semibold font-titleFont text-sm shadow-xs cursor-pointer" aria-expanded="false"><span class="flex items-center gap-2"><span class="mael-v33-blue"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 17h16M8 4v6m8 4v6"/></svg></span>Comprar por Categoria</span><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="mael-v33-category-list" hidden></div></div>
          <form class="mael-v33-search relative w-full bg-white border border-[#DCE8F2] rounded-xl flex items-center justify-between px-4 shadow-xs"><span class="mael-v33-blue"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></span><input aria-label="Pesquisar produtos na loja" class="flex-1 h-full px-3 outline-none text-sm text-[#0B1728] placeholder:text-slate-400 bg-transparent" placeholder="Pesquisar produtos, palavras-chave..." type="search"/></form>
          <div class="mael-v33-actions flex items-center gap-5 justify-end shrink-0"><button type="button" data-native="account" class="mael-v33-account flex items-center gap-2 px-3 py-2 text-sm text-[#0B1728] font-semibold rounded-lg cursor-pointer"><span class="mael-v33-user-icon w-8 h-8 rounded-full ed-cta-gradient text-white flex items-center justify-center"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M5 21v-3a7 7 0 0 1 14 0v3"/></svg></span><span>Minha Conta</span><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><button type="button" data-native="cart" class="mael-v33-cart flex items-center gap-2 bg-[#0B1728] text-white px-4 py-2.5 rounded-xl transition-colors duration-300 shadow-xs cursor-pointer"><span class="mael-v33-cyan"><svg class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg></span><span>Carrinho</span><span class="mael-v33-cart-count ed-accent-bar" hidden></span></button></div>
        </div></div>
      </div>
      <section class="hero w-full relative overflow-hidden bg-[#06121E] border-b border-[#143047]" aria-label="Produtos digitais">
        <div class="mael-original-overlay" aria-hidden="true"></div><div class="mael-original-glow" aria-hidden="true"></div><div class="mael-original-accent" aria-hidden="true"></div>
        <div class="mael-v31-hero-shell relative w-full max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-6"><div class="glass ed-hero-liquid-panel relative w-full max-w-[820px] mx-auto rounded-[24px] sm:rounded-[28px] px-4 sm:px-6 pt-5 pb-4 text-white"><div class="mael-original-heading max-w-2xl mx-auto text-center z-10"><span class="mael-v26-tag ed-hero-pill-glass inline-block text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-2 border">MAEL STORE • PRODUTOS DIGITAIS</span><h1 class="text-2xl sm:text-3xl lg:text-[34px] font-bold font-titleFont leading-tight mb-2 tracking-tight text-white drop-shadow-[0_2px_12px_rgba(4,12,22,0.45)]">Explore nosso catálogo digital</h1><p class="mael-v26-subtitle text-white/95 text-xs sm:text-sm mb-3.5 leading-relaxed font-bodyFont max-w-xl mx-auto drop-shadow-[0_1px_6px_rgba(4,12,22,0.4)]">Confira os produtos, preços e condições disponíveis na loja.</p><div class="mael-v26-controls flex items-center justify-center gap-2.5 flex-wrap"><button class="cta px-4 sm:px-5 py-2.5 ed-cta-gradient text-white font-bold font-titleFont text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-lg border border-white/25 flex items-center gap-2 group cursor-pointer" type="button" data-go="products">Explorar Catálogo Completo <span aria-hidden="true">→</span></button><button class="mael-v22-secondary ed-hero-pill-glass px-4 sm:px-5 py-2.5 border text-white font-bold font-titleFont text-xs sm:text-sm rounded-xl hover:bg-white/20 hover:border-white/50 transition-all duration-300 cursor-pointer" type="button" data-go="delivery">Como Funciona a Entrega</button><button class="mael-v22-secondary mael-v25-pause ed-coverflow-control ed-hero-pill-glass inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border hover:bg-white/20 hover:border-white/45 text-xs font-semibold font-titleFont transition-colors cursor-pointer" type="button" data-go="pause" aria-pressed="false">Ⅱ Pausar</button></div></div></div></div>
      </section>`;
    setupMobileChrome(el);
    el.addEventListener("click",ev=>{
      const b=ev.target.closest("button[data-go]");if(!b)return;
      if(b.dataset.go==="pause"){manualPause=!manualPause;b.setAttribute("aria-pressed",String(manualPause));b.textContent=manualPause?"▶ Retomar":"Ⅱ Pausar";schedule();return;}
      if(b.dataset.go==="top"){window.scrollTo({top:0});return;}navigate(b.dataset.go);
    });
    return el;
  }
  // Derive highlights exclusively from product links rendered by Ereemby.
  // The real catalog is left intact; checkout always uses the original URL.
  let slides=[],active=0,signature="",timer=null,paused=false,touchX=null;
  let manualPause=false;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let feed=null,feedLoading=false,feedState="aguardando";
  async function loadHighlights(){
    if(feedLoading)return;
    feedLoading=true;
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch("https://raw.githubusercontent.com/MAELNET01/MAEL-STORE-EREEMBY/main/carousel-products.json?t="+Math.floor(Date.now()/300000),{cache:"no-store",credentials:"omit",signal:controller.signal});
      if(!response.ok)throw Error("HTTP "+response.status);
      const data=await response.json();
      const stamp=Date.parse(data.updated_at);
      if(!Number.isFinite(stamp)||Date.now()-stamp>3*3600000||stamp>Date.now()+300000||!Array.isArray(data.products))throw Error("Feed expirado ou invalido");
      feed=data.products.filter(p=>{
        if(!p||typeof p.name!=="string"||!p.name.trim()||/^\s*\[TESTE\]/i.test(p.name)||(p.image!==null&&typeof p.image!=="string")||typeof p.href!=="string")return false;
        try{const image=p.image?new URL(p.image):null,link=new URL(p.href,location.origin);return (!image||(image.protocol==="https:"&&!image.username&&!image.password))&&link.origin===location.origin&&/^\/product\/[^/]+\/?$/.test(link.pathname)&&!link.search&&!link.hash;}catch{return false;}
      }).slice(0,8).map(p=>({name:p.name.slice(0,160),image:p.image,href:new URL(p.href,location.origin).href,price:""}));
      feedState="API: "+feed.length;
    }catch(e){feed=null;feedState="API indisponivel";}
    finally{clearTimeout(timeout);feedLoading=false;sync();}
  }
  function imageFor(img){
    // Prefer lazy-loading attributes over a temporary placeholder src.
    const values=[img.getAttribute("data-src"),img.getAttribute("data-lazy-src"),img.getAttribute("data-original"),img.getAttribute("data-url"),img.getAttribute("data-image"),img.currentSrc,img.getAttribute("src")];
    for(const list of [img.getAttribute("data-srcset"),img.getAttribute("srcset"),...Array.from(img.closest("picture")?.querySelectorAll("source")||[]).flatMap(el=>[el.getAttribute("data-srcset"),el.getAttribute("srcset")])]){
      if(list)for(const entry of list.split(",").reverse())values.push(entry.trim().split(/\s+/)[0]);
    }
    for(const raw of values){
      if(!raw||!raw.trim()||/^(data:|blob:|javascript:)/i.test(raw)||/(?:placeholder|no[-_]?image|default[-_]?image|skeleton|spacer)(?:[./_-]|$)/i.test(raw))continue;
      try{
        const u=new URL(raw,location.origin);
        if(u.protocol==="https:"&&!u.username&&!u.password)return u.href;
      }catch{}
    }
    return "";
  }

  function collectNativeProducts(){
    const records=new Map();
    const area=document.getElementById("mael-native-products")||document.querySelector(".sc-bce61202-0")||document;
    const candidates=[...new Set([...area.querySelectorAll("a[href]"),...document.querySelectorAll("a[href]")])];
    const productPath=/^\/(?:product|produto|products|produtos)\/[^/]+(?:\/[^/]+)?\/?$/i;
    const ignored="#mael-preview-home,#mael-v21-offers,#mael-v25-highlights,[data-mael-v36-mirror],[data-mael-card-extra],header,footer,nav,[role='dialog']";
    function productURL(link){
      try{const u=new URL(link.getAttribute("href"),location.origin);return u.origin===location.origin&&productPath.test(u.pathname)?u:null;}catch{return null;}
    }
    for(const link of candidates){
      if(link.closest(ignored))continue;
      const url=productURL(link);
      if(!url)continue;
      const key=url.pathname.replace(/\/$/,"");
      if(records.has(key))continue;
      // Use the nearest native wrapper, but never a container mixing different products.
      let card=link;
      for(let i=0;i<5;i++){
        if(card.querySelector("img")&&card.querySelector("h2,h3,h4,[data-product-name]"))break;
        const parent=card.parentElement;
        if(!parent||parent===document.body||parent.matches("main,header,footer,nav"))break;
        const urls=new Set([...parent.querySelectorAll("a[href]")].map(productURL).filter(Boolean).map(u=>u.pathname.replace(/\/$/,"")));
        if(urls.size!==1||!urls.has(key))break;
        card=parent;
      }
      const img=card.querySelector("img")||link.querySelector("img");
      if(!img)continue;
      const title=card.querySelector("h2,h3,h4,[data-product-name]");
      const name=(title?.textContent||img.getAttribute("alt")||link.getAttribute("aria-label")||link.textContent||"").trim();
      const image=imageFor(img);
      if(!name||!image||/^\s*\[TESTE\]/i.test(name))continue;
      const price=(card.innerText||"").match(/R\$\s*[\d.]+,\d{2}/g);
      records.set(key,{name:name.slice(0,160),image,href:url.href,price:price&&new Set(price).size===1?price[0]:""});
      if(records.size>=100)break;
    }
    return [...records.values()];
  }
  // Same-origin native product links are the only permitted match.
  // Local session cache allows images seen in the catalog to be reused on the Home.
  const imageCacheKey="mael-native-images-v17";
  function localImages(){
    try{
      const data=JSON.parse(sessionStorage.getItem(imageCacheKey)||"{}");
      if(!Number.isFinite(data.time)||Date.now()-data.time>1800000||!Array.isArray(data.items))return [];
      return data.items.filter(p=>{
        try{return typeof p.href==="string"&&new URL(p.href).origin===location.origin&&typeof p.image==="string"&&new URL(p.image).protocol==="https:";}catch{return false;}
      }).slice(0,100);
    }catch{return [];}
  }
  function linkKey(href){try{const u=new URL(href,location.origin);return u.origin===location.origin?u.pathname.replace(/\/+$/,""):"";}catch{return "";}}
  function collectProducts(){
    const native=collectNativeProducts();
    const details=new Map();
    for(const card of document.querySelectorAll(".mael-v16-product-card")){
      const p=cardRecord(card);if(p)details.set(linkKey(p.href),p);
    }
    const enrich=p=>{
      const d=details.get(linkKey(p.href));
      return d?{...p,image:d.image||p.image,price:d.current!==null?sectionFormat.format(d.current/100):p.price,oldPrice:d.old!==null?sectionFormat.format(d.old/100):"",discount:d.old&&d.current&&d.old>d.current?Math.round((d.old-d.current)*100/d.old):0,category:d.category,duration:d.duration,delivery:d.delivery,soldout:d.soldout,key:d.key,buy:d.kinds.some(k=>/^comprar(?: agora)?$/i.test(k))}:p;
    };
    const images=new Map(localImages().map(p=>[linkKey(p.href),p]));
    for(const p of native)if(p.image)images.set(linkKey(p.href),{href:p.href,image:p.image});
    if(native.length)try{sessionStorage.setItem(imageCacheKey,JSON.stringify({time:Date.now(),items:[...images.values()].slice(-100)}));}catch{}
    if(feed!==null){
      const merged=feed.map(p=>({...p,image:p.image||images.get(linkKey(p.href))?.image||null}));
      const known=new Set(merged.map(p=>linkKey(p.href)));
      // Prefer images on public native cards to blank slots, never invent assets.
      const products=[...merged,...native.filter(p=>!known.has(linkKey(p.href)))].map(enrich);
      const withImage=products.filter(p=>p.image);return (withImage.length?withImage:products).slice(0,8);
    }
    return native.slice(0,8).map(enrich);
  }
  function clearTimer(){if(timer!==null)clearInterval(timer);timer=null;}
  function schedule(){
    clearTimer();
    if(slides.length>1&&!paused&&!manualPause&&!document.hidden&&!reduced.matches)
      timer=setInterval(()=>selectSlide(active+1),5200);
  }
  function selectSlide(index){
    const carousel=document.getElementById("mael-coverflow");
    if(!carousel||!slides.length)return;
    active=(index%slides.length+slides.length)%slides.length;
    carousel.querySelectorAll(".mael-cover-card").forEach((card,i)=>{
      let offset=i-active;
      const half=Math.floor(slides.length/2);
      if(offset>half)offset-=slides.length;
      if(offset< -half)offset+=slides.length;
      const dist=Math.abs(offset),sign=Math.sign(offset);
      card.style.setProperty("--cf-x",(sign*(dist===1?63:dist===2?114:135))+"%");
      card.style.setProperty("--cf-scale",dist===0?"1":dist===1?".84":dist===2?".69":".54");
      card.style.setProperty("--cf-y",(sign*(dist===1?-18:dist===2?-26:-28))+"deg");
      card.style.zIndex=String(dist===0?30:dist===1?20:dist===2?10:5);
      card.dataset.distance=String(Math.min(dist,3));
      card.dataset.active=String(dist===0);card.classList.toggle("border-white/65",dist!==0);card.classList.toggle("border-[#38BDF8]/80",dist===0);card.classList.toggle("shadow-[0_16px_32px_-10px_rgba(8,28,46,0.34)]",dist!==0);card.classList.toggle("shadow-[0_22px_48px_-10px_rgba(8,28,46,0.42),0_0_26px_rgba(56,189,248,0.28)]",dist===0);card.querySelector("img")?.classList.toggle("scale-[1.03]",dist===0);
      card.setAttribute("aria-hidden",dist>2?"true":"false");
      card.tabIndex=dist===0?0:-1;
      for(const control of card.querySelectorAll("a,button"))control.tabIndex=dist===0?0:-1;
    });
    carousel.querySelectorAll(".mael-cover-dot").forEach((dot,i)=>dot.setAttribute("aria-current",String(i===active)));
  }
  function updateCoverflow(hero){
    if(!hero)return;
    const next=collectProducts();
    const nextSignature=JSON.stringify(next);
    const existing=hero.querySelector("#mael-coverflow");
    if(nextSignature===signature&&existing)return;
    if(!next.length){
      existing?.remove();clearTimer();slides=[];signature="";return;
    }
    existing?.remove();clearTimer();slides=next;signature=nextSignature;active=0;
    const section=document.createElement("div");section.id="mael-coverflow";section.className="relative w-full max-w-[760px] mx-auto mt-3";
    section.setAttribute("aria-label","Produtos em destaque");
    section.setAttribute("aria-roledescription","carrossel");
    const stage=document.createElement("div");stage.className="mael-cover-stage ed-coverflow-stage relative w-full h-[286px] sm:h-[310px] md:h-[324px] flex items-center justify-center overflow-x-clip";
    slides.forEach((product,i)=>{
      const card=document.createElement("div");card.className="mael-cover-card ed-coverflow-card absolute w-[186px] h-[272px] sm:w-[202px] sm:h-[294px] md:w-[210px] md:h-[308px] rounded-2xl overflow-hidden flex flex-col border bg-white select-none cursor-pointer";
      card.setAttribute("role","group");card.setAttribute("aria-label",(i+1)+" de "+slides.length);
      const media=document.createElement("div");media.className="mael-v26-media relative flex-1 bg-[#D5DCE3] flex items-center justify-center overflow-hidden";
      const fallback=()=>{const x=document.createElement("div");x.className="mael-cover-no-image";x.textContent=product.name;return x;};
      if(product.image){
        const img=document.createElement("img");img.className="w-full h-full object-cover object-center transition-transform duration-300";img.src=product.image;img.alt=product.name;img.decoding="async";
        img.addEventListener("error",()=>img.replaceWith(fallback()),{once:true});media.append(img);
      }else media.append(fallback());
      const pill=document.createElement("div");pill.className="mael-v26-category absolute top-2.5 left-2.5 z-10 max-w-[66%] bg-white/95 border border-white rounded-full py-0.5 pl-0.5 pr-2 shadow-sm";
      const title=document.createElement("strong");title.className="block text-[9px] font-extrabold text-[#0B1728] font-titleFont truncate";title.textContent=product.category||"MAEL STORE";
      pill.append(title);
      if(product.duration||product.delivery){const sub=document.createElement("span");sub.className="block text-[8px] font-medium text-[#475E73] truncate mt-0.5";sub.textContent=product.duration||product.delivery;pill.append(sub);}
      media.append(pill);
      if(product.soldout||product.discount>0){const badge=document.createElement("span");badge.className="mael-v26-badge absolute top-2.5 right-2.5 z-10 ed-cta-gradient text-white text-[9px] font-extrabold font-titleFont px-2 py-0.5 rounded-full shadow-xs";badge.textContent=product.soldout?"Esgotado":"-"+product.discount+"%";media.append(badge);}
      const body=document.createElement("div");body.className="mael-cover-body bg-white text-[#0B1728] p-3 border-t border-[#DCE8F2]";
      const name=document.createElement("h3");name.className="font-bold font-titleFont text-xs sm:text-[13px] text-[#0B1728] truncate";name.textContent=product.name;name.title=product.name;body.append(name);
      const row=document.createElement("div");row.className="mael-v26-price-row flex items-baseline justify-between gap-2 mt-0.5";
      if(product.price){const price=document.createElement("strong");price.className="text-sm sm:text-base font-extrabold font-titleFont text-[#047857]";price.textContent=product.price;row.append(price);}
      if(product.oldPrice){const old=document.createElement("del");old.className="text-[10.5px] text-slate-400 line-through";old.textContent=product.oldPrice;row.append(old);}
      body.append(row);
      const hint=document.createElement("p");hint.className="mael-v26-hint text-[10px] text-[#475E73] mt-1 truncate";hint.textContent="Clique para destacar no centro";body.append(hint);
      const actions=document.createElement("div");actions.className="mael-v26-actions flex items-center gap-1.5 mt-2 pt-2 border-t border-[#DCE8F2]";
      if(product.buy&&!product.soldout){
        const buy=document.createElement("button");buy.type="button";buy.className="mael-cover-cta flex-1 py-1.5 px-2.5 rounded-lg ed-cta-gradient text-white text-[11.5px] font-bold font-titleFont flex items-center justify-center gap-1.5 shadow-xs cursor-pointer";iconLabel(buy,"Comprar","cart",true);
        buy.addEventListener("click",ev=>{ev.stopPropagation();if(i===active)nativeAction(product.key,/^comprar(?: agora)?$/i);});actions.append(buy);
      }else{
        const link=document.createElement("a");link.className="mael-cover-cta flex-1 py-1.5 px-2.5 rounded-lg ed-cta-gradient text-white text-[11.5px] font-bold font-titleFont flex items-center justify-center gap-1.5 shadow-xs cursor-pointer";link.href=product.href;link.textContent=product.soldout?"Ver detalhes":"Ver produto";actions.append(link);
      }
      const info=document.createElement("a");info.className="mael-v26-info p-1.5 rounded-lg bg-[#F2F7FB] hover:bg-[#E8F4FB] border border-[#DCE8F2] text-[#0B1728] transition-colors cursor-pointer";info.href=product.href;info.append(productIcon("info"));info.title="Ver detalhes";info.setAttribute("aria-label","Detalhes de "+product.name);actions.append(info);
      body.append(actions);card.append(media,body);stage.append(card);
      card.addEventListener("click",ev=>{if(i!==active){ev.preventDefault();selectSlide(i);schedule();}else if(!ev.target.closest("a,button"))location.assign(product.href);});
      card.addEventListener("keydown",ev=>{if(ev.target===card&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();if(i!==active)selectSlide(i);else location.assign(product.href);}});
    });
    section.append(stage);
    if(slides.length>1){
      for(const [delta,label,arrow,side] of [[-1,"Anterior","‹","left"],[1,"Próximo","›","right"]]){
        const b=document.createElement("button");b.type="button";b.className="mael-cover-arrow ed-coverflow-control "+side+" w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#0B1728] border border-[#38BDF8]/30 shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer";
        b.setAttribute("aria-label",label);b.textContent=arrow;
        b.addEventListener("click",()=>{selectSlide(active+delta);schedule();});section.append(b);
      }
      const dots=document.createElement("div");dots.className="mael-cover-dots";
      slides.forEach((p,i)=>{const b=document.createElement("button");b.type="button";b.className="mael-cover-dot ed-coverflow-dot";b.setAttribute("aria-label",p.name);b.addEventListener("click",()=>{selectSlide(i);schedule();});dots.append(b);});
      section.append(dots);
      section.addEventListener("pointerenter",()=>{paused=true;clearTimer();});
      section.addEventListener("pointerleave",()=>{paused=false;schedule();});
      section.addEventListener("focusin",()=>{paused=true;clearTimer();});
      section.addEventListener("focusout",ev=>{if(!section.contains(ev.relatedTarget)){paused=false;schedule();}});
      section.addEventListener("keydown",ev=>{if(ev.key==="ArrowLeft"||ev.key==="ArrowRight"){ev.preventDefault();selectSlide(active+(ev.key==="ArrowLeft"?-1:1));}});
      section.addEventListener("touchstart",ev=>{touchX=ev.changedTouches[0].clientX;},{passive:true});
      section.addEventListener("touchend",ev=>{if(touchX===null)return;const dx=ev.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>45){selectSlide(active+(dx<0?1:-1));schedule();}},{passive:true});
    }
    const glass=hero.querySelector(".glass");
        glass?.append(section);
    selectSlide(0);schedule();
  }
  document.addEventListener("visibilitychange",schedule);
  reduced.addEventListener?.("change",schedule);
  let mounts=0;
  function updateNativeSections(){
    for (const [id,label] of [["mael-native-categories","Categorias"],["mael-native-products","Produtos"]]){
      const section=document.getElementById(id);
      if(!section)continue;
      const slot=section.querySelector("[id^='COMPONENT_']");
      if(!slot)continue;
      const rendered=Boolean(slot.querySelector("a[href],img,button,[role='button']"));
      let title=section.querySelector(":scope > .mael-section-title");
      if(rendered&&!title){
        title=document.createElement("h2");title.className="mael-section-title";title.textContent=label;
        section.prepend(title);
      }else if(!rendered&&title)title.remove();
    }
  }
  // Style existing DOM nodes only. Never replace links, text, forms or handlers.
  const nativeMarked=new Set();
  function mark(el,cls){
    if(!el)return;
    el.classList.add(cls);
    nativeMarked.add(el);
  }
  function resetNative(){
    clearDetailExtras();
    clearUnifiedCards();
    for(const el of nativeMarked){
      for(const cls of [...el.classList])if(/^mael-v(?:16|17|18|19|20|21|22|23|25|40|42)-/.test(cls))el.classList.remove(cls);
    }
    for(const el of document.querySelectorAll("[data-mael-card-extra]"))el.remove();
    nativeMarked.clear();
    delete root.dataset.maelStorePage;
  }
  // Only label discounts when a single unambiguous current price is lower
  // than a native explicitly crossed-out comparison price.
  function money(el){
    const match=el?.textContent.trim().match(/^R\$\s*([\d.]+),(\d{2})$/);
    if(!match)return null;
    const cents=Number(match[1].replace(/\./g,""))*100+Number(match[2]);
    return Number.isSafeInteger(cents)&&cents>0?cents:null;
  }
  function sourceNodes(card,sel){return [...card.querySelectorAll(sel)].filter(el=>!el.closest("[data-mael-card-extra],[data-mael-v36-mirror]"));}
  function crossedPrice(el,card){
    for(let n=el;n&&n!==card;n=n.parentElement){
      if(n.matches("del,s,strike,[data-compare-price],[data-old-price],[data-original-price]")||/\b(?:line-through|old-price|compare-price|original-price)\b/i.test(n.className?.baseVal||n.getAttribute("class")||"")||n.style?.textDecoration?.includes("line-through")||getComputedStyle(n).textDecorationLine?.includes("line-through"))return true;
    }return false;
  }
  function displayedPrices(card){
    const elements=sourceNodes(card,"span,strong,b,p,div,del,s,strike,[data-price],[data-current-price],[itemprop='price']").filter(el=>money(el)!==null&&!Array.from(el.children).some(ch=>money(ch)===money(el)));
    const old=[],now=[],explicit=[];
    for(const el of elements){const v=money(el);if(crossedPrice(el,card))old.push(v);else{now.push(v);if(el.matches("[data-price],[data-current-price],[itemprop='price']")||el.closest("[data-current-price],[itemprop='price']"))explicit.push(v);}}
    const u=x=>[...new Set(x)],prices=u(now),previous=u(old),primary=u(explicit);
    return {current:primary.length===1?primary[0]:prices.length===1?prices[0]:null,old:previous.length===1?previous[0]:null,prices};
  }
  function offerPrices(card){
    const p=displayedPrices(card);return p.current!==null&&p.old!==null&&p.old>p.current?{old:p.old,now:p.current}:null;
  }
  function nativeControlLabel(el){
    const text=(el.textContent||"").trim(),named=(el.getAttribute("aria-label")||el.getAttribute("title")||el.getAttribute("data-action")||"").trim();
    const raw=named||text;
    const icon=[el.getAttribute("class"),...Array.from(el.querySelectorAll("svg,[data-icon],[data-lucide]")).flatMap(n=>[n.getAttribute("class"),n.getAttribute("data-icon"),n.getAttribute("data-lucide")])].filter(Boolean).join(" ");
    if(/^(?:add[-_ ]?to[-_ ]?cart|add[-_ ]?cart|adicionar ao carrinho|carrinho)$/i.test(raw)||(!raw&&/(?:shopping[-_ ]?(?:bag|cart)|cart[-_ ]?plus|bag[-_ ]?plus)/i.test(icon)))return "Adicionar ao Carrinho";
    if(/^(?:buy[-_ ]?now|comprar(?: agora)?)$/i.test(raw))return "Comprar";
    if(/^(?:ver (?:produto|detalhes)(?: do produto)?|detalhes|informações|info|details)$/i.test(raw))return "Ver Detalhes";
    return text||named;
  }
  function cardName(card,links,image){
    const valid=t=>typeof t==="string"&&t.trim().length>0&&t.length<=180&&!/R\$\s*\d|^(?:comprar(?: agora)?|ver (?:produto|detalhes)|esgotado|indisponível|sem estoque|à vista no pix|adicionar ao carrinho|compra expressa|entrega automática|imagem|produto)$/i.test(t.trim())&&!/^[-+]?\d+(?:[.,]\d+)?\s*%$/.test(t.trim());
    for(const el of sourceNodes(card,"[data-product-name],[itemprop='name'],h1,h2,h3,h4,h5,h6,[class*='product-name' i],[class*='product-title' i]")){const t=(el.getAttribute("data-product-name")||el.textContent||"").trim();if(valid(t))return t;}
    for(const el of links)for(const t of [el.getAttribute("data-product-name"),el.getAttribute("title"),el.getAttribute("aria-label"),el.textContent.trim()])if(valid(t)&&!/^ver\b/i.test(t))return t.trim();
    const alt=image?.getAttribute("alt");if(valid(alt)&&!/(placeholder|sem imagem|image not found)/i.test(alt))return alt.trim();
    for(const el of sourceNodes(card,"div,p,span,strong,b")){if(el.children.length||el.closest("button,[role='button'],del,s,[aria-hidden='true']"))continue;const t=el.textContent.trim();if(valid(t)&&!/^(?:\d+\s*(?:dias?|meses?|anos?)|pix|cartão|entrega|estoque|disponível)/i.test(t))return t;}
    return "";
  }
  function markOffer(card){
    const valid=!!offerPrices(card);
    if(valid)mark(card,"mael-v18-offer");else card.classList.remove("mael-v18-offer");
    for(const el of card.querySelectorAll("del,s,[data-compare-price]"))if(money(el)!==null)mark(el,"mael-v18-old-price");
  }
  let offerSignature="",highlightSignature="";
  const sectionFormat=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
  function cardRecord(card){
    if(!eligible(card)||card.closest("[hidden],[aria-hidden='true']"))return null;
    const nativeNodes=sel=>[...card.querySelectorAll(sel)].filter(el=>!el.closest("[data-mael-card-extra]"));
    const links=[...(card.matches("a[href]")?[card]:[]),...nativeNodes("a[href]")].filter(a=>nativeHref(a)?.type==="product");
    const keys=[...new Set(links.map(a=>nativeHref(a).path))];
    if(keys.length!==1)return null;
    const title=nativeNodes("h2,h3,h4,[data-product-name]")[0];
    const image=nativeNodes("img").find(img=>imageFor(img))||nativeNodes("img")[0];
    const name=cardName(card,links,image);
    if(!name)return null; // Test products also receive the same visual component.
    const read=sel=>nativeNodes(sel).map(el=>el.textContent.trim()).find(t=>t&&t.length<=160)||"";
    const prices=displayedPrices(card);
    const offer=offerPrices(card);
    const category=read("[data-product-category],[data-category-name],[itemprop='category']");
    const delivery=read("[data-delivery-type],[data-delivery-label]");
    const duration=read("[data-duration-label],[data-product-duration],[data-validity],[itemprop='duration']");
    const description=read("[data-short-description],[data-product-description],[itemprop='description']");
    const soldout=card.classList.contains("mael-v23-soldout")||nativeNodes("div,span,strong,p,button,[data-stock-status]").some(el=>/^(esgotado|indisponível|sem estoque)$/i.test(el.textContent.trim()));
    const featured=card.matches('[data-featured="true"],[data-is-featured="true"]')||!!card.querySelector('[data-featured="true"],[data-is-featured="true"]');
    const controls=nativeNodes("button,[role='button'],a[href]");
    const kinds=controls.filter(el=>!el.matches(":disabled,[aria-disabled='true']")).map(nativeControlLabel);
    return {href:links[0].href,key:keys[0],name:name.slice(0,160),image:image?imageFor(image):"",category,delivery,duration,description,soldout,featured,current:prices.current,old:offer?.old??null,priceText:prices.current===null?prices.prices.map(x=>sectionFormat.format(x/100)).join(" / "):"",kinds};
  }
  function nativeAction(key,pattern){
    for(const card of document.querySelectorAll(".mael-v16-product-card")){
      if(!eligible(card))continue;
      if(![...(card.matches("a[href]")?[card]:[]),...card.querySelectorAll("a[href]")].some(a=>!a.closest("[data-mael-card-extra]")&&nativeHref(a)?.path===key))continue;
      const control=[...card.querySelectorAll("button,[role='button'],a[href]")].find(el=>!el.closest("[data-mael-card-extra]")&&!el.matches(":disabled,[aria-disabled='true']")&&pattern.test(nativeControlLabel(el)));
      if(control){control.click();return true;}
    }
    return false;
  }
  // One SVG icon family for all product components. Never rely on emoji glyphs.
  function productIcon(kind){
    const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
    const attrs={viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"};
    for(const [key,value] of Object.entries(attrs))svg.setAttribute(key,value);
    svg.classList.add("mael-product-icon");
    const shapes={
      info:[["circle",{cx:12,cy:12,r:9}],["path",{d:"M12 11v5m0-8h.01"}]],
      user:[["circle",{cx:12,cy:7,r:3}],["path",{d:"M5 21v-3a7 7 0 0 1 14 0v3"}]],
      package:[["path",{d:"M3 7l9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7.5 4.5l9 5"}]],
      chat:[["path",{d:"M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.6-4.5A9 9 0 1 1 21 11.5Z"}],["path",{d:"M8 9c1 4 3 6 7 7l2-2-3-2-1 1-2-2 1-1-2-3-2 2Z"}]],
      cart:[["path",{d:"M2 3h3l2.5 12h11.8l2.2-8H6"}],["circle",{cx:9,cy:20,r:1}],["circle",{cx:18,cy:20,r:1}]],
      guide:[["path",{d:"M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0 0 4h14M8 8h8M8 12h6"}]],
      express:[["path",{d:"M20.8 8.6c0 4.2-8.8 9.6-8.8 9.6S3.2 12.8 3.2 8.6a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"}]]
    };
    for(const [tag,props] of shapes[kind]||shapes.info){const node=document.createElementNS(ns,tag);for(const [key,value] of Object.entries(props))node.setAttribute(key,String(value));svg.append(node);}
    return svg;
  }
  function iconLabel(el,text,kind,first=false){
    el.replaceChildren();
    const label=document.createElement("span");label.textContent=text;
    if(first)el.append(productIcon(kind),label);else el.append(label,productIcon(kind));
  }
  function sectionCard(p){
    // Structure and utility classes from original-downloader/index.html.
    // Values and actions are supplied exclusively by the native Ereemby card.
    const node=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text!==undefined)el.textContent=text;return el;};
    const link=(cls,text)=>{const el=node("a",cls,text);el.href=p.href;return el;};
    const card=node("article","mael-v25-card mael-v36-unified w-full relative group flex flex-col");
    const media=node("div","mael-v25-media w-full aspect-square relative overflow-hidden rounded-t-xl border border-[#DCE8F2] group-hover:border-[#0284C7]/60 border-b-0 bg-[#F2F7FB] flex items-center justify-center p-4 sm:p-6 cursor-pointer transition-colors");
    const imageLink=link("mael-v25-image-link w-full h-full flex items-center justify-center");
    imageLink.setAttribute("aria-label",p.name);
    const fallback=()=>{const box=node("div","mael-v25-no-image mael-v39-image-fallback");const label=node("span","mael-v39-fallback-name",p.name);box.append(productIcon("package"),label);return box;};
    if(p.image){const img=node("img","w-full h-full object-contain transition-transform duration-500");img.src=p.image;img.alt=p.name;img.width=240;img.height=240;img.loading="lazy";img.decoding="async";img.addEventListener("error",()=>img.replaceWith(fallback()),{once:true});imageLink.append(img);}else imageLink.append(fallback());
    media.append(imageLink);
    if(p.soldout||p.old&&p.current&&p.old>p.current){
      const wrap=node("div","mael-v36-badge-left absolute top-3 left-3 sm:top-4 sm:left-4 z-10");
      wrap.append(node("div","mael-v25-discount "+(p.soldout?"soldout bg-[#475E73] ":"ed-cta-gradient ")+"px-3 h-[30px] sm:h-[34px] text-white flex justify-center items-center text-[11px] sm:text-xs font-bold font-titleFont rounded-md shadow-xs duration-300",p.soldout?"Esgotado":"-"+Math.round((p.old-p.current)*100/p.old)+"%"));media.append(wrap);
    }
    if(p.duration){const wrap=node("div","mael-v36-badge-right absolute top-3 right-3 sm:top-4 sm:right-4 z-10");wrap.append(node("span","mael-v25-duration bg-white/95 border border-[#DCE8F2] text-[#0B1728] text-[10px] sm:text-[11px] font-semibold font-titleFont px-2.5 py-1 rounded-md shadow-2xs",p.duration));media.append(wrap);}
    const tray=node("div","mael-v25-tray");
    const list=node("ul","w-full h-full flex flex-col items-end justify-center gap-2 font-titleFont px-4");
    const has=pattern=>p.kinds.some(k=>pattern.test(k));
    function item(label,pattern,kind,last=false){
      if(pattern&&(!has(pattern)||p.soldout))return;
      const li=node("li","text-[#475E73] hover:text-[#0369A1] text-xs font-semibold flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-200 w-full"+(last?"":" border-b border-b-[#DCE8F2]"));
      const control=pattern?node("button","w-full flex items-center justify-end gap-2 cursor-pointer",label):link("w-full flex items-center justify-end gap-2 cursor-pointer",label);
      iconLabel(control,label,kind);
      if(pattern){control.type="button";control.addEventListener("click",()=>nativeAction(p.key,pattern));}
      li.append(control);list.append(li);
    }
    item("Ver Guia & Ativação",/^ver guia(?:\s*&\s*ativação)?$/i,"guide");
    item("Adicionar ao Carrinho",/^adicionar ao carrinho$/i,"cart");
    item("Ver Detalhes",null,"info");
    item("Compra Expressa",/^compra expressa$/i,"express",true);
    tray.append(list);media.append(tray);
    const body=node("div","mael-v25-body py-3.5 sm:py-4 flex-1 flex flex-col justify-between gap-2 border border-[#DCE8F2] group-hover:border-[#0284C7]/60 border-t-0 px-3 sm:px-4 rounded-b-xl bg-white transition-colors");
    const metaText=[p.category,p.delivery].filter(Boolean).join(" • ")||p.description;
    function amount(cls){return node("span",cls+(p.current===null?" mael-v37-price-note":""),p.current===null?(p.priceText||"Consultar preço"):sectionFormat.format(p.current/100));}
    function oldAmount(cls){return p.old===null?node("span",""):node("span",cls,sectionFormat.format(p.old/100));}
    const mobile=node("div","mael-v36-mobile sm:hidden flex flex-col justify-between flex-1");
    const mobText=node("div","");
    mobText.append(link("font-titleFont text-[15px] leading-[1.3] font-extrabold text-[#0B1728] hover:text-[#0369A1] line-clamp-2 cursor-pointer transition-colors",p.name));
    if(metaText)mobText.append(node("p","text-[11px] font-semibold text-[#0369A1] mt-1 truncate",metaText));
    if(p.description)mobText.append(node("p","text-[#475E73] text-[11.5px] leading-relaxed line-clamp-3 mt-1 cursor-pointer",p.description));
    const mobPrice=node("div","mael-v36-price-line flex items-baseline justify-between gap-1.5 mt-2.5 pt-2 border-t border-[#DCE8F2]/60 font-titleFont");
    mobPrice.append(amount("text-[#047857] font-extrabold text-base leading-none"),oldAmount("text-[11px] text-slate-400 line-through shrink-0"));
    mobile.append(mobText,mobPrice);
    const desk=node("div","mael-v36-desktop hidden sm:block");
    const first=node("div","mael-v25-line mael-v36-price-line flex items-start justify-between font-titleFont gap-2");
    first.append(link("mael-v25-name text-base text-[#0B1728] hover:text-[#0369A1] font-bold line-clamp-1 hover:underline cursor-pointer transition-colors",p.name),amount("mael-v25-price text-[#047857] font-extrabold text-base shrink-0"));
    const second=node("div","mael-v25-line mael-v25-meta-line mael-v36-meta flex items-center justify-between gap-2 mt-1");
    second.append(node("p","text-[#475E73] text-xs truncate",metaText),oldAmount("text-[11px] text-slate-400 line-through shrink-0"));
    desk.append(first,second);
    const actions=node("div","mael-v25-actions flex items-center gap-1.5 pt-2 border-t border-[#DCE8F2]/70");
    const buyClass="mael-v25-buy flex-1 py-2 px-2.5 rounded-lg bg-[#0B1728] hover:bg-[#0369A1] text-white text-xs font-semibold font-titleFont transition-colors duration-300 flex items-center justify-center gap-1.5 cursor-pointer";
    const pattern=/^comprar(?: agora)?$/i;
    if(!p.soldout&&has(pattern)){const buy=node("button",buyClass);iconLabel(buy,"Comprar","cart",true);buy.type="button";buy.addEventListener("click",()=>nativeAction(p.key,pattern));actions.append(buy);}
    else if(!p.soldout&&has(/^adicionar ao carrinho$/i)){const buy=node("button",buyClass);buy.type="button";iconLabel(buy,"Adicionar","cart",true);buy.addEventListener("click",()=>nativeAction(p.key,/^adicionar ao carrinho$/i));actions.append(buy);}else {const buy=link(buyClass);iconLabel(buy,"Ver detalhes","info",true);actions.append(buy);}
    const info=link("mael-v25-info mael-v36-info");info.append(productIcon("info"));info.setAttribute("aria-label","Detalhes de "+p.name);info.title="Ver detalhes";actions.append(info);
    body.append(mobile,desk,actions);card.append(media,body);return card;
  }
  function updateOfferNav(){
    const hero=document.getElementById("mael-preview-home"),nav=hero?.querySelector(".mael-nav");
    if(!nav)return;
    const items=new Map();
    for(const card of document.querySelectorAll(".mael-v16-product-card")){
      const p=cardRecord(card);
      if(p&&!/\[teste\]|mael-teste/i.test(p.name)&&!items.has(p.key))items.set(p.key,p);
    }
    const records=[...items.values()];
    const offers=records.filter(p=>p.old&&p.current&&p.old>p.current&&!p.soldout).slice(0,4);
    // Highlights are explicitly labelled as highlights, not sales rankings.
    const highlights=records.filter(p=>!p.soldout).sort((a,b)=>Number(b.featured)-Number(a.featured)||Number(!!b.image)-Number(!!a.image)).slice(0,4);
    let button=nav.querySelector("[data-go='offers']");
    if(!offers.length){if(button)button.hidden=true;}
    else if(button){button.hidden=false;}
    else if(!button){button=document.createElement("button");button.type="button";button.dataset.go="offers";button.textContent="Ofertas";nav.append(button);}
    function render(id,list,title,kicker,after,isOffer){
      let section=document.getElementById(id);
      const sig=JSON.stringify(list);
      if(!list.length){section?.remove();return "";}
      if(section&&sig===(isOffer?offerSignature:highlightSignature))return sig;
      section?.remove();section=document.createElement("section");section.id=id;section.className="mael-v25-section max-w-[1440px] mx-auto px-4 w-full "+(isOffer?"pt-12 pb-10":"py-12 border-b border-[#DCE8F2]");
      const head=document.createElement("div");head.className="mael-v25-section-head "+(isOffer?"flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6":"flex items-center justify-between pb-6");
      const labels=document.createElement("div");
      const small=document.createElement("span");small.className="mael-v25-kicker "+(isOffer?"mael-v25-promo inline-flex items-center gap-1.5 ed-cta-gradient text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2 shadow-xs":"text-xs font-bold uppercase tracking-widest text-[#0369A1] font-titleFont block mb-1");small.textContent=kicker;
      const h=document.createElement("h2");h.className="text-2xl sm:text-3xl font-bold font-titleFont text-[#0B1728]";h.textContent=title;labels.append(small,h);head.append(labels);
      const all=document.createElement("button");all.type="button";all.className="mael-v25-all text-xs sm:text-sm font-semibold font-titleFont text-[#0369A1] hover:text-[#047857] hover:underline cursor-pointer";all.textContent="Ver todos os produtos →";all.addEventListener("click",()=>navigate("products"));head.append(all);
      const grid=document.createElement("div");grid.className="mael-v25-grid w-full grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8";
      for(const p of list){const card=sectionCard(p);if(isOffer)card.classList.add("mael-v21-offer-link");grid.append(card);}
      section.append(head,grid);after.after(section);return sig;
    }
    highlightSignature=render("mael-v25-highlights",highlights,"Produtos em destaque","DESTAQUES DO CATÁLOGO",hero,false);
    offerSignature=render("mael-v21-offers",offers,"Ofertas","DESCONTOS DISPONÍVEIS",document.getElementById("mael-v25-highlights")||hero,true);
  }
  function classifyRoute(){
    const path=location.pathname.replace(/\/+$/,"")||"/";
    if(path==="/")return "home";
    if(/^\/(?:category|categories|categoria|categorias)(?:\/[^/]+)?$/i.test(path))return "catalog";
    if(/^\/(?:product|products|produto|produtos)\/[^/]+$/i.test(path))return "product";
    if(/^\/(?:cart|carrinho)$/i.test(path))return "cart";
    return "";
  }
  function nativeHref(a){
    try{
      const u=new URL(a.getAttribute("href"),location.origin);
      if(u.origin!==location.origin)return null;
      const p=u.pathname.replace(/\/+$/,"");
      if(/^\/(?:product|products|produto|produtos)\/[^/]+(?:\/[^/]+)?$/i.test(p))return {type:"product",path:p};
      if(/^\/(?:category|categories|categoria|categorias)\/[^/]+$/i.test(p))return {type:"category",path:p};
    }catch{}
    return null;
  }
  function eligible(el){
    return !el.closest("#mael-preview-home,#mael-v32-catalog,#mael-v21-offers,#mael-v25-highlights,#mael-v22-delivery,[data-mael-v36-mirror],[data-mael-card-extra],header,footer,nav,[role='dialog'],dialog,form,[aria-modal='true']");
  }
  let lastStyledRoute="";
  function styleHeader(header){
    if(!header)return;
    for(const nav of header.querySelectorAll("nav,[role='navigation']"))mark(nav,"mael-v19-header-nav");
    for(const a of header.querySelectorAll("a[href]")){
      try{
        const u=new URL(a.getAttribute("href"),location.origin);
        if(u.origin!==location.origin)continue;
        const p=u.pathname.replace(/\/+$/,"")||"/";
        if(p==="/"&&a.querySelector("img"))mark(a,"mael-v19-logo");
        else if(/^\/(?:cart|carrinho|account|conta|login|profile|perfil)(?:\/|$)/i.test(p))mark(a,"mael-v19-header-action");
        else if(a.closest("nav,[role='navigation']"))mark(a,"mael-v19-header-link");
      }catch{}
    }
    for(const b of header.querySelectorAll("button[aria-label]")){
      if(/^(carrinho|cart|conta|account|perfil|profile|menu)(?:\b|$)/i.test(b.getAttribute("aria-label").trim()))mark(b,"mael-v19-header-action");
    }
  }
  // Reference Xt: square image, zoom 1.05/500ms, action tray 300ms,
  // navy purchase button, compact mobile copy and actual native metadata only.
  function cardUpgrade(card,img){
    const own=el=>!el.closest("[data-mael-card-extra]");
    const nodes=sel=>[...card.querySelectorAll(sel)].filter(own);
    const nativeLinks=[...(card.matches("a[href]")?[card]:[]),...nodes("a[href]")];
    const link=nativeLinks.find(a=>nativeHref(a)?.type==="product");
    if(!link)return;
    mark(card,"mael-v23-product");
    let media=img;
    if(img){
      for(let i=0;i<3;i++){
        const parent=media.parentElement;
        if(!parent||parent===card||!card.contains(parent))break;
        if(parent.querySelector("h1,h2,h3,h4,p,button,input,select,[role='button']")||parent.textContent.trim())break;
        if(parent.querySelectorAll("img").length!==1)break;
        media=parent;
      }
      mark(media,"mael-v23-media");
      mark(img,"mael-v23-image");
      if(media!==img)mark(media,"mael-v23-media-wrap");
    }
    const title=nodes("h2,h3,h4,[data-product-name]")[0];
    if(title)mark(title,"mael-v23-title");
    for(const el of nodes("[data-product-description],[itemprop='description'],[data-short-description]"))mark(el,"mael-v23-description");
    for(const el of nodes("[data-product-category],[data-category-name],[itemprop='category'],[data-delivery-type],[data-delivery-label]"))mark(el,"mael-v23-meta");
    const validity=nodes("[data-duration-label],[data-product-duration],[data-validity],[itemprop='duration']").map(x=>x.textContent.trim()).find(x=>x&&x.length<=48)||"";
    const stock=nodes("[data-stock-status],[data-product-stock],[itemprop='availability'],span,strong,p,button").find(el=>!el.children.length&&/^(esgotado|indisponível|sem estoque)$/i.test(el.textContent.trim()));
    if(stock)mark(card,"mael-v23-soldout");else card.classList.remove("mael-v23-soldout");
    const prices=offerPrices(card);
    const percent=prices?Math.round((prices.old-prices.now)*100/prices.old):0;
    const controls=nodes("button,a[href],[role='button']");
    const action=(regex)=>controls.find(el=>regex.test(nativeControlLabel(el))&&!el.matches(":disabled,[aria-disabled='true']"));
    const cart=action(/^adicionar ao carrinho$/i);
    const buy=action(/^comprar(?: agora)?$/i);
    const guide=action(/^ver guia(?:\s*&\s*ativação)?$/i);
    const express=action(/^compra expressa$/i);
    const detail=action(/^(?:ver )?detalhes(?: do produto)?$|^ver produto$/i);
    for(const el of [cart,buy].filter(Boolean))mark(el,"mael-v23-buy");
    if(detail)mark(detail,"mael-v23-detail");
    // Never insert interactive descendants in an existing anchor or button.
    const canAdd=!card.matches("a,button,[role='button']")&&!card.closest("a,button,[role='button']");
    const state=[link.href,validity,!!stock,percent,!!img,canAdd,!!cart,!!buy,!!guide,!!express,!!detail].join("|");
    let extra=[...card.children].find(el=>el.hasAttribute("data-mael-card-extra"));
    if(extra?.dataset.signature===state)return;
    extra?.remove();
    if(!canAdd)return;
    extra=document.createElement("div");extra.dataset.maelCardExtra="1";extra.dataset.signature=state;extra.className="mael-v23-extras";
    const badges=document.createElement("div");badges.className="mael-v23-badges";
    if(stock||percent>0){const b=document.createElement("span");b.className=stock?"mael-v23-stock":"mael-v23-discount";b.textContent=stock?"Esgotado":"-"+percent+"%";badges.append(b);}
    if(validity){const b=document.createElement("span");b.className="mael-v23-duration";b.textContent=validity;badges.append(b);}
    const tray=document.createElement("div");tray.className="mael-v23-tray";
    const icons={guide:"☷",cart:"🛒",detail:"ⓘ",express:"♥"};
    const addAction=(label,kind,lookup)=>{
      const b=document.createElement("button");b.type="button";b.className="mael-v23-tray-action";b.textContent=label+" ";
      iconLabel(b,label,kind==="detail"?"info":kind);
      b.addEventListener("click",ev=>{ev.stopPropagation();const target=lookup();if(target&&!target.matches(":disabled,[aria-disabled='true']"))target.click();});
      tray.append(b);
    };
    if(guide)addAction("Ver Guia & Ativação","guide",()=>action(/^ver guia(?:\s*&\s*ativação)?$/i));
    if(cart&&!stock)addAction("Adicionar ao Carrinho","cart",()=>action(/^adicionar ao carrinho$/i));
    const details=document.createElement("a");details.className="mael-v23-tray-action";details.href=link.href;iconLabel(details,"Ver Detalhes","info");details.addEventListener("click",ev=>ev.stopPropagation());tray.append(details);
    if(express&&!stock)addAction("Compra Expressa","express",()=>action(/^compra expressa$/i));
    // Only existing native purchase actions may be triggered.
    if(buy&&!cart&&!stock)addAction("Comprar","cart",()=>action(/^comprar(?: agora)?$/i));
    extra.append(badges,tray);card.append(extra);
  }
  // Product detail: enhance existing nodes, preserving all forms, variants and checkout handlers.
  function clearDetailExtras(){
    document.querySelectorAll("[data-mael-detail-extra]").forEach(el=>el.remove());
  }
  function styleProductDetail(){
    const main=document.querySelector("main,[role='main']");
    if(!main)return;
    mark(main,"mael-v16-detail");mark(main,"mael-v40-detail");
    const allowed=el=>!el.closest("header,footer,nav,dialog,[role='dialog'],[aria-modal='true'],[data-mael-detail-extra],[data-mael-v36-mirror],.mael-v25-card,[data-related-products],[data-recommendations]");
    const title=[...main.querySelectorAll("h1,[itemprop='name'],[data-product-name]")].find(allowed);
    const isPurchase=el=>/^(comprar(?: agora)?|adicionar ao carrinho|compra expressa|buy now|add to cart)$/i.test(nativeControlLabel(el));
    const controls=scope=>[...scope.querySelectorAll("button,a[href],[role='button']")].filter(el=>allowed(el)&&isPurchase(el));
    let area=title?.closest("[data-product-detail],[data-product-details],[itemtype*='schema.org/Product']");
    if(!area||!main.contains(area)){
      area=main;
      for(let n=title?.parentElement;n&&main.contains(n);n=n.parentElement){
        if(controls(n).length&&n.querySelector("img,[data-product-image]")){area=n;break;}
        if(n===main)break;
      }
    }
    mark(area,"mael-v40-area");mark(title,"mael-v17-detail-title");mark(title,"mael-v40-title");
    const descriptions=[...main.querySelectorAll("[itemprop='description'],[data-product-description],[id='description'],[id='descricao'],[data-testid='product-description']")].filter(allowed);
    for(const el of descriptions){mark(el,"mael-v20-description");mark(el,"mael-v40-description");}
    const imageNodes=[...area.querySelectorAll("[itemprop='image'] img,[data-product-image] img,[data-product-gallery] img,img[itemprop='image'],img[data-product-image]")].filter(allowed);
    if(!imageNodes.length&&title){
      const candidate=[...area.querySelectorAll("img")].find(el=>allowed(el)&&imageFor(el)&&!el.closest("a[href*='/product/'],a[href*='/produto/']"));
      if(candidate)imageNodes.push(candidate);
    }
    const images=[...new Set(imageNodes)];
    for(const img of images){mark(img,"mael-v20-product-image");mark(img,"mael-v40-image");}
    const gallery=images[0]?.closest("[data-product-gallery],[data-image-gallery],[data-product-media]");
    if(gallery)mark(gallery,"mael-v40-gallery");
    const primary=images[0];
    if(primary)mark(primary,"mael-v40-primary-image");
    const buys=controls(area);
    if(!buys.length&&area!==main)buys.push(...controls(main));
    for(const el of buys){
      mark(el,"mael-v16-buy");mark(el,"mael-v40-action");
      mark(el,/adicionar ao carrinho/i.test(nativeControlLabel(el))?"mael-v40-cart":"mael-v40-buy");
      const form=el.closest("form");
      if(form&&main.contains(form))mark(form,"mael-v40-form");
    }
    for(const el of area.querySelectorAll("select,input:not([type='hidden']),textarea"))if(allowed(el))mark(el,"mael-v40-field");
    // Prefer explicitly marked pricing. Do not guess which variant or payment method is current.
    const prices=sourceNodes(area,"span,strong,b,p,div,del,s,[data-price],[data-current-price],[itemprop='price']").filter(el=>allowed(el)&&money(el)!==null&&!Array.from(el.children).some(ch=>money(ch)===money(el)));
    for(const el of prices){mark(el,crossedPrice(el,area)?"mael-v40-old-price":"mael-v40-price");}
    for(const el of area.querySelectorAll("[data-stock-status],[data-product-stock],[itemprop='availability'],span,p,strong")){
      if(!allowed(el))continue;
      const value=el.textContent.trim();
      if(/^(esgotado|indisponível|sem estoque|disponível|em estoque)$/i.test(value)){
        mark(el,"mael-v40-stock");el.classList.toggle("mael-v40-unavailable",/^(esgotado|indisponível|sem estoque)$/i.test(value));
      }
    }
    // Add an exact discount only if current and crossed-out prices are unambiguous.
    const offer=offerPrices(area);
    const price=offer&&prices.find(el=>!crossedPrice(el,area)&&money(el)===offer.now);
    let badge=main.querySelector("[data-mael-detail-extra='discount']");
    if(price&&price.parentElement&&!price.closest("a,button,[role='button']")){
      const value="-"+Math.round((offer.old-offer.now)*100/offer.old)+"%";
      if(!badge){badge=document.createElement("span");badge.dataset.maelDetailExtra="discount";badge.className="mael-v40-discount";}
      if(badge.textContent!==value)badge.textContent=value;
      if(price.nextElementSibling!==badge)price.after(badge);
    }else badge?.remove();
    // Apply two-column layout only to an identified gallery and sibling product-information block.
    // Never rearrange the native DOM or reconstruct purchase forms.
    if(primary&&title){
      let row=primary.parentElement;
      while(row&&area.contains(row)&&!row.contains(title))row=row.parentElement;
      if(row&&row!==main&&row.children.length===2){
        const media=[...row.children].find(el=>el.contains(primary)&&!el.contains(title));
        const info=[...row.children].find(el=>el.contains(title)&&!el.contains(primary));
        if(media&&info&&buys.some(el=>info.contains(el))&&!media.querySelector("input,select,form")){
          mark(row,"mael-v40-layout");mark(media,"mael-v40-media-col");mark(info,"mael-v40-info-col");
        }
      }
    }
  }
  function styleNative(){
    const route=classifyRoute();
    if(route!==lastStyledRoute){resetNative();lastStyledRoute=route;}
    if(!route)return;
    root.dataset.maelStorePage=route;
    for(const node of nativeMarked)if(!node.isConnected)nativeMarked.delete(node);
    const header=document.querySelector("header,[role='banner']");
    const footer=document.querySelector("footer,[role='contentinfo']");
    mark(header,"mael-v16-header");mark(footer,"mael-v16-footer");
    styleHeader(header);
    if(route==="cart"){const main=document.querySelector("main,[role='main']");if(main)mark(main,"mael-v22-cart");return;}
    if(header)for(const input of header.querySelectorAll("input[type='search'],input[placeholder*='pesquisar' i],input[placeholder*='buscar' i]"))mark(input,"mael-v16-search");
    if(route==="product"){styleProductDetail();return;}
    const area=document.querySelector("main,[role='main']")||document.body;
    const candidates=[...area.querySelectorAll("a[href]")].filter(a=>eligible(a)&&nativeHref(a));
    const cards=new Map();
    for(const link of candidates){
      const ref=nativeHref(link);
      let card=link;
      for(let depth=0;depth<8;depth++){
        const parent=card.parentElement;
        if(!parent||parent===area||parent===document.body||parent.matches("main,section,header,footer,nav,form"))break;
        const refs=new Set([...parent.querySelectorAll("a[href]")].filter(eligible).map(nativeHref).filter(Boolean).map(x=>x.type+":"+x.path));
        if(refs.size!==1||!refs.has(ref.type+":"+ref.path)||parent.querySelector("form,[role='dialog'],input,select"))break;
        if(!parent.querySelector("img,svg,h1,h2,h3,h4,[data-product-name],[itemprop='name']")&&!/R\$\s*\d/.test(parent.textContent))break;
        if(card.matches("article,[data-product-id],[data-category-id]"))break;
        card=parent;
      }
      if((!card.querySelector("img,svg,h1,h2,h3,h4,[data-product-name],[itemprop='name']")&&!/R\$\s*\d/.test(card.textContent))||card.querySelector("form,input,select")||!eligible(card))continue;
      if(!cards.has(card))cards.set(card,ref.type);
    }
    for(const node of nativeMarked){if(node.matches(".mael-v16-product-card,.mael-v16-category-card")&&!cards.has(node)){node.classList.remove("mael-v16-product-card","mael-v16-category-card","mael-v18-offer","mael-v23-product","mael-v23-soldout");for(const el of node.querySelectorAll("[data-mael-card-extra]"))el.remove();}}
    for(const [card,type] of cards){
      mark(card,type==="product"?"mael-v16-product-card":"mael-v16-category-card");
      const img=card.querySelector("img");
      mark(img,"mael-v16-card-image");
      if(card.matches("article,[data-product-id],[data-category-id]"))mark(card,"mael-v19-semantic-card");
      for(const h of card.querySelectorAll("h2,h3,h4,[data-product-name]"))mark(h,"mael-v16-card-title");
      if(type==="product"){
        markOffer(card);
        cardUpgrade(card,img);
        for(const el of card.querySelectorAll("span,strong,b,p")){
          if(el.children.length===0&&/^R\$\s*[\d.]+,\d{2}$/.test(el.textContent.trim()))mark(el,"mael-v16-price");
        }
        for(const el of card.querySelectorAll("button,a[href],[role='button']")){
          if(/^(comprar(?: agora)?|ver produto|adicionar ao carrinho)$/i.test(el.textContent.trim())&& !el.matches(":disabled,[aria-disabled='true']"))mark(el,"mael-v16-buy");
        }
      }
    }
    // Remove old grid classes when a native pagination/filter changes its children.
    for(const node of nativeMarked){
      if(node.matches(".mael-v16-product-grid,.mael-v16-category-grid")&&
         ![...node.children].filter(el=>!el.hasAttribute("data-mael-v36-mirror")).every(el=>cards.has(el)))node.classList.remove("mael-v16-product-grid","mael-v16-category-grid");
    }
    const parents=new Set([...cards.keys()].map(el=>el.parentElement));
    for(const parent of parents){
      if(!parent||parent===area||!eligible(parent))continue;
      const kids=[...parent.children].filter(el=>!el.hasAttribute("data-mael-v36-mirror"));
      if(kids.length>=2&&kids.every(el=>cards.has(el))){
        const types=new Set(kids.map(el=>cards.get(el)));
        if(types.size===1)mark(parent,types.has("product")?"mael-v16-product-grid":"mael-v16-category-grid");
      }
    }
  }
  function updateHelp(hero){
    if(document.getElementById("mael-v22-delivery"))return;
    const section=document.createElement("section");section.id="mael-v22-delivery";
    const title=document.createElement("h2");title.textContent="Como funciona a entrega";
    section.append(title);
    const steps=document.createElement("div");steps.className="mael-v22-steps";
    for(const [heading,body] of [["Escolha seu produto","Confira a descrição e as condições do produto no catálogo."],["Faça seu pedido","Use os controles e as formas de pagamento disponibilizados pela loja."],["Confira as instruções","Após a compra, siga as instruções do pedido e os prazos informados no produto."]]){
      const box=document.createElement("article"),h=document.createElement("h3"),p=document.createElement("p");h.textContent=heading;p.textContent=body;box.append(h,p);steps.append(box);
    }
    section.append(steps);
    const faq=document.createElement("h2");faq.textContent="Perguntas frequentes";section.append(faq);
    for(const [q,a] of [["Onde vejo o valor e a disponibilidade?","Na página original de cada produto."],["Posso comprar vários produtos?","Use o carrinho da loja, quando disponível para o produto."],["Qual é o prazo de entrega?","Consulte as condições informadas no produto e no pedido."]]){
      const detail=document.createElement("details"),summary=document.createElement("summary"),p=document.createElement("p");summary.textContent=q;p.textContent=a;detail.append(summary,p);section.append(detail);
    }
    const footer=document.querySelector("footer,[role='contentinfo']");
    if(footer&&!hero.contains(footer))footer.before(section);else (hero.parentElement||document.body).append(section);
  }
  function setupMobileChrome(hero){
    const row=hero.querySelector(".mael-v33-main-inner"),nav=row?.querySelector(".mael-nav");
    if(!row||!nav)return;
    const actions=document.createElement("div");actions.className="mael-v43-mobile-actions";
    const cart=document.createElement("button");cart.type="button";cart.className="mael-v43-mobile-cart";cart.setAttribute("aria-label","Carrinho");cart.append(productIcon("cart"));
    const count=document.createElement("span");count.className="mael-v43-mobile-count";count.hidden=true;cart.append(count);
    cart.addEventListener("click",()=>{const original=hero.querySelector('[data-native="cart"]');if(original&&!original.hidden)original.click();});
    const menu=document.createElement("button");menu.type="button";menu.className="mael-v43-menu-toggle";menu.setAttribute("aria-label","Abrir menu");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-controls","mael-v43-nav");
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("aria-hidden","true");const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d","M3 5h18M3 12h18M3 19h18");svg.append(path);menu.append(svg);
    menu.setAttribute("aria-controls","mael-v44-drawer");
    menu.setAttribute("aria-haspopup","dialog");
    menu.addEventListener("click",()=>openMobileDrawer(hero,menu));
    actions.append(cart,menu);row.append(actions);
    const account=hero.querySelector('[data-native="account"]');account?.setAttribute("aria-label","Minha conta");
    const originalCart=hero.querySelector('[data-native="cart"]');originalCart?.setAttribute("aria-label","Carrinho");
  }
  let drawerOrigin=null;
  function closeMobileDrawer(restore=true){
    const drawer=document.getElementById("mael-v44-drawer");
    if(drawer?.open){if(typeof drawer.close==="function")drawer.close();else drawer.removeAttribute("open");}
    root.classList.remove("mael-v44-menu-open");
    if(drawerOrigin){drawerOrigin.setAttribute("aria-expanded","false");drawerOrigin.setAttribute("aria-label","Abrir menu");if(restore&&drawerOrigin.isConnected)drawerOrigin.focus();}
    drawerOrigin=null;
  }
  function categoryIcon(name){
    const n=name.toLowerCase();
    const path=/windows|office|licen[çc]a/.test(n)?"M15 3a5 5 0 0 0-4 8L3 19v2h4v-3h3v-3l4-4a5 5 0 0 0 1-8Z M16 7h.01":/intelig|automa|(?:^|\s)ia(?:\s|$)/.test(n)?"M7 7h10v10H7z M9 9h6v6H9z M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4":/stream|v[íi]deo|tv|filme/.test(n)?"M3 7h18v13H3z M8 3l4 4 4-4":/gift|presente/.test(n)?"M3 8h18v4H3z M5 12v9h14v-9 M12 8v13 M12 8C5 8 5 2 8 3c2 0 4 5 4 5s2-5 4-5c3-1 3 5-4 5":/recarga|gigas|free fire/.test(n)?"M13 2 4 14h7l-1 8 10-12h-7z":/jogo|game|steam|xbox/.test(n)?"M7 7h10c3 0 5 5 5 9 0 3-3 3-6-1H8c-3 4-6 4-6 1 0-4 2-9 5-9Z M6 11v4m-2-2h4m8-1h.01m3 2h.01":/design|vpn|acesso/.test(n)?"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M8 12l3 3 5-6":"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z";
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const [k,v] of Object.entries({viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linejoin":"round","stroke-linecap":"round","aria-hidden":"true"}))svg.setAttribute(k,v);
    const p=document.createElementNS(svg.namespaceURI,"path");p.setAttribute("d",path);svg.append(p);return svg;
  }
  function openMobileDrawer(hero,menu){
    let drawer=document.getElementById("mael-v44-drawer");
    if(!drawer){
      drawer=document.createElement("dialog");drawer.id="mael-v44-drawer";drawer.setAttribute("aria-label","Menu da loja");drawer.setAttribute("aria-modal","true");
      drawer.addEventListener("cancel",ev=>{ev.preventDefault();closeMobileDrawer();});
      drawer.addEventListener("close",()=>{if(!drawer.open&&drawerOrigin)closeMobileDrawer();});
      drawer.addEventListener("click",ev=>{if(ev.target===drawer){const r=drawer.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeMobileDrawer();}});
      drawer.addEventListener("keydown",ev=>{
        if(ev.key==="Escape"){ev.preventDefault();closeMobileDrawer();return;}
        if(ev.key!=="Tab")return;
        const items=[...drawer.querySelectorAll("button:not([disabled]),a[href]")].filter(el=>!el.hidden);
        if(!items.length)return;
        if(ev.shiftKey&&document.activeElement===items[0]){ev.preventDefault();items.at(-1).focus();}
        else if(!ev.shiftKey&&document.activeElement===items.at(-1)){ev.preventDefault();items[0].focus();}
      });
      document.body.append(drawer);
    }
    const build=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text!==undefined)el.textContent=text;return el;};
    const content=build("div","mael-v44-content");
    const head=build("div","mael-v44-head");
    const logo=hero.querySelector(".mael-v33-logo")?.cloneNode(true);if(logo)head.append(logo);
    const brand=build("strong","mael-v44-brand");brand.append(document.createTextNode("MAEL "),build("span","","STORE"));head.append(brand);
    const close=build("button","mael-v44-close","×");close.type="button";close.setAttribute("aria-label","Fechar menu");close.addEventListener("click",()=>closeMobileDrawer());head.append(close);content.append(head);
    const nav=build("nav","mael-v44-navigation");nav.setAttribute("aria-label","Navegação");
    for(const original of hero.querySelectorAll(".mael-nav button[data-go]")){
      if(original.hidden)continue;
      const item=build("button","mael-v44-nav-item",original.textContent.trim());item.type="button";
      if(original.dataset.go==="top"){item.classList.add("mael-v44-current");item.setAttribute("aria-current","page");}
      item.addEventListener("click",()=>{closeMobileDrawer(false);original.click();});nav.append(item);
    }
    content.append(nav);
    const cats=build("section","mael-v44-categories");cats.append(build("h2","","COMPRAR POR CATEGORIA"));
    for(const original of hero.querySelectorAll(".mael-v33-category-list > :is(a,button)")){
      const name=original.textContent.trim();if(!name)continue;
      const all=original.matches("button");
      const item=build(all?"button":"a","mael-v44-category"+(all?" mael-v44-all":""));if(all)item.type="button";else item.href=original.href;
      item.append(categoryIcon(all?"":name),build("span","mael-v44-category-name",name));
      const raw=original.dataset.maelCategoryCount;
      if(raw&&/^\d+$/.test(raw))item.append(build("span","mael-v44-count",raw));
      item.addEventListener("click",ev=>{if(all){ev.preventDefault();closeMobileDrawer(false);original.click();}else closeMobileDrawer(false);});
      cats.append(item);
    }
    content.append(cats);
    const foot=build("footer","mael-v44-footer");
    const support=floatTargets.whatsapp;
    if(support?.isConnected){
      const link=build("a","mael-v44-support");link.href=support.href;link.target="_blank";link.rel="noopener noreferrer";link.append(productIcon("chat"),build("span","","Suporte WhatsApp"));foot.append(link);
    }else{
      const original=hero.querySelector('.mael-nav [data-go="contact"]');
      if(original&&!original.hidden){const btn=build("button","mael-v44-support");btn.type="button";btn.append(productIcon("chat"),build("span","","Atendimento"));btn.addEventListener("click",()=>{closeMobileDrawer(false);original.click();});foot.append(btn);}
    }
    foot.append(build("p","","© "+new Date().getFullYear()+" MAEL STORE. Todos os direitos reservados."));content.append(foot);
    drawer.replaceChildren(content);drawerOrigin=menu;menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Fechar menu");root.classList.add("mael-v44-menu-open");
    if(!drawer.open){if(typeof drawer.showModal==="function")drawer.showModal();else drawer.setAttribute("open","");}
    drawer.scrollTop=0;close.focus();
  }
  function renderOriginalChrome(hero){
    const chrome=hero.querySelector(".mael-v33-chrome");
    if(!chrome)return;
    const header=[...document.querySelectorAll("header,[role='banner']")].find(el=>!el.closest("#mael-preview-home"));
    const native=[...(header?.querySelectorAll("a[href],button,[role='button']")||[])];
    function match(kind){
      const patterns={cart:/\b(carrinho|cart|sacola|basket)\b/i,account:/\b(minha conta|conta|account|perfil|profile|entrar|login)\b/i,orders:/\b(pedidos|orders|compras)\b/i,contact:/\b(contato|suporte|atendimento|contact|whatsapp)\b/i};
      const paths={cart:/^\/(?:cart|carrinho|basket)(?:\/|$)/i,account:/^\/(?:account|conta|login|profile|perfil)(?:\/|$)/i,orders:/^\/(?:orders|pedidos)(?:\/|$)/i,contact:/^\/(?:contact|contato|suporte|support)(?:\/|$)/i};
      const list=kind==="contact"||kind==="orders"?[...native,...document.querySelectorAll("footer a[href],footer button")]:native;
      return list.find(el=>{if(el.closest("#mael-preview-home"))return false;let path="";try{const u=new URL(el.getAttribute("href")||"",location.origin);if(u.origin===location.origin)path=u.pathname;}catch{}return paths[kind].test(path)||patterns[kind].test([el.getAttribute("aria-label"),el.getAttribute("title"),el.textContent.trim()].filter(Boolean).join(" "));});
    }
    const account=match("account"),cart=match("cart"),orders=match("orders"),contact=match("contact");
    for(const [kind,el] of [["account",account],["cart",cart],["orders",orders],["contact",contact]]){
      const btn=chrome.querySelector('[data-native="'+kind+'"],[data-go="'+kind+'"]');if(!btn)continue;
      btn.hidden=!el;
      if(el){btn.onclick=ev=>{ev.preventDefault();ev.stopPropagation();el.click();};}
    }
    const logo=header?.querySelector('a[href="/"] img, a[href="https://88u23u8ifj.erbystores.com/"] img, img[alt*="mael" i]');
    const logoBox=chrome.querySelector(".mael-v33-logo");
    const logoSrc=logo&&imageFor(logo);
    if(logoSrc&&logoBox.dataset.src!==logoSrc){const img=document.createElement("img");img.src=logoSrc;img.alt="MAEL STORE";logoBox.replaceChildren(img);logoBox.dataset.src=logoSrc;}
    const count=cart?.querySelector('[data-cart-count],[aria-label*="itens" i],span');
    const raw=(count?.getAttribute("data-cart-count")||count?.textContent||"").trim();
    const badge=chrome.querySelector(".mael-v33-cart-count");
    if(badge){badge.hidden=!/^\d+$/.test(raw);if(!badge.hidden&&badge.textContent!==raw)badge.textContent=raw;}
    const mobileCart=chrome.querySelector(".mael-v43-mobile-cart"),mobileCount=chrome.querySelector(".mael-v43-mobile-count");
    if(mobileCart)mobileCart.hidden=!cart;
    if(mobileCount){mobileCount.hidden=!/^\d+$/.test(raw);if(!mobileCount.hidden&&mobileCount.textContent!==raw)mobileCount.textContent=raw;}
    // Only conceal the native header if all visible commerce controls can be reached.
    // If a native dialog/menu is open, CSS restores the original header.
    const unmapped=native.some(el=>{if(el===account||el===cart||el===orders||el===contact||el.matches('a[href="/"]')||el.querySelector("img"))return false;const label=(el.getAttribute("aria-label")||el.textContent||"").trim();return !!label&&!/^(início|inicio|home|loja|produtos|categorias|menu|buscar|pesquisar)$/i.test(label);});
    if(header&&account&&cart&&!unmapped)header.classList.add("mael-v33-native-covered");else header?.classList.remove("mael-v33-native-covered");
    const category=chrome.querySelector(".mael-v33-category-button"),list=chrome.querySelector(".mael-v33-category-list");
    const cats=[...new Map([...document.querySelectorAll(".mael-v16-category-card a[href],a[href]")].filter(el=>!el.closest("#mael-preview-home,#mael-v44-drawer")&&nativeHref(el)?.type==="category").map(el=>[nativeHref(el).path,{href:el.href,name:(el.getAttribute("data-category-name")||el.textContent.trim()||el.querySelector("img")?.alt||"").trim(),count:(el.getAttribute("data-product-count")||el.getAttribute("data-category-count")||"").trim()}])).values()].filter(x=>x.name);
    const sig=JSON.stringify(cats);
    if(list.dataset.sig!==sig){list.replaceChildren();list.dataset.sig=sig;
      const all=document.createElement("button");all.type="button";all.textContent="Todas as categorias";all.onclick=()=>{list.hidden=true;category.setAttribute("aria-expanded","false");navigate("categories");};list.append(all);
      for(const p of cats){const link=document.createElement("a");link.href=p.href;link.textContent=p.name;if(/^\d+$/.test(p.count||""))link.dataset.maelCategoryCount=p.count;list.append(link);}
    }
    category.onclick=()=>{list.hidden=!list.hidden;category.setAttribute("aria-expanded",String(!list.hidden));};
    const form=chrome.querySelector(".mael-v33-search"),input=form.querySelector("input");
    form.onsubmit=ev=>{
      ev.preventDefault();
      const source=findSearch();
      if(source&&source!==input){
        const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;
        if(setter)setter.call(source,input.value);else source.value=input.value;
        source.dispatchEvent(new Event("input",{bubbles:true}));source.dispatchEvent(new Event("change",{bubbles:true}));
        source.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",bubbles:true}));
        if(!source.closest(".mael-v33-native-covered"))source.focus();
      }else navigate("products");
    };
  }
  // Native cards retain their original nodes and events. Their visible sibling is
  // the exact same sectionCard component used by highlights/offers; no second catalogue.
  const unifiedCards=new Map();
  function removeUnifiedCard(source){
    const record=unifiedCards.get(source);record?.slot.remove();
    source.classList.remove("mael-v36-source");unifiedCards.delete(source);
  }
  function clearUnifiedCards(){for(const source of [...unifiedCards.keys()])removeUnifiedCard(source);}
  function syncUnifiedCards(){
    const route=classifyRoute();
    if(route!=="home"&&route!=="catalog"){clearUnifiedCards();return;}
    const sources=new Set(document.querySelectorAll(".mael-v16-product-card"));
    for(const source of [...unifiedCards.keys()])if(!source.isConnected||!sources.has(source)||!eligible(source))removeUnifiedCard(source);
    for(const source of sources){
      const p=cardRecord(source),parent=source.parentElement;
      if(!p||!parent||!eligible(source)||parent.closest("a,button,[role='button'],form,dialog,[role='dialog']")||parent.matches("ul,ol,table,tbody,tr,select")){
        removeUnifiedCard(source);continue;
      }
      // Do not replace products with ambiguous displayed prices or interactive options.
      if(source.querySelector("form,input,select,textarea,[aria-haspopup='dialog']")){
        removeUnifiedCard(source);continue;
      }
      const sig=JSON.stringify(p);
      let entry=unifiedCards.get(source);
      if(!entry||entry.sig!==sig||entry.slot.parentElement!==parent||source.nextElementSibling!==entry.slot){
        const slot=document.createElement("div");slot.className="mael-v36-slot mael-v25-section";slot.dataset.maelV36Mirror="1";
        slot.append(sectionCard(p));entry?.slot.remove();
        source.after(slot);entry={slot,sig};unifiedCards.set(source,entry);
      }
      source.classList.add("mael-v36-source");
    }
  }
  // Fixed shortcuts use existing storefront controls, never a fabricated checkout or support number.
  let floatTargets={};
  function renderFloatingActions(){
    const route=classifyRoute();
    let panel=document.getElementById("mael-v39-floating");
    if(!["home","catalog","product"].includes(route)){panel?.remove();floatTargets={};return;}
    const header=[...document.querySelectorAll("header,[role='banner']")].find(el=>!el.closest("#mael-preview-home"));
    const native=[...header?.querySelectorAll("a[href],button,[role='button']")||[]];
    function nativeTarget(kind){
      const path=kind==="account"?/^\/(?:account|conta|login|profile|perfil)(?:\/|$)/i:/^\/(?:cart|carrinho|basket)(?:\/|$)/i;
      const label=kind==="account"?/^(?:minha conta|conta|account|perfil|profile|entrar|login)$/i:/^(?:carrinho|cart|sacola|basket)(?:\s*\d+)?$/i;
      return native.find(el=>{try{if(el.matches("a[href]")){const u=new URL(el.href,location.origin);if(u.origin===location.origin&&path.test(u.pathname))return true;}}catch{}return label.test((el.getAttribute("aria-label")||el.getAttribute("title")||el.textContent).trim());});
    }
    const account=nativeTarget("account"),cart=nativeTarget("cart");
    const whatsapp=[...document.querySelectorAll("a[href]")].find(el=>{
      if(el.closest("#mael-v39-floating,#mael-preview-home,[data-mael-v36-mirror]"))return false;
      try{const u=new URL(el.href);return u.protocol==="https:"&&["wa.me","api.whatsapp.com","web.whatsapp.com"].includes(u.hostname.toLowerCase());}catch{return false;}
    });
    floatTargets={account,cart,whatsapp};
    if(!account&&!cart&&!whatsapp){panel?.remove();return;}
    if(!panel){
      panel=document.createElement("aside");panel.id="mael-v39-floating";panel.setAttribute("aria-label","Atalhos da loja");
      for(const [kind,label,icon] of [["account","Perfil","user"],["cart","Comprar","cart"],["whatsapp","Dúvidas? Fale conosco!","chat"]]){
        const button=document.createElement("button");button.type="button";button.dataset.float=kind;button.setAttribute("aria-label",label);button.append(productIcon(icon));
        const text=document.createElement("span");text.textContent=label;button.append(text);
        button.addEventListener("click",()=>{const target=floatTargets[kind];if(target?.isConnected)target.click();});
        panel.append(button);
      }
      document.body.append(panel);
    }
    for(const kind of ["account","cart","whatsapp"]){const button=panel.querySelector('[data-float="'+kind+'"]');button.hidden=!floatTargets[kind];}
  }
  window.matchMedia("(max-width:767px)").addEventListener?.("change",ev=>{if(!ev.matches)closeMobileDrawer();});
  function sync(){
    document.getElementById("mael-v32-catalog")?.remove();
    root.removeAttribute("data-mael-v32-catalog");
    for(const el of document.querySelectorAll(".mael-v32-replaced"))el.classList.remove("mael-v32-replaced");
    styleNative();
    syncUnifiedCards();
    if(["home","catalog"].includes(classifyRoute())){
      const main=document.querySelector("main,[role='main']");
      if(main)mark(main,"mael-v42-shell");
      for(const grid of document.querySelectorAll(".mael-v16-product-grid,.mael-v16-category-grid")){
        for(let n=grid.parentElement;n&&n!==document.body&&n!==main;n=n.parentElement){
          if(n.matches("header,footer,nav,form,dialog,[role='dialog'],[aria-modal='true']"))break;
          if(n.querySelector("form,dialog,[role='dialog']"))break;
          mark(n,"mael-v42-shell");
        }
      }
    }
    preparePanels();
    renderFloatingActions();
    if(classifyRoute()==="catalog")collectProducts();
    let hero=document.getElementById("mael-preview-home");
    if(!isPreview()){closeMobileDrawer(false);document.getElementById("mael-v44-drawer")?.remove();if(!classifyRoute()||classifyRoute()==="cart")closePanels();root.removeAttribute("data-mael-preview");document.querySelectorAll(".mael-v33-native-covered").forEach(el=>el.classList.remove("mael-v33-native-covered"));root.removeAttribute("data-mael-v32-catalog");hero?.remove();document.getElementById("mael-v21-offers")?.remove();document.getElementById("mael-v25-highlights")?.remove();highlightSignature="";document.getElementById("mael-v22-delivery")?.remove();offerSignature="";clearTimer();slides=[];signature="";return;}
    root.setAttribute("data-mael-preview","1");
    updateNativeSections();
    const mount=document.getElementById("mael-hero-mount");
    const nativeHome=document.querySelector(".sc-bce61202-0.eqzQsx")||document.querySelector(".sc-bce61202-0");
    if(hero){if(mount&&hero.parentElement!==mount)mount.appendChild(hero);else if(!mount&&nativeHome&&!nativeHome.contains(hero))nativeHome.prepend(hero);updateCoverflow(hero);updateOfferNav();updateHelp(hero);renderOriginalChrome(hero);preparePanels();return;}
    if(mounts>=8)return;
    const main=document.querySelector("main,[role='main']");
    const footer=document.querySelector("footer,[role='contentinfo']");
    const header=document.querySelector("header,[role='banner']");
    hero=make();
    if(mount)mount.appendChild(hero);
    else if(nativeHome)nativeHome.prepend(hero);
    else if(main)main.prepend(hero);
    else if(footer)footer.before(hero);
    else if(header)header.after(hero);
    else if(document.body)document.body.prepend(hero);
    else return;
    mounts++;
    updateCoverflow(hero);
    updateOfferNav();
    updateHelp(hero);
    renderOriginalChrome(hero);preparePanels();
  }
  // One click-controlled action panel across native, featured and offer cards.
  const panelCardSelector=".mael-v25-card,.mael-v23-product:not(.mael-v36-source)";
  const panelSelector=".mael-v25-tray,.mael-v23-tray";
  let panelSerial=0;
  function panelTrigger(card){
    return card.querySelector(".mael-v25-image-link")||
      [...card.querySelectorAll("a[href]")].find(a=>!a.closest("[data-mael-card-extra]")&&nativeHref(a)?.type==="product"&&a.querySelector("img"))||
      card.querySelector(".mael-v23-image")||card.querySelector(".mael-v23-title");
  }
  function preparePanels(){
    for(const card of document.querySelectorAll(panelCardSelector)){
      const tray=card.querySelector(panelSelector),trigger=panelTrigger(card);
      if(!tray||!trigger)continue;
      if(!tray.id)tray.id="mael-card-panel-"+(++panelSerial);
      if(!trigger.matches("a,button,[tabindex]"))trigger.tabIndex=0;
      trigger.setAttribute("aria-controls",tray.id);
      const open=card.classList.contains("mael-card-open");
      trigger.setAttribute("aria-expanded",String(open));
      tray.setAttribute("aria-hidden",String(!open));tray.inert=!open;
    }
  }
  function setPanel(card,open){
    const tray=card.querySelector(panelSelector);if(!tray)return;
    card.classList.toggle("mael-card-open",open);
    const trigger=panelTrigger(card);trigger?.setAttribute("aria-expanded",String(open));
    tray.setAttribute("aria-hidden",String(!open));tray.inert=!open;
  }
  function closePanels(except=null){
    for(const card of document.querySelectorAll(".mael-card-open"))if(card!==except)setPanel(card,false);
  }
  function togglePanel(card){
    const open=!card.classList.contains("mael-card-open");
    closePanels(card);setPanel(card,open);
  }
  function initCardPanels(){
    document.addEventListener("click",ev=>{
      if(!root.hasAttribute("data-mael-store-page")||!(ev.target instanceof Element))return;
      const target=ev.target,card=target.closest(panelCardSelector);
      if(!card||!card.querySelector(panelSelector)){closePanels();return;}
      if(target.closest(panelSelector))return;
      if(target.closest(".mael-v25-actions,.mael-v23-buy,.mael-v23-detail,.mael-v16-buy,button,input,select,textarea,[role='button']")){closePanels();return;}
      const link=target.closest("a[href]");
      if(link&&link!==card&&!link.querySelector("img")&&!target.closest(".mael-v25-name,.mael-v23-title")&&!link.closest(".mael-v25-body")){closePanels();return;}
      if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
      ev.preventDefault();ev.stopPropagation();togglePanel(card);
    },true);
    document.addEventListener("keydown",ev=>{
      if(ev.key==="Escape"){const card=document.querySelector(".mael-card-open");if(card){closePanels();panelTrigger(card)?.focus();}return;}
      if(!(ev.target instanceof Element)||!root.hasAttribute("data-mael-store-page"))return;
      const card=ev.target.closest(panelCardSelector);
      if(!card||ev.target!==panelTrigger(card)||!["Enter"," "].includes(ev.key))return;
      ev.preventDefault();ev.stopPropagation();togglePanel(card);
    },true);
  }
  function start(){
    if(location.hostname!=="88u23u8ifj.erbystores.com")return;
    initCardPanels();
    sync();
    if(isPreview())loadHighlights();
    let previousPath=location.pathname;
    setInterval(()=>{if(location.pathname!==previousPath){previousPath=location.pathname;sync();if(isPreview())loadHighlights();}},900);
    setInterval(()=>{if(isPreview()&&!document.hidden)loadHighlights();},300000);
    let queued=false;
    const observer=new MutationObserver(()=>{
      if(queued)return;queued=true;
      requestAnimationFrame(()=>{queued=false;sync();});
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["src","srcset","data-src","data-srcset","data-lazy-src","data-original","data-url","data-image"]});
    window.addEventListener("popstate",sync);
    window.addEventListener("pageshow",sync);
    document.addEventListener("load",ev=>{if(ev.target instanceof HTMLImageElement&&!ev.target.closest("#mael-preview-home"))sync();},true);
    for(const delay of [500,1500,3500,7000,12000])setTimeout(sync,delay);
    if(new URLSearchParams(location.search).get("mael-theme-test")==="1"){
      const report=()=>{
        const badge=document.getElementById("mael-theme-test");
        if(!badge)return;
        const nativeLinks=[...document.querySelectorAll("a[href]")].filter(a=>!a.closest("#mael-preview-home")&&/\/(product|produto|products|produtos)\//i.test(a.getAttribute("href")||"")).length;
        badge.textContent="V40 | Ofertas: "+document.querySelectorAll(".mael-v18-offer").length+" | Imagens: "+collectProducts().filter(p=>p.image).length+" | Cards: "+document.querySelectorAll(".mael-v16-product-card").length+" | Categorias: "+document.querySelectorAll(".mael-v16-category-card").length+" | "+feedState+" | Links produtos: "+nativeLinks+" | Carrossel: "+collectProducts().length+" | Home: "+(document.querySelector(".sc-bce61202-0")?"OK":"alternativa");
      };
      setTimeout(report,2500);setTimeout(report,8000);
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
