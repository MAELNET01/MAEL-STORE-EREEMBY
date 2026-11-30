const assert=require("node:assert/strict");
const fs=require("node:fs");
const {JSDOM}=require("jsdom");
const source=fs.readFileSync("global.js","utf8");
const fixture='<header><a href="/">Inicio</a><a href="/cart">Carrinho</a><a href="/account">Minha Conta</a><a href="/orders">Meus Pedidos</a></header><main><div class="sc-bce61202-0 eqzQsx"><div id="products"><article><a href="/product/12345"><h3>Produto de teste local</h3><img src="https://example.test/image.png"></a><del>R$ 20,00</del><strong>R$ 10,00</strong><button>Comprar</button></article><article><a href="/product/67890"><h3>Outro produto local</h3><img src="https://example.test/image2.png"></a><strong>R$ 15,00</strong></article></div></div></main><footer>Rodape</footer>';
(async()=>{
 const dom=new JSDOM(fixture,{url:"https://88u23u8ifj.erbystores.com/",runScripts:"outside-only",pretendToBeVisual:true});
 const w=dom.window,d=w.document;
 const observers=[],frames=new Set();
 const NativeObserver=w.MutationObserver;
 w.MutationObserver=class extends NativeObserver{
   constructor(callback){super(callback);observers.push(this);}
 };
 const requestFrame=w.requestAnimationFrame.bind(w),cancelFrame=w.cancelAnimationFrame.bind(w);
 w.requestAnimationFrame=callback=>{
   const id=requestFrame(time=>{frames.delete(id);callback(time);});
   frames.add(id);return id;
 };
 w.cancelAnimationFrame=id=>{frames.delete(id);cancelFrame(id);};
 try{
 w.matchMedia=()=>({matches:true,addEventListener(){}});
 w.fetch=async()=>{throw new Error("offline fixture");};
 const button=d.querySelector("article button");let clicked=0;button.addEventListener("click",()=>clicked++);
 w.eval(source);
 await new Promise(r=>setTimeout(r,150));
 assert.equal(d.querySelectorAll("#mael-preview-home").length,1);
 assert.equal(d.querySelectorAll(".mael-v33-top,.mael-v33-main,.mael-v33-tools").length,3);
 assert.equal(d.querySelector(".mael-v33-cart").hidden,false);
 assert.equal(d.querySelector(".mael-v33-account").hidden,false);
 assert.equal(d.querySelector(".mael-v33-cart-count").hidden,true);
 const cat=d.querySelector(".mael-v33-category-button");cat.click();
 assert.equal(cat.getAttribute("aria-expanded"),"true");cat.click();
 assert.equal(cat.getAttribute("aria-expanded"),"false");
 const input=d.querySelector(".mael-v33-search input");input.value="Outro";
 input.form.dispatchEvent(new w.Event("submit",{bubbles:true,cancelable:true}));
 assert.equal(d.querySelectorAll("#mael-v32-catalog [data-grid] .mael-v25-card").length,1);
 input.value="";input.form.dispatchEvent(new w.Event("submit",{bubbles:true,cancelable:true}));
 assert.equal(d.querySelectorAll("#mael-coverflow .mael-cover-card").length,2);
 assert.equal(d.querySelectorAll("#mael-coverflow .mael-cover-card[data-active=true]").length,1);
 assert.ok(d.querySelector("#mael-coverflow .mael-v26-price-row strong"));
 const pause=d.querySelector("[data-go='pause']");pause.click();assert.equal(pause.getAttribute("aria-pressed"),"true");
 const next=d.querySelector("#mael-coverflow .mael-cover-arrow.right");next.click();
 assert.equal(d.querySelector("#mael-coverflow .mael-cover-card[data-active=true] h3").textContent,"Outro produto local");
 next.click();assert.equal(d.querySelector("#mael-coverflow .mael-cover-card[data-active=true] h3").textContent,"Produto de teste local");
 assert.equal(d.querySelectorAll(".mael-v16-product-card").length,2);
 assert.equal(d.querySelectorAll(".mael-v23-product").length,2);
 assert.equal(d.querySelector(".mael-v23-discount").textContent,"-50%");
 assert.equal(d.querySelectorAll(".mael-v23-tray").length,2);
 assert.equal(d.querySelectorAll("#mael-v21-offers .mael-v21-offer-link").length,1);
 assert.ok(d.querySelector("#mael-v22-delivery"));
 assert.equal(d.querySelectorAll("#mael-v25-highlights .mael-v25-card").length,2);
 assert.ok(d.querySelector("#mael-v21-offers .mael-v25-image-link img"));
 assert.equal(d.querySelector("#mael-v21-offers .mael-v25-discount").textContent,"-50%");
 button.click();assert.equal(clicked,1);
 [...d.querySelectorAll(".mael-v23-tray button")].find(b=>b.textContent.includes("Comprar")).click();assert.equal(clicked,2);
 button.closest("article").querySelector("strong").textContent="R$ 25,00";
 await new Promise(r=>setTimeout(r,120));
 assert.equal(d.querySelector("#mael-v21-offers"),null);
 assert.equal(d.querySelectorAll(".mael-v16-product-card").length,2);
 assert.equal(d.querySelectorAll("#mael-v25-highlights .mael-v25-card").length,2);
 w.history.pushState({},"","/cart");w.dispatchEvent(new w.PopStateEvent("popstate"));
 assert.equal(d.querySelector("#mael-preview-home"),null);
 assert.equal(d.querySelector("#mael-v22-delivery"),null);
 assert.equal(d.querySelector("#mael-v25-highlights"),null);
 assert.ok(d.querySelector(".mael-v22-cart"));
 w.history.pushState({},"","/checkout");w.dispatchEvent(new w.PopStateEvent("popstate"));
 assert.equal(d.documentElement.hasAttribute("data-mael-store-page"),false);
 assert.equal(d.querySelector(".mael-v22-cart"),null);
 assert.equal(d.querySelector("#products article button"),button);
 console.log("OK: Home, cards, oferta real, atualizacao de preco, FAQ, carrinho, checkout isolado e evento nativo");
 }finally{
   // Stop DOM observers before closing: jsdom close mutates the document.
   for(const observer of observers)observer.disconnect();
   for(const id of frames)cancelFrame(id);
   frames.clear();
   w.close();
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
