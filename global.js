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




/* V10: native home mount discovered in previous store code. */
(() => {
  "use strict";
  if (window.__maelThemeV10) return;
  window.__maelThemeV10 = true;
  const root=document.documentElement;
  const isPreview=()=>location.hostname==="88u23u8ifj.erbystores.com" &&
    location.pathname==="/";
  const findSearch=()=>document.querySelector('input[type="search"],input[placeholder*="Pesquisar" i],input[placeholder*="Buscar" i]');
  const findCatalog=()=>document.getElementById("COMPONENT_PRODUCTS_CARDS")||document.getElementById("mael-native-products");
  const findCategories=()=>document.getElementById("COMPONENT_CATEGORYS_CARDS_ALL")||document.getElementById("mael-native-categories");
  function navigate(kind){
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
        <div class="glass"><h1>Produtos Digitais</h1><button class="cta" type="button" data-go="products">Explorar Catálogo Completo <span aria-hidden="true">→</span></button></div>
      </section>`;
    el.addEventListener("click",ev=>{
      const b=ev.target.closest("button[data-go]");if(!b)return;
      if(b.dataset.go==="top"){window.scrollTo({top:0});return;}navigate(b.dataset.go);
    });
    return el;
  }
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
  function sync(){
    let hero=document.getElementById("mael-preview-home");
    if(!isPreview()){root.removeAttribute("data-mael-preview");hero?.remove();return;}
    root.setAttribute("data-mael-preview","1");
    updateNativeSections();
    const mount=document.getElementById("mael-hero-mount");
    const nativeHome=document.querySelector(".sc-bce61202-0.eqzQsx")||document.querySelector(".sc-bce61202-0");
    if(hero){if(mount&&hero.parentElement!==mount)mount.appendChild(hero);else if(!mount&&nativeHome&&!nativeHome.contains(hero))nativeHome.prepend(hero);return;}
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
  }
  function start(){
    if(location.hostname!=="88u23u8ifj.erbystores.com")return;
    sync();
    let queued=false;
    const observer=new MutationObserver(()=>{
      if(queued)return;queued=true;
      requestAnimationFrame(()=>{queued=false;sync();if(mounts>=8)observer.disconnect();});
    });
    observer.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("popstate",sync);
    window.addEventListener("pageshow",sync);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
