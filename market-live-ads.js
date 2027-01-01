/* THE FOUNDERS MARKET — SQUARE ADS + PRODUCT QUICK-ADD */
(() => {
  if (window.__fmSquareAdsReady) return;
  window.__fmSquareAdsReady = true;

  const categories = [
    {name:"Phones", id:"2b948692-2365-416c-92a6-8546983e0942", icon:"📱", line:"Phones & accessories"},
    {name:"Electronics", id:"2b948692-2365-416c-92a6-8546983e0942", icon:"💻", line:"Tech for every day"},
    {name:"Fashion", id:"af0fd1b2-4071-43f2-bf71-5765167c3093", icon:"👗", line:"Style your way"},
    {name:"Food", id:"feb7d243-6646-4acf-bb4d-b587f24e1799", icon:"🥑", line:"Fresh everyday picks"},
    {name:"Home", id:"d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a", icon:"🛋️", line:"Make home better"},
    {name:"Real Estate", id:"a9860cac-ea1f-43e3-ba07-430e148548a3", icon:"🏡", line:"Land & houses"},
    {name:"Automotive", id:"21b2574e-41d9-48f8-aa69-cc0b28e5e194", icon:"🚘", line:"Parts & accessories"},
    {name:"Beauty", id:"cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2", icon:"✨", line:"Beauty essentials"},
    {name:"Agriculture", id:"b43c418d-16f1-4171-bad1-d29f236f1d0e", icon:"🌱", line:"Grow with us"},
    {name:"Sports", id:"933a0644-7b45-43d2-b24e-ffd8dc6d18cf", icon:"⚽", line:"Move & play"}
  ];
  const css = document.createElement("style");
  css.textContent = `
    .fm-top-ad-slot{display:none!important}
    .fm-square-ad-strip{display:flex;gap:10px;overflow-x:auto;padding:12px 2px 16px;margin:8px 0 20px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
    .fm-square-ad{position:relative;display:flex;flex:0 0 clamp(112px,22vw,158px);aspect-ratio:1/1;min-width:0;flex-direction:column;justify-content:space-between;overflow:hidden;padding:12px;border:1px solid #d8b65e;border-radius:13px;background:linear-gradient(145deg,#07172f,#183d68 65%,#a7782b);color:#fff;text-align:left;box-shadow:0 5px 16px #07172f20;scroll-snap-align:start;cursor:pointer}
    .fm-square-ad:after{content:"";position:absolute;width:95px;height:95px;border:1px solid #f3d17c66;border-radius:50%;right:-28px;top:-25px;box-shadow:0 0 0 12px #f3d17c12,0 0 0 25px #f3d17c0b;pointer-events:none}
    .fm-square-ad-icon{font-size:32px;line-height:1.1;filter:drop-shadow(0 3px 5px #0005)}
    .fm-square-ad strong{font-size:14px;line-height:1.15;font-weight:900;position:relative;z-index:1}
    .fm-square-ad small{font-size:10px;line-height:1.2;color:#f6e8c7;position:relative;z-index:1}
    .fm-square-ad em{font-style:normal;font-size:9px;font-weight:900;letter-spacing:1px;color:#ffdb78;position:relative;z-index:1}
    .fm-card-plus{position:absolute!important;left:9px!important;bottom:9px!important;z-index:8!important;width:34px!important;height:34px!important;min-width:34px!important;padding:0!important;border:2px solid #fff!important;border-radius:50%!important;background:#102747!important;color:#fff!important;font-size:25px!important;font-weight:700!important;line-height:1!important;display:grid!important;place-items:center!important;box-shadow:0 3px 10px #0003!important;cursor:pointer!important}
    .product-card .product-image,.fm-related-card{position:relative!important}
    .fm-product-page .fm-product-ad-strip{margin:14px 0 20px}
    .fm-details-card .fm-square-ad-strip{padding-left:10px;padding-right:10px}
    @media(max-width:600px){.fm-square-ad{flex-basis:116px;padding:10px}.fm-square-ad-icon{font-size:28px}.fm-square-ad strong{font-size:12px}.fm-card-plus{width:32px!important;height:32px!important;min-width:32px!important}}
    @media(prefers-reduced-motion:no-preference){.fm-square-ad-strip.fm-ad-auto{scroll-behavior:auto}}
  `;
  document.head.appendChild(css);

  function makeStrip(context) {
    const strip=document.createElement("div");
    strip.className="fm-square-ad-strip";
    strip.setAttribute("aria-label","Shop category advertisements");
    strip.innerHTML=categories.map((c,i)=>`<button type="button" class="fm-square-ad" data-fm-ad-category="${c.id}" aria-label="Explore ${c.name}">
      <span class="fm-square-ad-icon">${c.icon}</span><strong>${c.name}</strong><small>${c.line}</small><em>EXPLORE →</em>
    </button>`).join("");
    return strip;
  }
  function addQuickButtons(root) {
    root.querySelectorAll(".product-card[data-product-id],.fm-related-card[data-product-id]").forEach(card=>{
      if(card.querySelector(":scope > .fm-card-plus")) return;
      const target=card.querySelector(".product-image") || card;
      if(!target) return;
      const btn=document.createElement("button");
      btn.type="button";btn.className="fm-card-plus";btn.textContent="+";
      btn.setAttribute("aria-label","Add this product to your shopping bag");
      btn.dataset.productId=card.dataset.productId;
      btn.dataset.fmQuickAdd="true";
      target.appendChild(btn);
    });
  }
  function addStrips(root) {
    root.querySelectorAll(".product-shelf").forEach(shelf=>{
      if(shelf.nextElementSibling?.classList.contains("fm-square-ad-strip")) return;
      shelf.insertAdjacentElement("afterend",makeStrip("shelf"));
    });
    const grid=document.getElementById("productGrid");
    if(grid && grid.children.length && !grid.nextElementSibling?.classList.contains("fm-square-ad-strip")){
      grid.insertAdjacentElement("afterend",makeStrip("grid"));
    }
    const page=document.querySelector("#productDetailsContent .fm-product-page");
    if(page && !page.querySelector(".fm-product-ad-strip")){
      const layout=page.querySelector(".fm-product-layout");
      if(layout){const strip=makeStrip("detail");strip.classList.add("fm-product-ad-strip");layout.insertAdjacentElement("afterend",strip);}
    }
  }
  function decorate() { addQuickButtons(document); addStrips(document); }
  const observer=new MutationObserver(()=>decorate());
  observer.observe(document.body,{childList:true,subtree:true});
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",decorate,{once:true});
  else decorate();

  document.addEventListener("click",event=>{
    const quick=event.target.closest("[data-fm-quick-add]");
    if(quick){
      event.preventDefault();event.stopPropagation();
      const id=quick.dataset.productId;
      const product=(window.allProducts||[]).find(p=>String(p["Founders Sample Products"])===String(id));
      if(product?.fulfillment_type==="supplier_order" && typeof window.requestSupplierQuote==="function") window.requestSupplierQuote(id);
      else if(typeof window.addToCart==="function") window.addToCart(id);
      return;
    }
    const ad=event.target.closest("[data-fm-ad-category]");
    if(ad){
      event.preventDefault();event.stopPropagation();
      const categoryId=ad.dataset.fmAdCategory;
      const chip=document.querySelector('#categories [data-category="'+categoryId+'"]');
      if(chip) chip.click();
      else {
        const shelfButton=document.querySelector('.shelf-explore[data-shelf-category="'+categoryId+'"]');
        if(shelfButton) shelfButton.click();
      }
      document.getElementById("productGrid")?.scrollIntoView({behavior:"smooth",block:"start"});
    }
  },true);

  // Gentle continuous movement; user touch/drag pauses it, and native swipe remains enabled.
  setInterval(()=>{
    document.querySelectorAll(".fm-square-ad-strip").forEach(strip=>{
      if(strip.matches(":hover") || strip.dataset.userPause==="1") return;
      const max=strip.scrollWidth-strip.clientWidth;
      if(max>12){ if(strip.scrollLeft>=max-4) strip.scrollTo({left:0,behavior:"smooth"}); else strip.scrollBy({left:130,behavior:"smooth"}); }
    });
  },4200);
  document.addEventListener("pointerdown",e=>{const s=e.target.closest(".fm-square-ad-strip");if(s){s.dataset.userPause="1";clearTimeout(s._fmPause);s._fmPause=setTimeout(()=>s.dataset.userPause="0",5000);}},true);
})();