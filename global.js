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
  const products=[
    ["Ferramentas de IA","IA","✧","#0e7490"],
    ["Licenças de aplicativos","Software","▦","#2563eb"],
    ["Streaming digital","Streaming","▶","#7c3aed"],
    ["Recargas de celular","Recargas","↗","#0f766e"],
    ["Pacotes de internet","Internet","◉","#0369a1"]
  ];
  let stop=()=>{};
  const search=()=>{const input=document.querySelector('input[type="search"],input[placeholder*="Pesquisar produto" i],input[placeholder*="Buscar produto" i]'); if(input){input.scrollIntoView({block:"center"});input.focus();}};
  function make(){
    const e=document.createElement("section"); e.id="mael-preview-home";
    const card=(p,slide=false)=>'<'+(slide?'div':'article')+' class="'+(slide?'slide':'product')+'"><div class="visual" style="background:radial-gradient(circle at 70% 15%,#ffffff30,transparent 60%),linear-gradient(145deg,#0b1728,'+p[3]+')"><span class="label">'+p[1]+'</span><span class="sample">PRÉVIA</span><b aria-hidden="true">'+p[2]+'</b></div><div class="body"><h3>'+p[0]+'</h3><p>Consulte o catálogo real</p><button type="button" class="buy" data-action="search">Ver catálogo →</button></div></'+(slide?'div':'article')+'>';
    const grid=(items)=>items.map(p=>card(p)).join("");
    e.innerHTML=`
      <div class="note">PRÉVIA DO LAYOUT — produtos, ofertas e combos ilustrativos, sem valores ou compras simuladas.</div>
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
            ${products.map(p=>card(p,true)).join("")}
            <button class="arrow prev" type="button" data-action="prev" aria-label="Slide anterior">‹</button><button class="arrow next" type="button" data-action="next" aria-label="Próximo slide">›</button>
          </div>
          <div class="dots">${products.map((p,i)=>'<button type="button" data-slide="'+i+'" aria-label="Destaque '+(i+1)+'"></button>').join("")}</div>
        </div>
      </section>
      <div class="wrap">
        <section class="section" id="m-best"><div class="sectionhead"><div><div class="eyebrow">Preferidos dos clientes · exemplo</div><h2>Mais Vendidos</h2></div><button class="link" data-action="search">Ver todos os produtos →</button></div><div class="grid">${grid(products.slice(0,4))}</div></section>
        <section class="section" id="m-offers"><div class="sectionhead"><div><div class="eyebrow">Vitrine de ofertas · exemplo</div><h2>Ofertas do Dia</h2></div><button class="link" data-action="search">Consultar catálogo →</button></div><div class="grid">${grid([products[4],products[2],products[1],products[0]])}</div></section>
      </div>
      <section class="combo" id="m-combo"><div class="wrap"><div class="eyebrow">Monte seu combo · demonstração</div><h2>Combine produtos digitais em um só lugar</h2><p>Prévia do seletor visual de combos. Nenhum desconto ou pagamento é aplicado.</p><div class="combo-panel">${products.slice(0,4).map(p=>'<label><input type="checkbox"> '+p[0]+'</label>').join("")}<p style="margin-top:12px" data-combo-count>0 itens selecionados</p><button class="cta" type="button" data-action="search" style="margin-top:12px">Ver catálogo real</button></div></div></section>
      <div class="wrap"><section class="section" id="m-faq"><div class="eyebrow">Informações</div><h2>Como funciona?</h2><div class="faq"><details><summary>Como consultar os produtos?</summary><p>Utilize a pesquisa original da loja para encontrar os itens disponíveis.</p></details><details><summary>Como realizar uma compra?</summary><p>As compras continuam sendo processadas pelo carrinho oficial da Ereemby.</p></details><details><summary>Onde vejo as formas de pagamento?</summary><p>As opções reais aparecem no checkout nativo, conforme configuração da loja.</p></details><details><summary>Os itens da prévia estão à venda?</summary><p>Não. Os cards são exemplos visuais até a integração do catálogo.</p></details></div></section></div>
      <div class="foot"><div><strong>MAEL STORE TOP ON</strong><p>Produtos digitais · Prévia de layout</p></div><button class="ghost" data-action="top">Voltar ao topo ↑</button></div>`;
    let current=0,paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slides=[...e.querySelectorAll(".slide")],dots=[...e.querySelectorAll("[data-slide]")],stage=e.querySelector(".stage");
    function render(){
      slides.forEach((s,i)=>{let n=i-current;if(n>2)n-=5;if(n< -2)n+=5;let d=Math.abs(n);s.style.transform="translateX("+Math.sign(n)*[0,63,114][d]+"%) scale("+[1,.84,.69][d]+") rotateY("+(-Math.sign(n)*[0,18,26][d])+"deg)";s.style.zIndex=String(30-d*10);s.style.opacity=String([1,.94,.84][d]);s.setAttribute("aria-hidden",String(d!==0));s.querySelector("button").tabIndex=d===0?0:-1;s.style.pointerEvents=d===0?"auto":"none";});
      dots.forEach((d,i)=>d.setAttribute("aria-current",String(i===current)));
      e.querySelector("[data-slide-tag]").textContent=products[current][1]+" · Destaques";
      e.querySelector("[data-slide-title]").textContent=current===0?"Seu universo digital em um só lugar":products[current][0];
      e.querySelector('[data-action="pause"]').textContent=paused?"▶ Reproduzir":"Ⅱ Pausar";
    }
    function move(n){current=(n+5)%5;render();}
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
    if(existing)return;
    const main=document.querySelector("main,[role='main']"),footer=document.querySelector("footer,[role='contentinfo']");
    if(!main&&!footer)return;
    const section=make();if(main)main.prepend(section);else footer.before(section);
  };
  const start=()=>{if(!preview())return;sync();let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync();if(!preview())observer.disconnect();});});observer.observe(document.body,{childList:true,subtree:true});window.addEventListener("popstate",sync);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
