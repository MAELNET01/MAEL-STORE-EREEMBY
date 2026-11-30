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




/* V24: preserve native image geometry and resolve lazy-loaded images. */
(() => {
  "use strict";
  if (window.__maelThemeV24) return;
  window.__maelThemeV24 = true;
  const root=document.documentElement;
  const isPreview=()=>location.hostname==="88u23u8ifj.erbystores.com" &&
    location.pathname==="/";
  const findSearch=()=>document.querySelector('input[type="search"],input[placeholder*="Pesquisar" i],input[placeholder*="Buscar" i]');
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
      <div class="mael-info" aria-label="Navegação da loja"><span>Produtos digitais</span><span>Catálogo</span><span>MAEL STORE</span></div>
      <div class="mael-nav" aria-label="Navegação"><button type="button" data-go="top">Início</button><button type="button" data-go="products">Loja</button><button type="button" data-go="categories">Categorias</button></div>
      <section class="hero" aria-label="Produtos digitais">
        <svg class="vault-art" viewBox="0 0 1400 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs><linearGradient id="maelGold"><stop stop-color="#a67625"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#806021"/></linearGradient><linearGradient id="maelTeal"><stop stop-color="#0b3949"/><stop offset="1" stop-color="#34d399"/></linearGradient><filter id="maelGlow"><feGaussianBlur stdDeviation="9"/></filter></defs>
          <path d="M1220 10 1050 285 1160 285 990 620 1310 240 1180 240 1350 10Z" fill="none" stroke="#22ffc3" stroke-width="19" filter="url(#maelGlow)"/><path d="M1220 10 1050 285 1160 285 990 620 1310 240 1180 240 1350 10Z" fill="#22ffc320" stroke="#51ffd0" stroke-width="3"/>
          <g fill="#102a3a" stroke="url(#maelGold)" stroke-width="3"><path d="M470 420 690 335 920 402 706 490Z"/><path d="M470 420 470 560 706 625 706 490Z"/><path d="M706 490 920 402 920 548 706 625Z"/><path d="M470 420 570 240 910 190 920 402 690 335Z" fill="#153b44"/></g>
          <g stroke="#e7c468" stroke-width="2" fill="none" opacity=".9"><path d="M500 470 560 487 560 535 630 552 630 580M725 530 790 505 790 558 870 530M610 270 680 260 715 330 840 308M110 520 240 470 290 385 365 340"/><circle cx="190" cy="160" r="32"/><circle cx="340" cy="270" r="24"/><circle cx="1020" cy="120" r="27"/><path d="M170 160h40m-20-20v40M340 246v48m-24-24h48"/></g>
          <g fill="none" stroke="#3de8c2" stroke-width="2"><rect x="70" y="90" width="104" height="110" rx="9" transform="rotate(-8 120 145)"/><rect x="210" y="260" width="102" height="82" rx="9"/><path d="M130 530v-76h28v76m20 0V413h30v117m20 0V360h30v170m20 0V310h30v220"/></g>
        </svg>
        <div class="glass"><h1>Produtos Digitais</h1><button class="cta" type="button" data-go="products">Explorar Catálogo Completo <span aria-hidden="true">→</span></button><button class="mael-v22-secondary" type="button" data-go="delivery">Como Funciona a Entrega</button></div>
      </section>`;
    el.addEventListener("click",ev=>{
      const b=ev.target.closest("button[data-go]");if(!b)return;
      if(b.dataset.go==="top"){window.scrollTo({top:0});return;}navigate(b.dataset.go);
    });
    return el;
  }
  // Derive highlights exclusively from product links rendered by Ereemby.
  // The real catalog is left intact; checkout always uses the original URL.
  let slides=[],active=0,signature="",timer=null,paused=false,touchX=null;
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
  function collectNativeProducts(){
    const records=new Map();
    const area=document.getElementById("mael-native-products")||document.querySelector(".sc-bce61202-0")||document;
    const candidates=[...new Set([...area.querySelectorAll("a[href]"),...document.querySelectorAll("a[href]")])];
    const productPath=/^\/(?:product|produto|products|produtos)\/[^/]+(?:\/[^/]+)?\/?$/i;
    const ignored="#mael-preview-home,#mael-v21-offers,[data-mael-card-extra],header,footer,nav,[role='dialog']";
    function productURL(link){
      try{const u=new URL(link.getAttribute("href"),location.origin);return u.origin===location.origin&&productPath.test(u.pathname)?u:null;}catch{return null;}
    }
    function imageFor(img){
      // Prefer lazy-loading attributes over a temporary placeholder src.
      const values=[img.getAttribute("data-src"),img.getAttribute("data-lazy-src"),img.getAttribute("data-original"),img.currentSrc,img.getAttribute("src")];
      for(const list of [img.getAttribute("data-srcset"),img.getAttribute("srcset")]){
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
    const images=new Map(localImages().map(p=>[linkKey(p.href),p]));
    for(const p of native)if(p.image)images.set(linkKey(p.href),{href:p.href,image:p.image});
    if(native.length)try{sessionStorage.setItem(imageCacheKey,JSON.stringify({time:Date.now(),items:[...images.values()].slice(-100)}));}catch{}
    if(feed!==null){
      const merged=feed.map(p=>({...p,image:p.image||images.get(linkKey(p.href))?.image||null}));
      const known=new Set(merged.map(p=>linkKey(p.href)));
      // Prefer images on public native cards to blank slots, never invent assets.
      return [...merged.filter(p=>p.image),...native.filter(p=>p.image&&!known.has(linkKey(p.href))),...merged.filter(p=>!p.image)].slice(0,8);
    }
    return native.slice(0,8);
  }
  function clearTimer(){if(timer!==null)clearInterval(timer);timer=null;}
  function schedule(){
    clearTimer();
    if(slides.length>1&&!paused&&!document.hidden&&!reduced.matches)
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
      card.style.setProperty("--cf-y",(sign*(dist===1?-18:-26))+"deg");
      card.style.zIndex=String(30-10*Math.min(dist,3));
      card.dataset.distance=String(Math.min(dist,3));
      card.dataset.active=String(dist===0);
      card.setAttribute("aria-hidden",dist>2?"true":"false");
      card.tabIndex=dist===0?0:-1;
      card.querySelector("a").tabIndex=dist===0?0:-1;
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
    const section=document.createElement("div");section.id="mael-coverflow";
    section.setAttribute("aria-label","Produtos em destaque");
    section.setAttribute("aria-roledescription","carrossel");
    const stage=document.createElement("div");stage.className="mael-cover-stage";
    slides.forEach((product,i)=>{
      const card=document.createElement("div");card.className="mael-cover-card";
      const link=document.createElement("a");link.href=product.href;
      const img=product.image?document.createElement("img"):document.createElement("div");if(product.image){img.src=product.image;img.alt=product.name;img.decoding="async";img.addEventListener("error",()=>{const fallback=document.createElement("div");fallback.className="mael-cover-no-image";fallback.textContent=product.name;img.replaceWith(fallback);},{once:true});}else{img.className="mael-cover-no-image";img.textContent=product.name;img.style.cssText="flex:1;display:grid;place-items:center;padding:16px;background:linear-gradient(145deg,#0b1728,#0f766e);color:#fff;text-align:center;font-weight:700;overflow:hidden";}
      const body=document.createElement("div");body.className="mael-cover-body";
      const name=document.createElement("h3");name.textContent=product.name;body.append(name);
      if(product.price){const price=document.createElement("strong");price.textContent=product.price;body.append(price);}
      const cta=document.createElement("span");cta.className="mael-cover-cta";cta.textContent="Ver produto";body.append(cta);
      link.append(img,body);card.append(link);stage.append(card);
      card.addEventListener("click",ev=>{if(i!==active){ev.preventDefault();selectSlide(i);schedule();}});
    });
    section.append(stage);
    if(slides.length>1){
      for(const [delta,label,arrow,side] of [[-1,"Anterior","‹","left"],[1,"Próximo","›","right"]]){
        const b=document.createElement("button");b.type="button";b.className="mael-cover-arrow "+side;
        b.setAttribute("aria-label",label);b.textContent=arrow;
        b.addEventListener("click",()=>{selectSlide(active+delta);schedule();});section.append(b);
      }
      const dots=document.createElement("div");dots.className="mael-cover-dots";
      slides.forEach((p,i)=>{const b=document.createElement("button");b.type="button";b.className="mael-cover-dot";b.setAttribute("aria-label",p.name);b.addEventListener("click",()=>{selectSlide(i);schedule();});dots.append(b);});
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
    const cta=glass?.querySelector(":scope > .cta");
    if(cta)glass.insertBefore(section,cta);else glass?.append(section);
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
    for(const el of nativeMarked){
      for(const cls of [...el.classList])if(/^mael-v(?:16|17|18|19|20|21|22|23)-/.test(cls))el.classList.remove(cls);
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
  function offerPrices(card){
    const previous=[...card.querySelectorAll("del,s,[data-compare-price]")].map(money).filter(x=>x!==null);
    const current=[...card.querySelectorAll("span,strong,b,p,[data-price]")].filter(el=>!el.children.length&&!el.closest("del,s,[data-compare-price]")).map(money).filter(x=>x!==null);
    const old=[...new Set(previous)],now=[...new Set(current)];
    return old.length===1&&now.length===1&&old[0]>now[0]?{old:old[0],now:now[0]}:null;
  }
  function markOffer(card){
    const valid=!!offerPrices(card);
    if(valid)mark(card,"mael-v18-offer");else card.classList.remove("mael-v18-offer");
    for(const el of card.querySelectorAll("del,s,[data-compare-price]"))if(money(el)!==null)mark(el,"mael-v18-old-price");
  }
  let offerSignature="";
  function updateOfferNav(){
    const hero=document.getElementById("mael-preview-home");
    const nav=hero?.querySelector(".mael-nav");
    if(!nav)return;
    const items=new Map();
    for(const card of document.querySelectorAll(".mael-v16-product-card.mael-v18-offer")){
      if(!eligible(card)||card.closest("[hidden],[aria-hidden='true']"))continue;
      const prices=offerPrices(card);
      if(!prices)continue;
      const links=[...(card.matches("a[href]")?[card]:[]),...card.querySelectorAll("a[href]")].filter(a=>nativeHref(a)?.type==="product");
      const keys=[...new Set(links.map(a=>nativeHref(a).path))];
      if(keys.length!==1||items.has(keys[0]))continue;
      const title=card.querySelector("h2,h3,h4,[data-product-name]");
      const name=(title?.textContent||"").trim();
      if(!name||/\[teste\]|mael-teste/i.test(name))continue;
      items.set(keys[0],{href:links[0].href,name:name.slice(0,160),...prices});
      if(items.size>=8)break;
    }
    const records=[...items.values()];
    let button=nav.querySelector("[data-go='offers']");
    let section=document.getElementById("mael-v21-offers");
    if(!records.length){
      button?.remove();section?.remove();offerSignature="";return;
    }
    if(!button){
      button=document.createElement("button");button.type="button";button.dataset.go="offers";button.textContent="Ofertas";nav.append(button);
    }
    const next=JSON.stringify(records);
    if(section&&next===offerSignature)return;
    offerSignature=next;
    section?.remove();
    section=document.createElement("section");section.id="mael-v21-offers";section.setAttribute("aria-labelledby","mael-v21-offers-title");
    const title=document.createElement("h2");title.id="mael-v21-offers-title";title.textContent="Ofertas";
    const grid=document.createElement("div");grid.className="mael-v21-offer-grid";
    const format=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
    for(const p of records){
      const link=document.createElement("a");link.className="mael-v21-offer-link";link.href=p.href;
      const name=document.createElement("h3");name.textContent=p.name;
      const old=document.createElement("del");old.textContent=format.format(p.old/100);
      const now=document.createElement("strong");now.textContent=format.format(p.now/100);
      const action=document.createElement("span");action.className="mael-v21-offer-action";action.textContent="Ver produto";
      link.append(name,old,now,action);grid.append(link);
    }
    section.append(title,grid);hero.after(section);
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
    return !el.closest("#mael-preview-home,#mael-v21-offers,header,footer,nav,[role='dialog'],dialog,form,[aria-modal='true']");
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
    const action=(regex)=>controls.find(el=>regex.test((el.textContent.trim()||el.getAttribute("aria-label")||"").trim())&&!el.matches(":disabled,[aria-disabled='true']"));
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
    if(!canAdd||!img)return;
    extra=document.createElement("div");extra.dataset.maelCardExtra="1";extra.dataset.signature=state;extra.className="mael-v23-extras";
    const badges=document.createElement("div");badges.className="mael-v23-badges";
    if(stock||percent>0){const b=document.createElement("span");b.className=stock?"mael-v23-stock":"mael-v23-discount";b.textContent=stock?"Esgotado":"-"+percent+"%";badges.append(b);}
    if(validity){const b=document.createElement("span");b.className="mael-v23-duration";b.textContent=validity;badges.append(b);}
    const tray=document.createElement("div");tray.className="mael-v23-tray";
    const icons={guide:"↗",cart:"＋",detail:"↗",express:"⚡"};
    const addAction=(label,kind,lookup)=>{
      const b=document.createElement("button");b.type="button";b.className="mael-v23-tray-action";b.textContent=label+" ";
      const icon=document.createElement("span");icon.setAttribute("aria-hidden","true");icon.textContent=icons[kind];b.append(icon);
      b.addEventListener("click",ev=>{ev.stopPropagation();const target=lookup();if(target&&!target.matches(":disabled,[aria-disabled='true']"))target.click();});
      tray.append(b);
    };
    if(guide)addAction("Ver Guia & Ativação","guide",()=>action(/^ver guia(?:\s*&\s*ativação)?$/i));
    if(cart&&!stock)addAction("Adicionar ao Carrinho","cart",()=>action(/^adicionar ao carrinho$/i));
    const details=document.createElement("a");details.className="mael-v23-tray-action";details.href=link.href;details.textContent="Ver Detalhes ↗";details.addEventListener("click",ev=>ev.stopPropagation());tray.append(details);
    if(express&&!stock)addAction("Compra Expressa","express",()=>action(/^compra expressa$/i));
    // Only existing native purchase actions may be triggered.
    if(buy&&!cart&&!stock)addAction("Comprar","cart",()=>action(/^comprar(?: agora)?$/i));
    extra.append(badges,tray);card.append(extra);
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
    if(route==="product"){
      const main=document.querySelector("main,[role='main']");
      if(main){
        mark(main,"mael-v16-detail");
        for(const h of main.querySelectorAll("h1,h2"))if(eligible(h))mark(h,"mael-v17-detail-title");
        for(const el of main.querySelectorAll("span,strong,b,p"))if(eligible(el)&&el.children.length===0&&/^R\$\s*[\d.]+,\d{2}$/.test(el.textContent.trim()))mark(el,"mael-v16-price");
        // Identify only existing product description and gallery hooks.
        for(const el of main.querySelectorAll("[itemprop='description'],[data-product-description]"))if(eligible(el))mark(el,"mael-v20-description");
        for(const el of main.querySelectorAll("[itemprop='image'],[data-product-image]")){
          if(!eligible(el))continue;
          const img=el.matches("img")?el:el.querySelector("img");
          if(img)mark(img,"mael-v20-product-image");
        }
        // Keep form structure, validation and click handlers unchanged.
        // Apply styles only to explicitly identified purchase controls.
        for(const el of main.querySelectorAll("button,a[href],[role='button']")){
          if(el.closest("dialog,[role='dialog'],[aria-modal='true'],nav,header,footer"))continue;
          if(/^(comprar(?: agora)?|adicionar ao carrinho)$/i.test(el.textContent.trim())&&!el.matches(":disabled,[aria-disabled='true']"))mark(el,"mael-v16-buy");
        }
      }
      return;
    }
    const area=document.querySelector("main,[role='main']")||document.body;
    const candidates=[...area.querySelectorAll("a[href]")].filter(a=>eligible(a)&&nativeHref(a));
    const cards=new Map();
    for(const link of candidates){
      const ref=nativeHref(link);
      let card=link;
      for(let depth=0;depth<4;depth++){
        const parent=card.parentElement;
        if(!parent||parent===area||parent===document.body||parent.matches("main,section,header,footer,nav,form"))break;
        const refs=new Set([...parent.querySelectorAll("a[href]")].map(nativeHref).filter(Boolean).map(x=>x.type+":"+x.path));
        if(refs.size!==1||!refs.has(ref.type+":"+ref.path)||parent.querySelector("form,[role='dialog'],input,select"))break;
        if(!parent.querySelector("img,h2,h3,h4,[data-product-name]"))break;
        if(card.matches("article,[data-product-id],[data-category-id]"))break;
        card=parent;
      }
      if(!card.querySelector("img,h2,h3,h4,[data-product-name]")||card.querySelector("form,input,select")||!eligible(card))continue;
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
         ![...node.children].every(el=>cards.has(el)))node.classList.remove("mael-v16-product-grid","mael-v16-category-grid");
    }
    const parents=new Set([...cards.keys()].map(el=>el.parentElement));
    for(const parent of parents){
      if(!parent||parent===area||!eligible(parent))continue;
      const kids=[...parent.children];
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
  function sync(){
    styleNative();
    if(classifyRoute()==="catalog")collectProducts();
    let hero=document.getElementById("mael-preview-home");
    if(!isPreview()){root.removeAttribute("data-mael-preview");hero?.remove();document.getElementById("mael-v21-offers")?.remove();document.getElementById("mael-v22-delivery")?.remove();offerSignature="";clearTimer();slides=[];signature="";return;}
    root.setAttribute("data-mael-preview","1");
    updateNativeSections();
    const mount=document.getElementById("mael-hero-mount");
    const nativeHome=document.querySelector(".sc-bce61202-0.eqzQsx")||document.querySelector(".sc-bce61202-0");
    if(hero){if(mount&&hero.parentElement!==mount)mount.appendChild(hero);else if(!mount&&nativeHome&&!nativeHome.contains(hero))nativeHome.prepend(hero);updateCoverflow(hero);updateOfferNav();updateHelp(hero);return;}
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
  }
  function start(){
    if(location.hostname!=="88u23u8ifj.erbystores.com")return;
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
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["src","srcset","data-src","data-srcset","data-lazy-src","data-original"]});
    window.addEventListener("popstate",sync);
    window.addEventListener("pageshow",sync);
    document.addEventListener("load",ev=>{if(ev.target instanceof HTMLImageElement&&!ev.target.closest("#mael-preview-home"))sync();},true);
    for(const delay of [500,1500,3500,7000,12000])setTimeout(sync,delay);
    if(new URLSearchParams(location.search).get("mael-theme-test")==="1"){
      const report=()=>{
        const badge=document.getElementById("mael-theme-test");
        if(!badge)return;
        const nativeLinks=[...document.querySelectorAll("a[href]")].filter(a=>!a.closest("#mael-preview-home")&&/\/(product|produto|products|produtos)\//i.test(a.getAttribute("href")||"")).length;
        badge.textContent="V24 | Ofertas: "+document.querySelectorAll(".mael-v18-offer").length+" | Imagens: "+collectProducts().filter(p=>p.image).length+" | Cards: "+document.querySelectorAll(".mael-v16-product-card").length+" | Categorias: "+document.querySelectorAll(".mael-v16-category-card").length+" | "+feedState+" | Links produtos: "+nativeLinks+" | Carrossel: "+collectProducts().length+" | Home: "+(document.querySelector(".sc-bce61202-0")?"OK":"alternativa");
      };
      setTimeout(report,2500);setTimeout(report,8000);
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
