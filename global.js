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


/* V5 — Native catalog only: no duplicate cards, API calls or loading placeholders. */
(() => {
  "use strict";
  const root = document.documentElement;
  const preview = () => location.hostname === "88u23u8ifj.erbystores.com" &&
    location.pathname === "/" &&
    new URLSearchParams(location.search).get("mael-preview") === "1";
  let last = null;
  const sync = () => {
    const active = preview();
    if (active === last) return;
    last = active;
    if (active) root.setAttribute("data-mael-preview", "1");
    else root.removeAttribute("data-mael-preview");
  };
  // The native Ereemby catalog owns rendering, category visibility, availability,
  // product URLs, stock, prices and all purchase controls.
  // Do not clone, filter, move, hide or fetch its products.
  sync();
  window.addEventListener("popstate", sync);
  window.addEventListener("pageshow", sync);
  const start = () => {
    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; sync(); });
    });
    observer.observe(document.body, {childList: true, subtree: true});
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();
