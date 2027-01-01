/* Live, tappable square ads populated from active marketplace products. */
(() => {
  "use strict";
  const LOGO = "file_00000000196092a7a733242518c796c3.png";
  const seen = new Set();
  const money = value => "UGX " + Number(value || 0).toLocaleString("en-UG");
  const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function makeRail(products, extraClass="") {
    const rail = document.createElement("section");
    rail.className = "fm-live-ads " + extraClass;
    rail.setAttribute("aria-label","Live marketplace product advertisements");
    const valid = products.filter(p => p && p.image_url && p["Founders Sample Products"] && String(p.Active || "").toLowerCase()==="active");
    const groups = new Map();
    valid.forEach(product => {
      const key = String(product.category_id || "other");
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(product);
    });
    const queues = Array.from(groups.values());
    const selected = [];
    while (selected.length < 18 && queues.some(queue => queue.length)) {
      queues.forEach(queue => {
        if (queue.length && selected.length < 18) selected.push(queue.shift());
      });
    }
    const cards = selected.map((p,i) => {
      const name = p.Fashion || "Featured product";
      const price = p.fulfillment_type === "supplier_order" ? "Ask for price" : money(p.price_ugx);
      return '<button class="fm-live-ad" type="button" data-fm-ad-product="'+safe(p["Founders Sample Products"])+'" aria-label="View '+safe(name)+'"><img src="'+safe(p.image_url)+'" alt="" loading="lazy" decoding="async"><span class="fm-live-ad-copy"><span class="fm-live-ad-title">'+safe(name)+'</span><span class="fm-live-ad-sub">'+safe(price)+' · Tap to view</span></span></button>';
    });
    const brand = '<a class="fm-live-ad fm-live-ad-brand" href="#shop" aria-label="Explore THE FOUNDERS MARKET"><img src="'+LOGO+'" alt=""><span class="fm-live-ad-copy"><span class="fm-live-ad-title">THE FOUNDERS MARKET</span><span class="fm-live-ad-sub">Shop Smart. Live Better.</span></span></a>';
    const all = [brand,...cards];
    if (!cards.length) return null;
    rail.innerHTML='<div class="fm-live-ads-head"><span class="fm-live-ads-label">✦ Live deals across the market</span><span class="fm-live-ads-hint">Swipe or tap a product</span></div><div class="fm-live-ads-viewport"><div class="fm-live-ads-track">'+all.join("")+all.join("")+'</div></div>';
    return rail;
  }
  function attachRail(parent, products, extraClass) {
    if (!parent || parent.querySelector(":scope > .fm-live-ads")) return;
    const rail = makeRail(products, extraClass);
    if (rail) parent.insertBefore(rail,parent.firstChild);
  }
  function refresh() {
    if (!Array.isArray(allProducts) || !allProducts.length || typeof openProductDetails !== "function") return;
    const active = allProducts.filter(p => String(p.Active || "").toLowerCase()==="active" && p.image_url);
    if (!active.length) return;
    const homeHeader = document.querySelector(".topbar");
    if (homeHeader && !document.getElementById("fmHomeLiveAds")) {
      const rail = makeRail(active);
      if (rail) { rail.id="fmHomeLiveAds"; homeHeader.insertAdjacentElement("afterend",rail); }
    }
    const content = document.getElementById("productDetailsContent");
    if (content && content.querySelector(".fm-product-page")) attachRail(content,active,"fm-live-ads-product");
  }
  document.addEventListener("click",event=>{
    const ad=event.target.closest("[data-fm-ad-product]");
    if (!ad) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof openProductDetails==="function") openProductDetails(ad.dataset.fmAdProduct);
  },true);
  const observer = new MutationObserver(refresh);
  observer.observe(document.body,{childList:true,subtree:true});
  let attempts=0;
  const wait=()=>{refresh();if(attempts++<40)setTimeout(wait,500);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wait,{once:true});else wait();
  window.addEventListener("pageshow",refresh);
})();
