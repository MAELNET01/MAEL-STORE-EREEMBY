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


/* V3 — visual reference preview, using original UI code and sample entries only. */
(() => {
  "use strict";
  const root=document.documentElement;
  const preview=()=>location.hostname==="88u23u8ifj.erbystores.com" && location.pathname==="/" && new URLSearchParams(location.search).get("mael-preview")==="1";
  // Read only product links already rendered by the public storefront.
  // Do not use the administrative API, embedded stock or any credentials here.
  const readNative=()=>{
    const found=new Map();
    for(const a of document.querySelectorAll('a[href*="/product/"]')){
      if(a.closest("#mael-preview-home,header,footer,nav,[role='dialog']")||!a.getClientRects().length)continue;
      let u;try{u=new URL(a.getAttribute("href"),location.origin);}catch{continue;}
      if(u.origin!==location.origin||!/^\/product\/[^/]+(?:\/[^/]+)?\/?$/.test(u.pathname))continue;
      u.search="";u.hash="";
      const nodes=[a,...[a.parentElement,a.parentElement?.parentElement].filter(Boolean)];
      const card=nodes.find(n=>n.querySelector("img")&&n.querySelectorAll('a[href*="/product/"]').length<=1)||a;
      const image=card.querySelector("img");
      const title=card.querySelector("h2,h3,h4,[data-product-name]")?.textContent?.trim()||
        a.getAttribute("aria-label")?.trim()||image?.getAttribute("alt")?.trim();
      if(!title||title.length>160||/\[teste\]|teste mael/i.test(title))continue;
      const price=card.innerText?.match(/R\$\s*[\d.]+,\d{2}/g)||[];
      const sale=card.querySelector("s,del");
      const original=sale?.innerText?.match(/R\$\s*[\d.]+,\d{2}/)?.[0]||"";
      const actual=price.filter(p=>p!==original).at(-1)||"";
      let img="";
      try{const parsed=new URL(image?.currentSrc||image?.getAttribute("src")||"",location.origin);if(image&&(parsed.protocol==="https:"||parsed.origin===location.origin))img=parsed.href;}catch{}
      const item={name:title,href:u.pathname,image:img,price:actual,original:actual&&original!==actual?original:""};
      const old=found.get(u.pathname);
      if(!old||(!old.image&&item.image)||(!old.price&&item.price))found.set(u.pathname,item);
    }
    return [...found.values()].slice(0,40);
  };
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let signature="";
  let stop=()=>{};
  const search=()=>{const input=document.querySelector('input[type="search"],input[placeholder*="Pesquisar produto" i],input[placeholder*="Buscar produto" i]'); if(input){input.scrollIntoView({block:"center"});input.focus();}};
  function make(items){
    const products=items.slice(0,5);
    const e=document.createElement("section"); e.id="mael-preview-home";
    const card=(p,slide=false)=>{
      const tag=slide?"div":"article";
      return '<'+tag+' class="'+(slide?'slide':'product')+'"><div class="visual">'+(p.image?'<img loading="lazy" alt="" src="'+escape(p.image)+'">':'<b aria-hidden="true">✧</b>')+'</div><div class="body"><h3>'+escape(p.name)+'</h3><p class="real-price">'+(p.original?'<s>'+escape(p.original)+'</s> ':'')+escape(p.price||"Consultar preço")+'</p><a class="buy" href="'+escape(p.href)+'">Ver produto →</a></div></'+tag+'>';
    };
    const grid=(items)=>items.map(p=>card(p)).join("");
    e.innerHTML=`
      <div class="note">PRÉVIA DO LAYOUT — catálogo público da Ereemby; compras no sistema original.</div>
      <nav class="nav" aria-label="Navegação da prévia"><button data-action="top">Início</button><button data-action="search">Loja</button><button data-go="m-offers">Ofertas & Combos</button><button data-go="m-faq">Como Funciona</button></nav>
      <section class="hero" aria-label="Destaques principais">
        <svg class="vault-art" viewBox="0 0 1400 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs><linearGradient id="maelGold"><stop stop-color="#a67625"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#806021"/></linearGradient><linearGradient id="maelTeal"><stop stop-color="#0b3949"/><stop offset="1" stop-color="#34d399"/></linearGradient><filter id="maelGlow"><feGaussianBlur stdDeviation="9"/></filter></defs>
          <path d="M1220 10 1050 285 1160 285 990 620 1310 240 1180 240 1350 10Z" fill="none" stroke="#22ffc3" stroke-width="19" filter="url(#maelGlow)"/><path d="M1220 10 1050 285 1160 285 990 620 1310 240 1180 240 1350 10Z" fill="#22ffc320" stroke="#51ffd0" stroke-width="3"/>
          <g fill="#102a3a" stroke="url(#maelGold)" stroke-width="3"><path d="M470 420 690 335 920 402 706 490Z"/><path d="M470 420 470 560 706 625 706 490Z"/><path d="M706 490 920 402 920 548 706 625Z"/><path d="M470 420 570 240 910 190 920 402 690 335Z" fill="#153b44"/></g>
          <g stroke="#e7c468" stroke-width="2" fill="none" opacity=".9"><path d="M500 470 560 487 560 535 630 552 630 580M725 530 790 505 790 558 870 530M610 270 680 260 715 330 840 308M110 520 240 470 290 385 365 340"/><circle cx="190" cy="160" r="32"/><circle cx="340" cy="270" r="24"/><circle cx="1020" cy="120" r="27"/><path d="M170 160h40m-20-20v40M340 246v48m-24-24h48"/></g>
          <g fill="none" stroke="#3de8c2" stroke-width="2"><rect x="70" y="90" width="104" height="110" rx="9" transform="rotate(-8 120 145)"/><rect x="210" y="260" width="102" height="82" rx="9"/><path d="M130 530v-76h28v76m20 0V413h30v117m20 0V360h30v170m20 0V310h30v220"/></g>
        </svg>
        <div class="glass">
          <span class="pill" data-slide-tag>Produtos digitais</span>
          <h1 data-slide-title>Seu universo digital em um só lugar</h1>
          <p class="subtitle">Explore licenças, aplicativos e serviços digitais no catálogo da MAEL STORE.</p>
          <div class="actions"><button type="button" class="cta" data-action="search">Explorar catálogo →</button><button type="button" class="ghost" data-go="m-faq">Como Funciona a Entrega</button><button type="button" class="ghost" data-action="pause">Ⅱ Pausar</button></div>
          <div class="stage" tabindex="0" aria-label="Carrossel de destaques">
            ${products.map(p=>card(p,true)).join("")||'<p class="catalog-empty">Aguardando produtos ativos do catálogo nativo.</p>'}
            <button class="arrow prev" type="button" data-action="prev" aria-label="Slide anterior">‹</button><button class="arrow next" type="button" data-action="next" aria-label="Próximo slide">›</button>
          </div>
          <div class="dots">${products.map((p,i)=>'<button type="button" data-slide="'+i+'" aria-label="Destaque '+(i+1)+'"></button>').join("")}</div>
        </div>
      </section>
      <div class="wrap">
        <section class="section" id="m-best"><div class="sectionhead"><div><div class="eyebrow">Catálogo real</div><h2>Produtos em destaque</h2></div><button class="link" data-action="search">Ver todos os produtos →</button></div><div class="grid">${grid(items.slice(0,8))||'<p>Nenhum produto público localizado nesta página.</p>'}</div></section>
        <section class="section" id="m-offers"><div class="sectionhead"><div><div class="eyebrow">Preços promocionais exibidos na loja</div><h2>Ofertas do Dia</h2></div><button class="link" data-action="search">Consultar catálogo →</button></div><div class="grid">${grid(items.filter(p=>p.original).slice(0,8))||'<p>Nenhuma oferta identificada no catálogo desta página.</p>'}</div></section>
      </div>
      <section class="combo" id="m-combo"><div class="wrap"><div class="eyebrow">Monte seu combo · demonstração</div><h2>Combine produtos digitais em um só lugar</h2><p>Prévia do seletor visual de combos. Nenhum desconto ou pagamento é aplicado.</p><div class="combo-panel">${products.slice(0,4).map(p=>'<label><input type="checkbox"> '+escape(p.name)+'</label>').join("")}<p style="margin-top:12px" data-combo-count>0 itens selecionados</p><button class="cta" type="button" data-action="search" style="margin-top:12px">Ver catálogo real</button></div></div></section>
      <div class="wrap"><section class="section" id="m-faq"><div class="eyebrow">Informações</div><h2>Como funciona?</h2><div class="faq"><details><summary>Como consultar os produtos?</summary><p>Utilize a pesquisa original da loja para encontrar os itens disponíveis.</p></details><details><summary>Como realizar uma compra?</summary><p>As compras continuam sendo processadas pelo carrinho oficial da Ereemby.</p></details><details><summary>Onde vejo as formas de pagamento?</summary><p>As opções reais aparecem no checkout nativo, conforme configuração da loja.</p></details><details><summary>Os itens da prévia estão à venda?</summary><p>Os cards apontam para os produtos originais visíveis na loja. Disponibilidade e preço final são confirmados na página nativa.</p></details></div></section></div>
      <div class="foot"><div><strong>MAEL STORE TOP ON</strong><p>Produtos digitais · Prévia de layout</p></div><button class="ghost" data-action="top">Voltar ao topo ↑</button></div>`;
    let current=0,paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slides=[...e.querySelectorAll(".slide")],dots=[...e.querySelectorAll("[data-slide]")],stage=e.querySelector(".stage");
    function render(){
      const count=slides.length;if(!count)return;
      slides.forEach((s,i)=>{let n=i-current;if(n>count/2)n-=count;if(n< -count/2)n+=count;let d=Math.abs(n);s.style.transform="translateX("+Math.sign(n)*[0,63,114][d]+"%) scale("+[1,.84,.69][d]+") rotateY("+(-Math.sign(n)*[0,18,26][d])+"deg)";s.style.zIndex=String(30-d*10);s.style.opacity=String([1,.94,.84][d]);s.setAttribute("aria-hidden",String(d!==0));s.querySelector("a").tabIndex=d===0?0:-1;s.style.pointerEvents=d===0?"auto":"none";});
      dots.forEach((d,i)=>d.setAttribute("aria-current",String(i===current)));
      e.querySelector("[data-slide-tag]").textContent="Catálogo digital · Destaques";
      e.querySelector("[data-slide-title]").textContent=current===0?"Seu universo digital em um só lugar":products[current].name;
      e.querySelector('[data-action="pause"]').textContent=paused?"▶ Reproduzir":"Ⅱ Pausar";
    }
    function move(n){if(!products.length)return;current=(n+products.length)%products.length;render();}
    e.addEventListener("click",ev=>{
      const b=ev.target.closest("button");if(!b)return;
      if(b.hasAttribute("data-slide")){move(Number(b.dataset.slide));return;}
      if(b.dataset.go){e.querySelector("#"+b.dataset.go)?.scrollIntoView({block:"start"});return;}
      switch(b.dataset.action){case"search":search();break;case"top":window.scrollTo({top:0});break;case"next":move(current+1);break;case"prev":move(current-1);break;case"pause":paused=!paused;render();break;}
    });
    stage.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight"||ev.key==="ArrowLeft"){ev.preventDefault();move(current+(ev.key==="ArrowRight"?1:-1));}});
    let touchX=null;stage.addEventListener("touchstart",ev=>touchX=ev.touches[0]?.clientX??null,{passive:true});stage.addEventListener("touchend",ev=>{if(touchX===null)return;let delta=(ev.changedTouches[0]?.clientX??touchX)-touchX;touchX=null;if(Math.abs(delta)>40)move(current+(delta<0?1:-1));},{passive:true});
    e.addEventListener("change",()=>{e.querySelector("[data-combo-count]").textContent=e.querySelectorAll(".combo-panel input:checked").length+" itens selecionados";});
    render();const timer=setInterval(()=>{if(!e.isConnected){clearInterval(timer);return;}if(!paused&&!e.matches(":hover")&&!e.contains(document.activeElement))move(current+1);},5200);stop=()=>clearInterval(timer);
    return e;
  }
  const sync=()=>{
    const existing=document.getElementById("mael-preview-home");
    if(!preview()){root.removeAttribute("data-mael-preview");existing?.remove();document.getElementById("mael-reference-strip")?.remove();stop();return;}
    root.setAttribute("data-mael-preview","1");
    const header=document.querySelector("header,[role='banner']");
    if(header&&!document.getElementById("mael-reference-strip")){const strip=document.createElement("div");strip.id="mael-reference-strip";strip.innerHTML="<span><b>✦</b> Produtos digitais</span><span><b>▣</b> Catálogo integrado</span><span><b>↗</b> Pesquisa de produtos</span><span><b>✓</b> Carrinho nativo</span>";header.before(strip);}
    const items=readNative();const nextSignature=JSON.stringify(items);
    if(existing&&signature===nextSignature)return;
    if(existing){stop();existing.remove();}
    const main=document.querySelector("main,[role='main']"),footer=document.querySelector("footer,[role='contentinfo']");
    if(!main&&!footer)return;
    signature=nextSignature;const section=make(items);if(main)main.prepend(section);else footer.before(section);
  };
  const start=()=>{if(!preview())return;sync();let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync();if(!preview())observer.disconnect();});});observer.observe(document.body,{childList:true,subtree:true});window.addEventListener("popstate",sync);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
