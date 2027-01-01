/* Homepage welcome campaign and New Year product picks, built from live active products. */
(() => {
  "use strict";
  const LOGO="file_00000000196092a7a733242518c796c3.png";
  const categories=[
    ["Electronics","2b948692-2365-416c-92a6-8546983e0942"],
    ["Fashion","af0fd1b2-4071-43f2-bf71-5765167c3093"],
    ["Food & Groceries","feb7d243-6646-4acf-bb4d-b587f24e1799"],
    ["Home & Living","d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a"],
    ["Automotive","21b2574e-41d9-48f8-aa69-cc0b28e5e194"],
    ["Beauty","cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2"],
    ["Real Estate","a9860cac-ea1f-43e3-ba07-430e148548a3"],
    ["Agriculture","b43c418d-16f1-4171-bad1-d29f236f1d0e"],
    ["Sports","933a0644-7b45-43d2-b24e-ffd8dc6d18cf"],
    ["Baby & Kids","609a1abe-e211-4503-bcab-4a1f0b1038d9"]
  ];
  const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const price=p=>p.fulfillment_type==="supplier_order"?"Price on request":"UGX "+Number(p.price_ugx||0).toLocaleString("en-UG");
  function picksFrom(products,excludeId){
    const pool=products.filter(p=>p&&p.image_url&&p["Founders Sample Products"]&&String(p.Active||"").toLowerCase()==="active"&&String(p["Founders Sample Products"])!==String(excludeId||""));
    const chosen=[],used=new Set();
    categories.forEach(([label,id])=>{
      const match=pool.find(p=>String(p.category_id)===id&&!used.has(String(p["Founders Sample Products"])));
      if(match){chosen.push({...match,_fmCategoryLabel:label});used.add(String(match["Founders Sample Products"]));}
    });
    for(const p of pool){if(chosen.length>=10)break;const id=String(p["Founders Sample Products"]);if(!used.has(id)){chosen.push(p);used.add(id);}}
    return chosen;
  }
  function productButton(p,cls){
    const id=safe(p["Founders Sample Products"]),name=safe(p.Fashion||"Featured product");
    return '<button type="button" class="'+cls+'" data-fm-ad-product="'+id+'" aria-label="Open '+name+'"><span class="fm-offer-image"><img src="'+safe(p.image_url)+'" alt="'+name+'" loading="lazy" decoding="async"></span><span class="fm-offer-tag">'+safe(p._fmCategoryLabel||"NEW YEAR PICK")+'</span><span class="fm-offer-name">'+name+'</span><span class="fm-offer-price">'+safe(price(p))+'</span><span class="fm-offer-link">VIEW PRODUCT →</span></button>';
  }
  function renderHome(products){
    const host=document.getElementById("fm-home-experience");
    if(!host||host.dataset.ready==="true")return;
    const picks=picksFrom(products);
    if(!picks.length)return;
    const visuals=picks.slice(0,2);
    host.innerHTML='<section class="fm-welcome-campaign" aria-label="New Year welcome advertisement"><div class="fm-welcome-copy"><span class="fm-welcome-kicker">✦ HAPPY NEW YEAR 2027 ✦</span><h2>A fresh year. A whole market of great finds.</h2><p>Welcome to THE FOUNDERS MARKET. Discover products across Uganda and beyond, explore fresh finds, and shop from one convenient marketplace.</p><div class="fm-welcome-actions"><a class="fm-welcome-cta" href="#shop">EXPLORE THE MARKET</a><a class="fm-welcome-cta secondary" href="#fm-new-year-offers">SEE NEW YEAR PICKS</a></div></div><div class="fm-welcome-visual"><img class="fm-welcome-logo" src="'+LOGO+'" alt="THE FOUNDERS MARKET approved logo">'+visuals.map(p=>'<div class="fm-welcome-product"><img src="'+safe(p.image_url)+'" alt="'+safe(p.Fashion||"Featured product")+'" loading="lazy"></div>').join("")+'</div></section><section class="fm-offers-section" id="fm-new-year-offers" aria-label="New Year product offers"><div class="fm-offers-heading"><div><span class="fm-offers-kicker">START 2027 WITH SOMETHING GREAT</span><h2>New Year Offers & Fresh Finds</h2><p>Explore products from different categories and view their listed prices.</p></div></div><div class="fm-offers-track">'+picks.slice(0,10).map(p=>productButton(p,"fm-offer-card")).join("")+'</div><p class="fm-offers-note">Prices shown are the current marketplace listing prices. Availability and any delivery details are confirmed when you order.</p></section>';
    host.dataset.ready="true";
  }
  function renderInsideProduct(products){
    const content=document.getElementById("productDetailsContent");
    const page=content?.querySelector(".fm-product-page");
    if(!page||content.querySelector(".fm-product-discovery"))return;
    const current=page.querySelector(".fm-product-title")?.textContent||"";
    const picks=picksFrom(products).filter(p=>String(p.Fashion||"")!==current).slice(0,8);
    if(!picks.length)return;
    const section=document.createElement("section");
    section.className="fm-product-discovery";
    section.innerHTML='<div class="fm-product-discovery-head"><div><span>KEEP EXPLORING THE MARKET</span><strong>More New Year finds</strong></div></div><div class="fm-product-discovery-track">'+picks.map(p=>'<button type="button" class="fm-product-discovery-card" data-fm-ad-product="'+safe(p["Founders Sample Products"])+'" aria-label="View '+safe(p.Fashion||"Product")+'"><img src="'+safe(p.image_url)+'" alt="" loading="lazy"><b>'+safe(p.Fashion||"Product")+'</b><small>'+safe(price(p))+'</small></button>').join("")+'</div>';
    const rail=content.querySelector(":scope > .fm-live-ads");
    if(rail)rail.insertAdjacentElement("afterend",section);else content.insertBefore(section,page);
  }
  function refresh(){
    if(!Array.isArray(window.allProducts)&&typeof allProducts==="undefined")return;
    const products=typeof allProducts!=="undefined"?allProducts:window.allProducts;
    if(!Array.isArray(products)||!products.length)return;
    renderHome(products);
    renderInsideProduct(products);
  }
  document.addEventListener("click",event=>{
    const card=event.target.closest("[data-fm-ad-product]");
    if(!card)return;
    event.preventDefault();event.stopPropagation();
    if(typeof openProductDetails==="function")openProductDetails(card.dataset.fmAdProduct);
  },true);
  const observer=new MutationObserver(refresh);
  observer.observe(document.body,{childList:true,subtree:true});
  let tries=0;
  const tick=()=>{refresh();if(tries++<50)setTimeout(tick,400);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",tick,{once:true});else tick();
})();
