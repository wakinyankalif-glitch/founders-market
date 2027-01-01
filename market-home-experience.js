(() => {
  "use strict";
  const root = document.getElementById("fm-home-experience");
  if (!root || window.fmDistributedAdsReady) return;
  window.fmDistributedAdsReady = true;
  const categoryNames = {
    "feb7d243-6646-4acf-bb4d-b587f24e1799":"Food & Groceries",
    "2b948692-2365-416c-92a6-8546983e0942":"Electronics",
    "af0fd1b2-4071-43f2-bf71-5765167c3093":"Fashion",
    "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2":"Beauty",
    "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a":"Home & Furniture",
    "a9860cac-ea1f-43e3-ba07-430e148548a3":"Real Estate",
    "b43c418d-16f1-4171-bad1-d29f236f1d0e":"Agriculture",
    "21b2574e-41d9-48f8-aa69-cc0b28e5e194":"Automotive",
    "5ba68b9a-7968-4b26-ae42-a60de7242d79":"Books & Stationery",
    "933a0644-7b45-43d2-b24e-ffd8dc6d18cf":"Sports",
    "09aaf06e-8513-4a65-8fa1-91e32ba1c85c":"Toys & Games",
    "609a1abe-e211-4503-bcab-4a1f0b1038d9":"Baby & Kids"
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = value => "UGX " + Number(value || 0).toLocaleString("en-US");
  const products = () => (Array.isArray(window.allProducts) ? window.allProducts : (typeof allProducts !== "undefined" ? allProducts : []))
    .filter(p => String(p.Active || "").toLowerCase() === "active" && p.image_url && p["Founders Sample Products"]);
  const shuffled = arr => {
    const copy = arr.slice();
    for (let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
    return copy;
  };
  const designs = [
    {cls:"fm-ad-navy",kicker:"THE FOUNDERS MARKET • DISCOVER",title:"Find something worth loving",sub:"Explore fresh finds from across the marketplace.",mark:"SHOP THE MARKET"},
    {cls:"fm-ad-gold",kicker:"GREAT FINDS, ALL IN ONE PLACE",title:"Your next favourite is waiting",sub:"Browse products selected from different categories.",mark:"EXPLORE FINDS"},
    {cls:"fm-ad-light fm-ad-reverse",kicker:"EVERYDAY PICKS",title:"A little discovery goes a long way",sub:"Keep scrolling and discover more products.",mark:"SEE WHAT'S NEW"},
    {cls:"fm-ad-ink fm-ad-slow",kicker:"SHOP SMART. LIVE BETTER.",title:"More choice. More to discover.",sub:"Explore products from trusted marketplace sellers.",mark:"DISCOVER MORE"}
  ];
  function makeBand(list, index, compact=false) {
    const design=designs[index % designs.length];
    const items=list.slice(0,5);
    const cards=items.map(p=>'<a class="fm-ad-product" href="#shop" data-fm-ad-product="'+esc(p["Founders Sample Products"])+'"><img loading="lazy" src="'+esc(p.image_url)+'" alt="'+esc(p.Fashion||"Product")+'"><span><strong>'+esc(p.Fashion||"Product")+'</strong><small>'+ (p.fulfillment_type==="supplier_order"?"Price on request":money(p.price_ugx)) +'</small></span></a>').join("");
    const loop=cards+cards;
    return '<section class="fm-ad-band '+design.cls+(compact?" fm-ad-compact":"")+'" aria-label="Featured marketplace products"><span class="fm-ad-stars">✦ ✧ ✦</span><div class="fm-ad-head"><div><p class="fm-ad-kicker">'+design.kicker+'</p><h2 class="fm-ad-title">'+design.title+'</h2><p class="fm-ad-subtitle">'+design.sub+'</p></div><span class="fm-ad-mark">'+design.mark+'</span></div><div class="fm-ad-window"><div class="fm-ad-track">'+(loop||'<span class="fm-ad-empty">Discover products across THE FOUNDERS MARKET.</span>')+'</div></div></section>';
  }
  function renderDistributed() {
    const all=shuffled(products());
    if (!all.length) return false;
    const homePicks=all.slice(0,5);
    root.innerHTML=makeBand(homePicks,0);
    const shelves=document.getElementById("productShelves");
    if(shelves && !document.getElementById("fm-ad-home-shelves")) {
      const slot=document.createElement("div");slot.id="fm-ad-home-shelves";slot.className="fm-ad-insert";slot.innerHTML=makeBand(all.slice(5,10),1);
      shelves.insertAdjacentElement("afterend",slot);
    }
    const grid=document.getElementById("productGrid");
    if(grid && !grid.dataset.fmAdsPlaced) {
      grid.dataset.fmAdsPlaced="1";
      const place=()=>{
        grid.querySelectorAll(".fm-ad-grid-insert").forEach(n=>n.remove());
        const cards=Array.from(grid.children).filter(n=>n.classList.contains("product-card"));
        [8,18,28].forEach((after,i)=>{
          if(cards.length>after) {
            const slot=document.createElement("div");slot.className="fm-ad-grid-insert";slot.innerHTML=makeBand(all.slice(10+i*5,15+i*5),2+i,true);
            cards[after].insertAdjacentElement("afterend",slot);
          }
        });
      };
      place();
      new MutationObserver(()=>{if(!grid.querySelector(".fm-ad-grid-insert"))place();}).observe(grid,{childList:true});
    }
    const guide=document.getElementById("fm-market-guide");
    if(guide && !document.getElementById("fm-ad-before-guide")) {
      const slot=document.createElement("div");slot.id="fm-ad-before-guide";slot.className="fm-ad-insert";slot.innerHTML=makeBand(all.slice(25,30),3);
      guide.insertAdjacentElement("beforebegin",slot);
    }
    return true;
  }
  function decorateProductDetails() {
    const content=document.getElementById("productDetailsContent");
    const page=content?.querySelector(".fm-product-page");
    if(!page || page.dataset.fmAdsDecorated==="1")return;
    const all=shuffled(products());
    if(!all.length)return;
    page.dataset.fmAdsDecorated="1";
    const layout=page.querySelector(".fm-product-layout");
    const description=page.querySelector(".fm-product-section");
    if(layout){const slot=document.createElement("div");slot.innerHTML=makeBand(all.slice(0,5),1,true);layout.insertAdjacentElement("afterend",slot.firstElementChild);}
    if(description){const slot=document.createElement("div");slot.innerHTML=makeBand(all.slice(5,10),2,true);description.insertAdjacentElement("afterend",slot.firstElementChild);}
  }
  document.addEventListener("click",event=>{
    const card=event.target.closest("[data-fm-ad-product]");
    if(!card)return;
    event.preventDefault();
    const id=card.getAttribute("data-fm-ad-product");
    if(typeof openProductDetails==="function")openProductDetails(id);
  });
  const start=Date.now();
  const timer=setInterval(()=>{
    if(renderDistributed() || Date.now()-start>30000)clearInterval(timer);
  },700);
  const detailsObserver=new MutationObserver(decorateProductDetails);
  const details=document.getElementById("productDetailsViewer");
  if(details)detailsObserver.observe(details,{childList:true,subtree:true});
  decorateProductDetails();
})();