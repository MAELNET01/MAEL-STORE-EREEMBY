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

/* MAEL STORE — opt-in home preview; no API calls, credentials or checkout changes. */
(() => {
  "use strict";
  const root = document.documentElement;
  const host = "88u23u8ifj.erbystores.com";
  const isPreview = () => location.hostname === host &&
    location.pathname === "/" &&
    new URLSearchParams(location.search).get("mael-preview") === "1";
  const findSearch = () => document.querySelector('input[type="search"], input[placeholder*="Pesquisar produto" i], input[placeholder*="Buscar produto" i]');
  const create = () => {
    const section = document.createElement("section");
    section.id = "mael-preview-home";
    section.setAttribute("aria-label","Prévia MAEL STORE");
    section.innerHTML = `
      <div class="m-hero">
        <div class="m-glass">
          <p class="m-kicker">MAEL STORE TOP ON • PRODUTOS DIGITAIS</p>
          <h1>Seu mundo digital, <span>mais conectado.</span></h1>
          <p>Explore serviços digitais, aplicativos e soluções para o seu dia a dia.</p>
          <button class="m-cta" type="button">Pesquisar produtos <span aria-hidden="true">→</span></button>
        </div>
      </div>
      <div class="m-catalog">
        <div class="m-info" aria-label="Recursos da loja">
          <span><b aria-hidden="true">⌕</b> Pesquisa de produtos</span>
          <span><b aria-hidden="true">▣</b> Catálogo digital</span>
          <span><b aria-hidden="true">✓</b> Carrinho integrado</span>
        </div>
        <div class="m-section"><p class="m-eyebrow">Explore a loja</p><h2>Categorias em destaque</h2><p>Exemplos de categorias para o novo layout.</p></div>
      <div class="m-grid">
        <article class="m-card"><span class="m-icon" aria-hidden="true">▶</span><strong>Streaming</strong><p>Entretenimento e conteúdo digital.</p></article>
        <article class="m-card"><span class="m-icon" aria-hidden="true">⌘</span><strong>Aplicativos</strong><p>Licenças e ferramentas digitais.</p></article>
        <article class="m-card"><span class="m-icon" aria-hidden="true">↗</span><strong>Recargas</strong><p>Créditos para celular.</p></article>
        <article class="m-card"><span class="m-icon" aria-hidden="true">◉</span><strong>Internet</strong><p>Pacotes de dados móveis.</p></article>
      </div>
      <p class="m-note">Prévia visual. As categorias acima são demonstrativas; estoque, preços e disponibilidade continuam no catálogo da Ereemby.</p></div>`;
    const button = section.querySelector(".m-cta");
    button.addEventListener("click", () => {
      const search = findSearch();
      if (search) { search.scrollIntoView({block:"center",behavior:"auto"}); search.focus(); }
    });
    return section;
  };
  const sync = () => {
    const existing = document.getElementById("mael-preview-home");
    if (!isPreview()) { root.removeAttribute("data-mael-preview"); existing?.remove(); return; }
    root.setAttribute("data-mael-preview","1");
    if (existing) return;
    const main = document.querySelector("main,[role='main']");
    const footer = document.querySelector("footer,[role='contentinfo']");
    if (!main && !footer) return;
    const section = create();
    if (!findSearch()) section.querySelector(".m-cta").hidden = true;
    if (main) main.prepend(section);
    else footer.before(section);
  };
  const start = () => {
    sync();
    window.addEventListener("popstate",sync);
    // SPA navigation / delayed rendering; limit work to preview instances.
    if (!isPreview()) return;
    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; sync(); if (!isPreview()) observer.disconnect(); });
    });
    observer.observe(document.body,{childList:true,subtree:true});
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
