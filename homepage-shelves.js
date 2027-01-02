/* THE FOUNDERS MARKET — HORIZONTAL PRODUCT SHELVES
   Add this file after app.js in index.html.
   Uses the existing Supabase products and existing cart/details actions.
*/
(function () {
  const shelvesEl = document.getElementById("productShelves");
  const gridEl = document.getElementById("productGrid");
  const flashEl = document.getElementById("flashDeals");
  const resultLineEl = document.querySelector(".result-line");
  const searchEl = document.getElementById("searchInput");
  const sortEl = document.getElementById("sortSelect");
  let promoFilter = "";
  window.fmClearHomepagePromoFilter = () => { promoFilter = ""; };
  const promoMatchers = {
    phones: /phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel/i,
    food: /rice|cooking oil|sunflower oil|vegetable oil|sugar|maize flour|beans|eggs|milk|bread/i,
    tvs: /television|\btv\b|smart tv|led tv|oled|qled/i,
    audio: /speaker|headphone|earbud|earphone|soundbar|audio|subwoofer|stereo/i,
    fridges: /fridge|refrigerator|freezer/i,
    fashion: /shirt|dress|shoe|sneaker|jean|trouser|fashion|bag|watch|clothing/i,
    beauty: /beauty|makeup|cosmetic|skincare|lotion|perfume|hair|skin care/i,
    home: /sink|cabinet|sofa|chair|table|bed|mattress|kitchen|home|furniture|curtain/i,
    computing: /laptop|notebook|macbook|chromebook|computer|desktop|monitor|keyboard|mouse|tablet|printer/i,
    laptops: /laptop|macbook|chromebook|elitebook|thinkpad|ideapad|thinkbook|yoga|latitude|vostro|xps|pavilion|probook|rog strix|katana|hp 250/i,
    laptopBags: /laptop bag|laptop backpack/i,
    laptopMouse: /mouse|mice/i,
    laptopChargers: /laptop charger|notebook charger|usb-c laptop charger/i,
    laptopHeadphones: /headphone|headset|over-ear|on-ear/i,
    freshHome: /sofa|chair|table|bed|mattress|cabinet|kitchen|sink|cookware|pot|pan|blender|kettle|curtain|wardrobe|shelf|furniture|dining|dresser|vanity|laundry|shoe storage/i,
    phonesAudio: /phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel|earbud|earphone|headphone|speaker|soundbar|audio|subwoofer|stereo|airpods|buds|microphone/i,
    savings: /television|smart tv|led tv|oled|qled|\btv\b|fridge|refrigerator|freezer|cooker|microwave|oven|stove/i,
    "shoes": /shoe|sneaker|trainer|heel|sandal|boot/i,
    "bags": /bag|handbag|backpack|purse/i,
    "watches": /watch|wristwatch/i,
    "sunglasses": /sunglasses|eyewear/i,
    "cooking-oil": /cooking oil|sunflower oil|vegetable oil|olive oil/i,
    "baby-food": /cerelac|baby food|infant cereal|formula/i,
    "meat": /beef|chicken|goat|pork|meat|liver|mince/i,
    "drinks": /juice|water|soda|drink|beverage|milk/i,
    "earbuds": /earbud|earphone|headphone|airpods/i,
    "phone-cases": /phone case|phone cover|mobile case/i,
    "chargers": /charger|charging cable|power adapter/i,
    "smart-watch": /smartwatch|smart watch|fitness watch/i,
    "soundbar": /soundbar|home theatre|speaker/i,
    "tv-stand": /tv stand|television stand|media console/i,
    "fridge": /fridge|refrigerator|freezer/i,
    "cooker": /cooker|stove|oven|hot plate/i,
    "sofa": /sofa|couch|settee/i,
    "bed": /bed frame|bed|mattress/i,
    "dining": /dining table|dining set|dining chair/i,
    "curtains": /curtain|drape/i,
    "skincare": /skincare|skin care|lotion|serum|cream|cleanser/i,
    "perfume": /perfume|fragrance|body spray/i,
    "hair": /hair|shampoo|conditioner|wig|braid|curler/i,
    "makeup": /makeup|cosmetic|lipstick|foundation|mascara/i,
    top: /./i
  };
  const foodCategoryId = "feb7d243-6646-4acf-bb4d-b587f24e1799";
  const homeCategoryId = "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a";
  const fashionCategoryId = "af0fd1b2-4071-43f2-bf71-5765167c3093";
  const beautyCategoryId = "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2";
  const electronicsCategoryId = "2b948692-2365-416c-92a6-8546983e0942";
  const excludedHomepageTerms = /aquaculture|beeswax|oxygen generator|industrial|test kit|laboratory|bulk|boardroom|conference|executive|office|commercial|factory|generator|testing|machine/i;
  const topSellingMatchers = [
    /apple iphone 16 pro max/i, /samsung galaxy a16/i, /samsung galaxy a07/i,
    /nokia 105 4g/i, /nokia 110 4g/i, /jbl charge 5/i, /jbl flip 6/i,
    /apple airpods pro/i, /hisense 55-inch qled/i, /ramtons 4-burner gas cooker/i,
    /lg neochef microwave/i, /nike air force 1/i, /adidas samba og/i,
    /double-bowl stainless steel kitchen sink/i, /automatic hair curler/i
  ];
  const homepageName = p => String(p["Fashion"] || "").trim();
  const isEligibleHomepageProduct = (p, key) => {
    const name = homepageName(p);
    const price = Number(p.price_ugx || 0);
    if (String(p.Active || "").toLowerCase() !== "active" || !p.image_url ||
        !String(p.image_url).trim() || !Number.isFinite(price) ||
        (key === "laptops" ? price <= 0 : price < 10000 || price > 5000000) ||
        !name || excludedHomepageTerms.test(name)) return false;
    if (key === "laptops") return String(p.category_id) === electronicsCategoryId && promoMatchers.laptops.test(name) && !/desktop|monitor|printer|scanner|server|backpack|tablet|tower/i.test(name);
    if (key === "laptopBags") return String(p.category_id) === electronicsCategoryId && promoMatchers.laptopBags.test(name);
    if (key === "laptopMouse") return String(p.category_id) === electronicsCategoryId && promoMatchers.laptopMouse.test(name);
    if (key === "laptopChargers") return String(p.category_id) === electronicsCategoryId && promoMatchers.laptopChargers.test(name);
    if (key === "laptopHeadphones") return String(p.category_id) === electronicsCategoryId && promoMatchers.laptopHeadphones.test(name);
    if (key === "freshHome") return String(p.category_id) === homeCategoryId && promoMatchers.freshHome.test(name) && !/boardroom|conference|executive|office|commercial|bed frame|sofa|double-bowl stainless steel kitchen sink cabinet/i.test(name);
    if (key === "phonesAudio") return String(p.category_id) === electronicsCategoryId && promoMatchers.phonesAudio.test(name);
    if (key === "savings") return String(p.category_id) === electronicsCategoryId && promoMatchers.savings.test(name) && !promoMatchers.phones.test(name);
    if (key === "beauty") return String(p.category_id) === beautyCategoryId && /beauty|makeup|cosmetic|skincare|lotion|perfume|hair|skin care|cream|serum|shampoo/i.test(name);
    if (key === "fashion") return String(p.category_id) === fashionCategoryId && /shirt|dress|shoe|sneaker|jean|trouser|fashion|bag|clothing|handbag|heels|sandal/i.test(name);
    if (key === "top") return topSellingMatchers.some(rule => rule.test(name));
    return false;
  };
  const popularityScore = p => {
    const name = homepageName(p);
    return /(apple|samsung|nokia|jbl|hisense|lg|tcl|ramtons|nike|adidas|airpods)/i.test(name) ? 10 : 0;
  };
  const isKeypadPhone = p => /nokia\s*(105|110|150|225)|itel\s*(it2165|it5626)|samsung guru|guru music|keypad|feature phone/i.test(homepageName(p));
  const phoneBrandPriority = p => {
    const name = homepageName(p);
    if (isKeypadPhone(p)) return -1;
    if (/samsung/i.test(name)) return 5;
    if (/tecno/i.test(name)) return 4;
    if (/infinix/i.test(name)) return 3;
    if (/vivo/i.test(name)) return 2;
    if (/iphone|apple|oppo|honor|huawei|motorola|oneplus|xiaomi|redmi|realme|pixel|galaxy/i.test(name)) return 1;
    if (/earbud|earphone|headphone|speaker|soundbar|audio|subwoofer|stereo|airpods|buds|microphone/i.test(name)) return 0;
    return 0;
  };
  // Prefer newest catalogue records; use a Fisher–Yates shuffle when timestamps are absent.
  const sortHomepageProducts = items => {
    const copy = [...items];
    const stamp = p => Date.parse(p.created_at || p.updated_at || "") || 0;
    if (copy.some(p => stamp(p) > 0)) {
      return copy.sort((a,b) => stamp(b)-stamp(a));
    }
    for (let i=copy.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  };
  const sortPhoneHomepageProducts = items => sortHomepageProducts(items);
  function applyPromoFilter(key) {
    scrollToHomepageRow(key);
  }
  function setHeroProductImages() {
    if (!Array.isArray(allProducts) || !allProducts.length) return;
    const activeWithImage = allProducts.filter(p =>
      String(p.Active || "").toLowerCase() === "active" && p.image_url
    );
    const findImage = key => {
      const matcher = promoMatchers[key];
      const product = activeWithImage.find(p => matcher?.test(String(p["Fashion"] || "")));
      if (product?.image_url) return product.image_url;
      // Known Samsung Galaxy A16 image already used by a live product card.
      return key === "phones"
        ? "https://tvcudegehieddykfiuti.supabase.co/storage/v1/object/public/product-images/7075_02.jpg"
        : "";
    };
    document.querySelectorAll("[data-fm-banner-image]").forEach(img => {
      if (img.dataset.loaded === "true") return;
      const src = findImage(img.dataset.fmBannerImage);
      if (!src) { img.hidden = true; return; }
      img.alt = "";
      img.onerror = () => { img.hidden = true; };
      img.onload = () => { img.hidden = false; };
      img.src = src;
      img.dataset.loaded = "true";
    });
  }
  const heroBanner = document.getElementById("fmPromoBanner");
  const heroSlides = heroBanner ? Array.from(heroBanner.querySelectorAll(".fm-hero-slide")) : [];
  const heroDots = Array.from(document.querySelectorAll(".fm-hero-dot"));
  if (heroBanner && heroSlides.length) {
    let heroIndex = 0;
    let heroTimer = 0;
    const showHero = (index, smooth = true) => {
      heroIndex = (index + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[heroIndex];
      heroBanner.scrollTo({left: slide.offsetLeft, behavior: smooth ? "smooth" : "auto"});
      heroDots.forEach((dot,i) => {
        dot.classList.toggle("is-active", i === heroIndex);
        dot.setAttribute("aria-pressed", String(i === heroIndex));
      });
    };
    const syncHero = () => {
      const center = heroBanner.scrollLeft + heroBanner.clientWidth * .41;
      let nearest = 0, distance = Infinity;
      heroSlides.forEach((slide,i) => {
        const d = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center);
        if (d < distance) { distance = d; nearest = i; }
      });
      heroIndex = nearest;
      heroSlides.forEach(slide => slide.setAttribute("aria-hidden", "false"));
      heroDots.forEach((dot,i) => {
        dot.classList.toggle("is-active", i === heroIndex);
        dot.setAttribute("aria-pressed", String(i === heroIndex));
      });
    };
    const startHero = () => {
      window.clearInterval(heroTimer);
      heroTimer = window.setInterval(() => showHero(heroIndex + 1), 4800);
    };
    heroDots.forEach((dot,i) => dot.addEventListener("click",()=>{showHero(i);startHero();}));
    heroBanner.addEventListener("scroll",syncHero,{passive:true});
    heroBanner.addEventListener("touchstart",()=>window.clearInterval(heroTimer),{passive:true});
    heroBanner.addEventListener("touchend",startHero,{passive:true});
    heroBanner.addEventListener("mouseenter",()=>window.clearInterval(heroTimer));
    heroBanner.addEventListener("mouseleave",startHero);
    heroBanner.addEventListener("focusin",()=>window.clearInterval(heroTimer));
    heroBanner.addEventListener("focusout",e=>{if(!heroBanner.contains(e.relatedTarget))startHero();});
    syncHero();
    startHero();
  }
  document.querySelectorAll("[data-fm-filter]").forEach(button=>{
    button.addEventListener("click",()=>applyPromoFilter(button.dataset.fmFilter));
  });
  setHeroProductImages();

  let campaignSlot = document.getElementById("fm-top-ad-slot");
  if (!campaignSlot) {
    campaignSlot = document.createElement("div");
    campaignSlot.id = "fm-top-ad-slot";
    campaignSlot.className = "fm-top-ad-slot";
    document.querySelector(".discovery-heading")?.insertAdjacentElement("afterend", campaignSlot);
  }

  if (!shelvesEl || !gridEl) return;

  let advertisedProductIds = new Set();

  const shelves = [
    {
      title: "Mobile Phones",
      subtitle: "Smartphones and feature phones",
      id: "2b948692-2365-416c-92a6-8546983e0942",
      test: n => /phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel/i.test(n)
    },
    {
      title: "Televisions",
      subtitle: "Bring entertainment home",
      id: "2b948692-2365-416c-92a6-8546983e0942",
      test: n => /television|\btv\b|smart tv|led tv|oled|qled/i.test(n)
    },
    {
      title: "Laptops",
      subtitle: "Work, create and play",
      id: "2b948692-2365-416c-92a6-8546983e0942",
      test: n => /laptop|notebook|macbook|chromebook/i.test(n)
    },
    {
      title: "More Electronics",
      subtitle: "Technology and everyday accessories",
      id: "2b948692-2365-416c-92a6-8546983e0942",
      test: n => !/phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel|television|\btv\b|smart tv|led tv|oled|qled|laptop|notebook|macbook|chromebook/i.test(n)
    },
    { title: "Fashion", subtitle: "Find your own style", id: "af0fd1b2-4071-43f2-bf71-5765167c3093" },
    { title: "Food & Groceries", subtitle: "Everyday favourites", id: "feb7d243-6646-4acf-bb4d-b587f24e1799" },
    { title: "Home & Living", subtitle: "Make your space feel like home", id: "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a" },
    { title: "Real Estate", subtitle: "Discover places and property", id: "a9860cac-ea1f-43e3-ba07-430e148548a3" },
    { title: "Agriculture", subtitle: "Products and opportunities", id: "b43c418d-16f1-4171-bad1-d29f236f1d0e" },
    { title: "Automotive", subtitle: "Parts, accessories and more", id: "21b2574e-41d9-48f8-aa69-cc0b28e5e194" },
    { title: "Beauty", subtitle: "Beauty and personal care", id: "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2" },
    { title: "Books & Stationery", subtitle: "Ideas for every day", id: "5ba68b9a-7968-4b26-ae42-a60de7242d79" },
    { title: "Sports", subtitle: "Get ready to move", id: "933a0644-7b45-43d2-b24e-ffd8dc6d18cf" },
    { title: "Toys & Games", subtitle: "Fun for every age", id: "09aaf06e-8513-4a65-8fa1-91e32ba1c85c" },
    { title: "Baby & Kids", subtitle: "Little things, big joy", id: "609a1abe-e211-4503-bcab-4a1f0b1038d9" }
  ];

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[c]);

  // Wishlist is stored on this device; it does not change orders or product records.
  const wishlistStorageKey = "foundersMarketWishlist";
  function readWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(wishlistStorageKey) || "[]");
      return new Set(Array.isArray(saved) ? saved.map(String) : []);
    } catch (_) {
      return new Set();
    }
  }
  const savedWishlist = readWishlist();

  const FM_SHELF_CART_ICON = "<svg class=\"fm-cart-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 8H6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/></svg>";
  function card(product) {
    const supplier = product.fulfillment_type === "supplier_order";
    const id = esc(product["Founders Sample Products"] || product.id);
    const name = esc(product["Fashion"] || "Product");
    const image = esc(product.image_url || "");
    const price = Number(product.price_ugx || 0);
    const oldPrice = Number(product.original_price_ugx || 0);
    const discount = oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
    return `
      <article class="product-card fm-row-card" data-product-id="${id}" role="link" tabindex="0" aria-label="View ${name}">
        <div class="product-image">
          ${image ? `<img class="product-preview" src="${image}" alt="${name}" loading="lazy" onerror="this.closest('.product-card').hidden=true">` : ""}
          <button type="button" class="quick-add-btn" data-quick-add data-product-id="${id}" aria-label="Add ${name} to cart">+</button>
        </div>
        <div class="product-info">
          <h3>${name}</h3>
          <strong class="fm-card-price">${supplier ? "Price on request" : "UGX " + price.toLocaleString("en-US")}</strong>
          ${oldPrice > price && !supplier ? `<del class="fm-row-old-price">UGX ${oldPrice.toLocaleString("en-US")}</del><small class="fm-row-discount">-${discount}%</small>` : ""}
          <button type="button" class="fm-card-add add-to-cart-btn" data-card-add data-product-id="${id}" data-supplier="${supplier}">${supplier ? "Request Quote" : `${FM_SHELF_CART_ICON}<span>🛒 Add to Cart</span>`}</button>
        </div>
      </article>`;
  }
  function renderFlashDeals() {
  if (!flashEl) return;

  const featured = sortHomepageProducts(allProducts
    .filter(product => {
      const active = String(product.Active || "").toLowerCase() === "active";
      const eligible = product.fulfillment_type !== "supplier_order";
      const price = Number(product.price_ugx || 0);
      const oldPrice = Number(product.original_price_ugx || product.oldPrice || 0);
      const manuallySelected = product.is_flash_sale === true ||
        product.flash_sale_selected === true || product.flash_sale === true;
      return active && eligible && price > 0 && oldPrice > price && (oldPrice > price || manuallySelected);
    })).slice(0, 20);

  const flashSection = flashEl.closest(".fm-flash-section");
  if (!featured.length) {
    // Keep the Flash Sales section present on first load without inventing discounts.
    flashEl.innerHTML = '<p class="fm-flash-empty">No active flash sales right now. Check back soon.</p>';
    if (flashSection) flashSection.hidden = false;
    return;
  }
  if (flashSection) flashSection.hidden = false;
  flashEl.innerHTML = featured.map(card).join("");
}

let shelvesRenderedProductCount = -1;

let homepageRowConfigs = [];
  let activeShelfPage = null;

  function showShelves() {
    const activePool = allProducts.filter(p =>
      String(p.Active || "").toLowerCase() === "active" &&
      p.image_url && String(p.image_url).trim() &&
      Number(p.price_ugx || 0) > 0
    );
    const byCategory = (id, matcher = null) => sortHomepageProducts(activePool.filter(p =>
      String(p.category_id) === id && (!matcher || matcher.test(String(p["Fashion"] || "")))
    ));
    const ids = {
      food:"feb7d243-6646-4acf-bb4d-b587f24e1799",
      electronics:"2b948692-2365-416c-92a6-8546983e0942",
      fashion:"af0fd1b2-4071-43f2-bf71-5765167c3093",
      beauty:"cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2",
      home:"d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a",
      automotive:"21b2574e-41d9-48f8-aa69-cc0b28e5e194",
      baby:"609a1abe-e211-4503-bcab-4a1f0b1038d9",
      sports:"933a0644-7b45-43d2-b24e-ffd8dc6d18cf",
      accessories:"8275c8f3-e6d8-461b-b042-8ee9a37774dd"
    };
    const name = p => String(p["Fashion"] || "");
    const food = byCategory(ids.food);
    const pickFood = (pattern, preferred = /./) => {
      const matches = food.filter(p => pattern.test(name(p)));
      return matches.find(p => preferred.test(name(p))) || matches[0] || null;
    };
    const foodEssentials = [
      pickFood(/^Rice\s*\(/i,/^Rice\s*\(1\s*kg\)/i) || pickFood(/\brice\b/i,/^(White|Brown|Basmati) Rice/i),
      pickFood(/cooking oil/i,/Cooking Oil \(2 litres\)|Sunflower Cooking Oil/i),
      pickFood(/\bsugar\b/i,/^Sugar \(1 kg\)/i),
      pickFood(/maize flour/i,/Maize Flour \(2 kg\)/i),
      pickFood(/\bbeans\b/i,/Dried Beans \(2 kg\)|Beans \(1 kg\)/i),
      pickFood(/\beggs\b/i,/Eggs \(tray of 30\)/i),
      pickFood(/\bmilk\b/i,/Milk \(1 litre\)|Fresh Milk \(1 litre\)|Fresh Cow Milk \(1 litre\)/i),
      pickFood(/\bbread\b/i,/Bread \(loaf\)|Bread \(large loaf\)|Brown Bread/i)
    ].filter(Boolean);
    const foodEssentialIds = new Set(foodEssentials.map(p => String(p["Founders Sample Products"])));
    const electronics = byCategory(ids.electronics);
    const phonePattern = /smartphone|mobile phone|cell phone|feature phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel|tablet|ipad/i;
    const shoePattern = /shoe|sneaker|trainer|heel|sandal|boot/i;
    const womenPattern = /women|woman|ladies|lady|girls|girl|female|women's|ladies'/i;
    const accessoryPattern = /car|auto|tyre|tire|vehicle|motor|hammer|reflective vest|vest|jack|jumper|wiper|seat cover|floor mat|car mat|dash|steering|headlight|tail light|brake|battery|tool kit|repair|compressor|pump|horn|mirror|roof rack|organizer|wheel|rim|spanner|socket|tow|warning triangle|first aid|puncture|inflator/i;
    const fashion = byCategory(ids.fashion);
    const carOnlyPattern = /car|automotive|tyre|tire|vehicle|reflective vest|car hammer|tyre kit/i;
    const rows = [
      {key:"flash-sales",title:"Flash Sales",subtitle:"Real price drops • Limited-time offers",categoryId:"",items:[]},
      {key:"food-essentials",title:"Food Essentials",subtitle:"Rice, cooking oil, sugar & everyday staples",categoryId:ids.food,items:foodEssentials},
      {key:"phones-tablets",title:"Phones & Tablets",subtitle:"Stay connected • Phones, tablets & accessories",categoryId:ids.electronics,items:electronics.filter(p => phonePattern.test(name(p)))},
      {key:"tvs-electronics",title:"TVs & Electronics",subtitle:"Entertainment, appliances & technology",categoryId:ids.electronics,items:electronics.filter(p => !phonePattern.test(name(p)))},
      {key:"laptops-computers",title:"Laptops & Computers",subtitle:"HP, Dell, Lenovo, Apple & more • Pay on delivery",categoryId:ids.electronics,items:electronics.filter(p => /laptop|notebook|macbook|chromebook|elitebook|thinkpad|ideapad|latitude|pavilion|vivobook|aspire|gaming|inspiron|vostro|xps|probook|thinkbook|yoga [0-9]/i.test(name(p)) && !/desktop|monitor|motherboard|mouse|backpack|printer|scanner|tower|all-in-one|optiplex|scanjet|laserjet|proone/i.test(name(p))).slice(0,24),endless:true},
      {key:"mens-fashion",title:"Men's Fashion",subtitle:"Everyday style, clothing & accessories",categoryId:ids.fashion,items:fashion.filter(p => !shoePattern.test(name(p)) && !womenPattern.test(name(p)) && !carOnlyPattern.test(name(p)))},
      {key:"womens-fashion",title:"Women's Fashion",subtitle:"New looks, clothing & accessories",categoryId:ids.fashion,items:fashion.filter(p => !shoePattern.test(name(p)) && womenPattern.test(name(p)) && !carOnlyPattern.test(name(p)))},
      {key:"shoes",title:"Shoes",subtitle:"Footwear for every occasion",categoryId:ids.fashion,items:fashion.filter(p => shoePattern.test(name(p)) && !carOnlyPattern.test(name(p)))},
      {key:"car-accessories",title:"Car Accessories",subtitle:"Vehicle care, safety & useful accessories",categoryId:ids.automotive,items:byCategory(ids.automotive,accessoryPattern)},
      {key:"home-kitchen",title:"Home & Kitchen",subtitle:"Make every room work better",categoryId:ids.home,items:byCategory(ids.home)},
      {key:"grocery",title:"Grocery",subtitle:"More food, pantry & household essentials",categoryId:ids.food,items:food.filter(p => !foodEssentialIds.has(String(p["Founders Sample Products"])))},
      {key:"beauty-health",title:"Beauty & Health",subtitle:"Personal care, skincare & wellness",categoryId:ids.beauty,items:byCategory(ids.beauty)},
      {key:"baby-kids",title:"Baby & Kids",subtitle:"Baby care, clothes & toys",categoryId:ids.baby,items:byCategory(ids.baby)},
      {key:"sports-fitness",title:"Sports & Fitness",subtitle:"Gym, football & outdoor",categoryId:ids.sports,items:byCategory(ids.sports)},
      {key:"bags-watches-accessories",title:"Bags, Watches & Accessories",subtitle:"Bags, watches & sunglasses",categoryId:ids.accessories,items:byCategory(ids.accessories)}
    ];
    // Flash Sales is shown only when there are genuine discounted products.
    const flashProducts = sortHomepageProducts(allProducts.filter(p =>
      String(p.Active || "").toLowerCase() === "active" &&
      p.fulfillment_type !== "supplier_order" &&
      Number(p.original_price_ugx || 0) > Number(p.price_ugx || 0) &&
      Number(p.price_ugx || 0) > 0 && p.image_url && String(p.image_url).trim()
    ));
    rows[0].items = flashProducts;
    homepageRowConfigs = rows.filter(row => row.items.length > 0);
    const section = row => `
      <section class="product-shelf fm-home-row" id="fm-row-${row.key}" data-home-row="${row.key}">
        <div class="fm-home-row-heading">
          <div class="fm-home-row-copy">
            <h3 class="fm-home-row-title">${esc(row.title)}</h3>
            <p class="fm-home-row-subtitle">${esc(row.subtitle)}</p>
          </div>
          <button class="shelf-explore fm-home-arrow" type="button" data-shelf-category="${esc(row.categoryId)}" data-shelf-key="${row.key}" aria-label="View all ${esc(row.title)}">
            <span>›</span><small>View All</small>
          </button>
        </div>
        <div class="shelf-track${row.endless ? " fm-laptops-track" : ""}" aria-label="${esc(row.title)} products" ${row.endless ? 'data-fm-endless="laptops"' : ""}>
          ${row.items.map(card).join("")}
        </div>
      </section>`;
    shelvesEl.innerHTML = homepageRowConfigs.map(section).join("");
    shelvesEl.hidden = false;
    gridEl.hidden = true;
    gridEl.innerHTML = "";
    if (resultLineEl) resultLineEl.hidden = true;
    const heading = document.querySelector(".section-heading");
    if (heading) heading.hidden = true;
    const flashSection = flashEl?.closest(".fm-flash-section");
    if (flashSection) flashSection.hidden = true;
    shelvesRenderedProductCount = allProducts.length;
    setupLaptopEndlessTrack();
    console.info("[THE FOUNDERS MARKET] Homepage row counts", Object.fromEntries(rows.map(row => [row.title,row.items.length])));
  }

  function scrollToHomepageRow(key) {
    const aliases = {
      phones:"phones-tablets", tablets:"phones-tablets", tvs:"tvs-electronics", audio:"tvs-electronics",
      fridges:"tvs-electronics", laptops:"laptops-computers", computing:"laptops-computers", fashion:"mens-fashion", beauty:"beauty-health", home:"home-kitchen",
      food:"grocery",
      "baby-kids":"baby-kids", baby:"baby-kids",
      sports:"sports-fitness", "sports-fitness":"sports-fitness",
      accessories:"bags-watches-accessories", "bags-watches-accessories":"bags-watches-accessories"
    };
    const target = document.getElementById("fm-row-" + (aliases[key] || key));
    if (target) target.scrollIntoView({behavior:"smooth",block:"start"});
  }

  function openShelfCategoryPage(key) {
    const row = homepageRowConfigs.find(item => item.key === key);
    if (!row) return;
    activeShelfPage = key;
    activeCategory = row.categoryId;
    promoFilter = "";
    if (searchEl) searchEl.value = "";
    renderCategories();
    showGrid();
    document.getElementById("shop")?.scrollIntoView({behavior:"smooth",block:"start"});
  }

  function closeShelfCategoryPage() {
    activeShelfPage = null;
    activeCategory = "All";
    promoFilter = "";
    if (searchEl) searchEl.value = "";
    renderCategories();
    renderHomepage();
    document.getElementById("fm-row-food-essentials")?.scrollIntoView({behavior:"smooth",block:"start"});
  }

  const laptopFilterState = {brand:"",price:"",ram:""};
  function laptopRam(product) {
    const text = String(product["Fashion"] || "") + " " + String(product.description || "");
    return (text.match(/\b(8|16|32|64)\s*GB\s*(?:RAM)?\b/i) || [])[1] || "";
  }
  function laptopBrand(product) {
    const name = String(product["Fashion"] || "");
    return (name.match(/^(HP|Dell|Lenovo|Apple|ASUS|Acer|MSI|Samsung|Google)/i) || [,"Other"])[1];
  }
  function setupLaptopEndlessTrack() {
    const track = shelvesEl.querySelector('[data-fm-endless="laptops"]');
    if (!track || track.dataset.fmLoopReady === "true") return;
    const row = homepageRowConfigs.find(item => item.key === "laptops-computers");
    if (!row || row.items.length < 2) return;
    track.dataset.fmLoopReady = "true";
    let cursor = 0;
    let appending = false;
    const source = row.items.slice();
    const shuffle = list => {
      const out = list.slice();
      for (let i=out.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [out[i],out[j]]=[out[j],out[i]]; }
      return out;
    };
    let cycle = shuffle(source);
    const appendBatch = () => {
      if (appending) return;
      appending = true;
      const batch = [];
      for (let i=0;i<12;i++) {
        if (cursor >= cycle.length) { cycle = shuffle(source); cursor = 0; }
        batch.push(cycle[cursor++]);
      }
      const fragment = document.createDocumentFragment();
      batch.forEach(product => {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = card(product).trim();
        if (wrapper.firstElementChild) fragment.appendChild(wrapper.firstElementChild);
      });
      track.appendChild(fragment);
      // Bound DOM size. Keep the user's visual position stable when pruning old cards.
      const maxCards = 60;
      if (track.children.length > maxCards) {
        const removeCount = Math.min(12, track.children.length - maxCards);
        let removedWidth = 0;
        for (let i=0;i<removeCount;i++) {
          const item = track.children[i];
          const style = getComputedStyle(item);
          removedWidth += item.getBoundingClientRect().width + (parseFloat(style.marginRight)||0);
        }
        const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
        removedWidth += Math.max(0,removeCount-1)*gap;
        for (let i=0;i<removeCount;i++) track.firstElementChild?.remove();
        track.scrollLeft = Math.max(0,track.scrollLeft-removedWidth);
      }
      appending = false;
    };
    let scheduled = false;
    track.addEventListener("scroll", () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const firstCard = track.querySelector(".fm-row-card");
        const threshold = (firstCard?.getBoundingClientRect().width || 130) * 3;
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - threshold) appendBatch();
      });
    }, {passive:true});
    track.dataset.fmInitialCount = String(source.length);
    console.info("[THE FOUNDERS MARKET] Laptop endless row ready", {startingCount:source.length,appendBatch:12,maxDomCards:60});
  }

  function showGrid() {
    if (!activeShelfPage) {
      shelvesEl.hidden = false;
      gridEl.hidden = true;
      if (resultLineEl) resultLineEl.hidden = true;
      return;
    }
    const isSearchPage = activeShelfPage === "__search";
    const row = isSearchPage ? null : homepageRowConfigs.find(item => item.key === activeShelfPage);
    if (!isSearchPage && !row) { closeShelfCategoryPage(); return; }
    const search = (searchEl?.value || "").toLowerCase().trim();
    let list = isSearchPage ? [...allProducts].filter(p => String(p.Active || "").toLowerCase() === "active" && p.image_url && String(p.image_url).trim()) : [...row.items];
    if (!isSearchPage && row.key === "laptops-computers") {
      if (laptopFilterState.brand) list = list.filter(p => laptopBrand(p).toLowerCase() === laptopFilterState.brand.toLowerCase());
      if (laptopFilterState.price === "under2") list = list.filter(p => Number(p.price_ugx||0) < 2000000);
      if (laptopFilterState.price === "2to35") list = list.filter(p => Number(p.price_ugx||0) >= 2000000 && Number(p.price_ugx||0) <= 3500000);
      if (laptopFilterState.price === "over35") list = list.filter(p => Number(p.price_ugx||0) > 3500000);
      if (laptopFilterState.ram) list = list.filter(p => laptopRam(p) === laptopFilterState.ram);
    }
    if (search) list = list.filter(p =>
      String(p["Fashion"] || "").toLowerCase().includes(search) ||
      String(p.description || "").toLowerCase().includes(search)
    );
    if (sortEl?.value === "low") list.sort((a,b) => Number(a.price_ugx || 0)-Number(b.price_ugx || 0));
    else if (sortEl?.value === "high") list.sort((a,b) => Number(b.price_ugx || 0)-Number(a.price_ugx || 0));
    shelvesEl.hidden = true;
    gridEl.hidden = false;
    if (resultLineEl) resultLineEl.hidden = false;
    if (campaignSlot) campaignSlot.hidden = true;
    const count = document.getElementById("resultCount");
    if (count) count.textContent = list.length + " products";
    gridEl.innerHTML = `
      <div class="fm-category-page-head">
        <button type="button" class="fm-category-back" data-category-back>← Back to Homepage</button>
        <div><h2>${isSearchPage ? "Search Results" : esc(row.title)}</h2><p>${list.length} products</p></div>
      </div>
      ${!isSearchPage && row.key === "laptops-computers" ? `
        <div class="fm-laptop-filters">
          <select data-laptop-filter="brand" aria-label="Filter laptops by brand"><option value="">All brands</option>${[...new Set(row.items.map(laptopBrand))].sort().map(v=>`<option value="${esc(v)}" ${laptopFilterState.brand===v?"selected":""}>${esc(v)}</option>`).join("")}</select>
          <select data-laptop-filter="price" aria-label="Filter laptops by price"><option value="">All prices</option><option value="under2" ${laptopFilterState.price==="under2"?"selected":""}>Under UGX 2M</option><option value="2to35" ${laptopFilterState.price==="2to35"?"selected":""}>UGX 2M–3.5M</option><option value="over35" ${laptopFilterState.price==="over35"?"selected":""}>Above UGX 3.5M</option></select>
          <select data-laptop-filter="ram" aria-label="Filter laptops by RAM"><option value="">Any RAM</option><option value="8" ${laptopFilterState.ram==="8"?"selected":""}>8GB RAM</option><option value="16" ${laptopFilterState.ram==="16"?"selected":""}>16GB RAM</option><option value="32" ${laptopFilterState.ram==="32"?"selected":""}>32GB RAM</option><option value="64" ${laptopFilterState.ram==="64"?"selected":""}>64GB RAM</option></select>
        </div>` : ""}
      ${list.length ? list.map(card).join("") : '<p class="fm-no-results">No products match your search.</p>'}`;
  }

  function renderHomepage() {
    renderFlashDeals();
    if (shelvesRenderedProductCount !== allProducts.length || !shelvesEl.children.length) showShelves();
    showGrid();
  }

  // Replace the global renderer used by category controls and product loading.
  renderProducts = renderHomepage;
  searchEl?.addEventListener("input", () => {
    if (searchEl.value.trim()) {
      activeShelfPage = "__search";
      showGrid();
    } else if (activeShelfPage === "__search") {
      activeShelfPage = null;
      renderHomepage();
    } else if (activeShelfPage) {
      showGrid();
    }
  });
  sortEl?.addEventListener("change", () => { if (activeShelfPage) showGrid(); });
  searchEl?.addEventListener("input", () => { if (activeShelfPage) showGrid(); });
  sortEl?.addEventListener("change", () => { if (activeShelfPage) showGrid(); });
  window.addEventListener("fm:products-loaded", () => {
    shelvesRenderedProductCount = -1;
    renderHomepage();
  });

  // Full-width product-card Add to Cart action.
  document.addEventListener("click", event => {
    const button = event.target.closest(".fm-card-add[data-card-add]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    if (button.dataset.supplier === "true") {
      window.open("https://wa.me/256774189070?text=" + encodeURIComponent("Hello FOUNDERS MARKET, I need a supplier quote for this product."), "_blank");
      return;
    }
    window.fmSetAddedButton?.(button, button.dataset.productId, "Add to Cart");
  }, true);

  // Quick-add works on homepage shelves, filtered product grid and Flash Sales.
  document.addEventListener("click", event => {
    const button = event.target.closest(".quick-add-btn[data-quick-add]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const added = window.fmQuickAddProduct?.(button.dataset.productId);
    if (added) {
      button.textContent = "✓";
      button.classList.add("is-added");
      window.clearTimeout(button._fmCheckTimer);
      button._fmCheckTimer = window.setTimeout(() => {
        button.textContent = "+";
        button.classList.remove("is-added");
      }, 1500);
    }
  }, true);

  function handleWishlistClick(event) {
    const button = event.target.closest(".fm-wishlist-button");
    if (!button) return false;
    event.preventDefault();
    event.stopPropagation();
    const id = String(button.dataset.wishlistId || "");
    if (!id) return true;
    if (savedWishlist.has(id)) savedWishlist.delete(id);
    else savedWishlist.add(id);
    try {
      localStorage.setItem(wishlistStorageKey, JSON.stringify([...savedWishlist]));
    } catch (_) {}
    const isSaved = savedWishlist.has(id);
    document.querySelectorAll(".fm-wishlist-button").forEach(item => {
      if (String(item.dataset.wishlistId) !== id) return;
      item.classList.toggle("is-saved", isSaved);
      item.setAttribute("aria-pressed", isSaved ? "true" : "false");
      item.setAttribute("aria-label", isSaved ? "Remove from wishlist" : "Add to wishlist");
      item.textContent = isSaved ? "♥" : "♡";
    });

    // Reuse the existing site toast; wishlist storage and cart actions remain unchanged.
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = isSaved ? "♥ Saved to wishlist" : "Removed from wishlist";
      toast.classList.add("show");
      window.clearTimeout(window.fmWishlistToastTimer);
      window.fmWishlistToastTimer = window.setTimeout(() => toast.classList.remove("show"), 1800);
    }
    return true;
  }

  flashEl?.addEventListener("click", event => {
    if (handleWishlistClick(event)) return;

    const details = event.target.closest(".view-details");
    const productCard = event.target.closest(".product-card");

    if (details) {
      event.preventDefault();
      event.stopPropagation();
      openProductDetails(details.dataset.productId);
    } else if (productCard) {
      event.preventDefault();
      openProductDetails(productCard.dataset.productId);
    }
  });

  shelvesEl.addEventListener("click", event => {
    if (handleWishlistClick(event)) return;
    const explore = event.target.closest(".shelf-explore[data-shelf-key]");
    if (explore) {
      event.preventDefault();
      event.stopPropagation();
      openShelfCategoryPage(explore.dataset.shelfKey);
      return;
    }
    const details = event.target.closest(".view-details");
    const productCard = event.target.closest(".product-card[data-product-id]");
    if (details) {
      event.preventDefault(); event.stopPropagation();
      openProductDetails(details.dataset.productId);
    } else if (productCard && !event.target.closest("button,a,input,select,textarea")) {
      event.preventDefault();
      openProductDetails(productCard.dataset.productId);
    }
  });

  gridEl.addEventListener("change", event => {
    const filter = event.target.closest("[data-laptop-filter]");
    if (!filter) return;
    laptopFilterState[filter.dataset.laptopFilter] = filter.value;
    showGrid();
  });
  gridEl.addEventListener("click", event => {
    const back = event.target.closest("[data-category-back]");
    if (back) {
      event.preventDefault();
      closeShelfCategoryPage();
    }
  }, true);

  // Delegated handlers keep dynamically rendered ad banners and brand chips interactive.
  document.addEventListener("click", event => {
    const ad = event.target.closest(".fm-category-ad");
    if (ad) {
      event.preventDefault();
      applyPromoFilter(ad.dataset.fmAdFilter || "all");
      return;
    }
    const brand = event.target.closest("[data-fm-brand]");
    if (brand) {
      event.preventDefault();
      promoFilter = "";
      activeCategory = "All";
      if (searchEl) searchEl.value = brand.dataset.fmBrand || "";
      renderCategories();
      renderHomepage();
      document.getElementById("productGrid")?.scrollIntoView({behavior:"smooth",block:"start"});
    }
  });

  document.querySelectorAll(".fm-category-shortcut").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderHomepage();
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Capture wishlist taps before the main app's product-card click handler.
  gridEl.addEventListener("click", event => {
    if (handleWishlistClick(event)) return;
  }, true);

  shelvesEl.addEventListener("keydown", event => {
    if ((event.key !== "Enter" && event.key !== " ") || !event.target.matches("[data-product-id][role='link']")) return;
    event.preventDefault();
    openProductDetails(event.target.dataset.productId);
  });

  // IN-FLOW ADVERTISING: independent products, filtered against the live catalogue.
  const campaignProducts = [
    {id:"solar-lamp-pair",name:"Oraimo SmartLamp Solar (2 Pack)",image:"https://cdn-img.oraimo.com/fit-in/600x600/NG/product/2024/10/22/OSL-201A-A1.png",match:["oraimo smartlamp solar"],price:35000,icon:"☀️",desc:"Two solar-powered lamps with two lighting modes for everyday home lighting.",group:"Electrical Appliances",collection:"Solar Lamps",source:"Oraimo Uganda"},
    {id:"electric-hotplate",name:"Oraimo FlexiCooker Electric Hot Plate",image:"https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2025/05/07/oraimo-Flexi-Cooker-OCS-201A.png",match:["oraimo flexicooker"],price:130000,icon:"🍳",desc:"A 2200W electric ceramic hot plate for convenient everyday cooking.",group:"Electrical Appliances",collection:"Electric Hot Plates",source:"Oraimo Uganda"},
    {id:"hair-trimmer",name:"Oraimo SmartTrimmer 2 Pro",image:"https://us.oraimo.com/cdn/shop/files/61BKrBXVxcL._SL1080_5aa884e9-16db-4195-8963-4cda95d71c68.jpg?v=1770782205",match:["oraimo smarttrimmer"],price:48000,icon:"✂️",desc:"Rechargeable grooming trimmer with adjustable blade head and cordless use.",group:"Personal Care",collection:"Hair Trimmers",source:"Oraimo Uganda"},
    {id:"dry-iron",name:"Pixel 1000W Dry Flat Iron",image:"https://ug.jumia.is/cms/external/pet/PI714HA4K6ELZNAFAMZ/1d7fd6985a95c965df4bb10513a25f06.jpg",match:["pixel dry flat iron"],price:26500,icon:"👔",desc:"A compact fast-heating dry iron for everyday clothes care.",group:"Electrical Appliances",collection:"Dry Irons",source:"Jumia Uganda"},
    {id:"digital-food-scale",name:"CYFAZA Digital Kitchen Scale 10kg",image:"https://www.cdiscount.com/pdt2/4/4/3/1/700x700/aih9368059256443/rw/le-noir-balance-de-cuisine-numerique-10kg-multi.jpg",match:["cyfaza digital food scale"],price:22299,icon:"⚖️",desc:"Digital kitchen scale for weighing ingredients while cooking and baking.",group:"Kitchen & Dining",collection:"Kitchen Scales",source:"Jumia Uganda"},
    {id:"blender-cup",name:"Oraimo SmartBlender Cup 1L",image:"https://cdn-img.oraimo.com/tinymce/images/392a4370e9c85bec9011ae088054c2c36745a621c5ca9.jpg",match:["oraimo smartblender cup"],price:99000,icon:"🥤",desc:"Portable 1-litre blender cup for smoothies and drinks on the go.",group:"Electrical Appliances",collection:"Blenders",source:"Oraimo Uganda"},
    {id:"roch-kettle",name:"Roch 2L Electric Kettle",image:"https://www.ourmarket24.com/images/detailed/7/3_d8q2-mb.jpg",match:["roch 2 litres fast boiling percolator"],price:15900,icon:"🫖",desc:"Two-litre electric kettle for boiling water at home or in the office.",group:"Electrical Appliances",collection:"Electric Kettles",source:"Jumia Uganda"},
    {id:"pixel-blender",name:"Pixel 1.5L Blender with Grinder",image:"https://m2.dantty.com/images/products/Dantty-67891ea0e3770.webp",match:["pixel 1.5 liters blender"],price:47700,icon:"🥤",desc:"Kitchen blender set with a 1.5-litre jar and grinder attachment.",group:"Electrical Appliances",collection:"Blenders",source:"Jumia Uganda"},
    {id:"hisense-microwave",name:"Hisense 20L Microwave Oven",image:"https://newworld.co.za/cdn/shop/files/H20MOWS10.jpg?v=1715116892",match:["hisense 20 liters microwave"],price:226800,icon:"🍲",desc:"20-litre microwave oven for reheating and everyday kitchen use.",group:"Electrical Appliances",collection:"Microwave Ovens",source:"Jumia Uganda"},
    {id:"marado-kettle",name:"Marado 2.3L Electric Kettle",image:"https://moonkuwait.com/cdn/shop/files/marado-electric-heat-jug-kettle-2-3l-ma-2323-pinoyhyper-1.jpg?v=1738867558",match:["marado electric kettle"],price:24400,icon:"🫖",desc:"Electric kettle with a 2.3-litre capacity for everyday hot drinks.",group:"Electrical Appliances",collection:"Electric Kettles",source:"Jumia Uganda"},
    {id:"mosquito-net",name:"David Four-Stand Mosquito Net",image:"https://img.kilimall.com/c/obs/seller/100012047/goods_image/260227213843_4ac16dcad25033e872c38b487b82467a.jpeg",match:["david ultimate protection cozy mosquito net"],price:34000,icon:"🛏️",desc:"Bed mosquito net supplied with four supporting stands.",group:"Home & Bedding",collection:"Mosquito Nets",source:"Jumia Uganda"},
    {id:"roch-smart-tv",name:"Roch 32-inch Smart Android TV",image:"https://noblesmartgh.com/wp-content/uploads/2022/07/3.jpg",match:["roch 32 inch smart android"],price:349000,icon:"📺",desc:"32-inch smart television listing with Android smart-TV features.",group:"TVs & Electronics",collection:"Televisions",source:"Jumia Uganda"},
    {id:"water-jug-set",name:"Tankoo Water Jug Set with 4 Cups",image:"https://ug.jumia.is/product/65/7411062/1.jpg",match:["tankoo large melamine water jug set"],price:11200,icon:"🥛",desc:"Reusable serving jug set supplied with four matching cups.",group:"Kitchen & Dining",collection:"Water Jugs",source:"Jumia Uganda"},
    {id:"coffee-cups",name:"Happy Home 6-Piece Coffee Cups",image:"https://spx.mk/cdn/shop/files/7250-set6soljizakafe_or.png?v=1756331387",match:["happy home 6set modern colored coffee cups"],price:8800,icon:"☕",desc:"Six-piece coloured coffee cup set for home serving.",group:"Kitchen & Dining",collection:"Coffee Cups",source:"Jumia Uganda"},
    {id:"couple-watches",name:"Couple Silicone-Band Watches Set",image:"https://i.ebayimg.com/images/g/43AAAeSwqNdpVByj/s-l1600.jpg",match:["couple watches casual silicone band"],price:21074,icon:"⌚",desc:"Matching casual quartz watches with silicone bands.",group:"Fashion & Accessories",collection:"Watches",source:"Jumia Uganda"},
    {id:"usb-flash",name:"128GB USB Flash Drive with OTG Adapter",image:"https://rukmini1.flixcart.com/image/1500/1500/xif0q/pendrive/pendrive/u/i/e/v220-2in1-otg-metals-hp-original-imagtwytgtvd2gtf.jpeg?q=70",match:["gueeton 128gb usb flash drive"],price:20700,icon:"💾",desc:"128GB USB storage listing with a three-in-one OTG adapter.",group:"TVs & Electronics",collection:"USB Flash Drives",source:"Jumia Uganda"},
    {id:"bedsheets",name:"Grace Foam 5×6 Bedsheet Set",image:"https://sangz.store/1776679727751-39bfe1b5740756e3.jpg",match:["grace foam 5 6 cotton urban design bedsheets"],price:25000,icon:"🛌",desc:"Cotton-look 5×6 bedsheet set supplied with two pillowcases.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-grace-5x6-cotton",name:"Grace Foam 5×6 Double Cotton Bedsheets",image:"https://img.kilimall.com/c/obs/seller/100003922/goods_image/241127125617_4214d39a671d227a46291b9e694ab3fe.jpeg",match:["grace foam 5 6 double cotton bedsheets"],price:47500,icon:"🛏️",desc:"Four-piece 5×6 cotton bedsheet set with two bed sheets and two pillowcases.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-egyptian-6x6",name:"6×6 Egyptian Cotton Bedsheet Set",image:"https://i5.walmartimages.com/seo/6-Pieces-1000-Thread-Count-100-Egyptian-Cotton-Sheets-King-Size-Pack-Ultra-Smooth-Sateen-Weave-Bed-Sheets-Pack-15-Deep-Pockets-Damask-Stripe-Veiled-R_edbf1073-2c14-4948-a7ee-3146463f5e51.8b94054bcf1f5ac6be4662b64fa94157.jpeg",match:["6x6 egyptian cotton bedsheet set"],price:75000,icon:"🛏️",desc:"Four-piece king-size Egyptian cotton set with two bedsheets and two pillowcases.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-egyptian-5x6-stripe",name:"5×6 Egyptian Cotton Invisible-Stripe Set",image:"https://almaamoun.com/cdn/shop/files/FlatKashmirD.jpg?v=1709450467",match:["5x6 egyptian cotton invisible stripe bedsheets"],price:70000,icon:"🛏️",desc:"Four-piece 5×6 cotton set with two bedsheets and two pillowcases in an invisible-stripe design.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-duvet-5x6",name:"Grace Foam 5×6 Duvet Set",image:"https://m2.dantty.com/images/xmlsp/Dantty-67c7236711ac2.jpeg",match:["grace foam 5x6 duvet set"],price:40100,icon:"🛌",desc:"Five-piece bedding option with one duvet, one bedsheet and two pillowcases; colour designs vary.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-striped-satin",name:"Striped Satin Polycotton Bedsheets",image:"https://almaamoun.com/cdn/shop/files/FlatKashmirD.jpg?v=1709450467",match:["striped satin polycotton bedsheets"],price:46900,icon:"🛏️",desc:"Striped satin-finish polycotton bedsheet option for a smooth, decorative bedroom look.",group:"Home & Bedding",collection:"Bedsheets",source:"Jumia Uganda"},
    {id:"bedsheets-pure-cotton-5x6",name:"100% Pure Cotton 5×6 Bedsheet Set",image:"https://img.kilimall.com/c/obs/seller/100003922/goods_image/241127125617_4214d39a671d227a46291b9e694ab3fe.jpeg",match:["100 pure cotton 5x6 bedsheet set"],price:65000,icon:"🛏️",desc:"Four-piece 5×6 pure-cotton set with one fitted sheet, one flat sheet and two pillowcases.",group:"Home & Bedding",collection:"Bedsheets",source:"Jaguza Store"},
    {id:"midea-steam-iron",name:"Midea 2000–2400W Steam Iron",image:"https://sociam.ci/gestion/products/e8758cf0-63b0-4d8b-b042-bc17723c3661.jpg",match:["midea steam iron 2000"],price:89000,icon:"👕",desc:"Steam iron listed with a 2000–2400W power range.",group:"Electrical Appliances",collection:"Steam Irons",source:"Jumia Uganda"},
    {id:"roch-digital-tv",name:"Roch 32-inch HD Digital TV",image:"https://shopbeta.com.gh/cdn/shop/files/ROCHH.jpg?v=1773874543&width=700",match:["roch 32 inch hd digital satellite"],price:265000,icon:"📺",desc:"32-inch HD digital television listing.",group:"TVs & Electronics",collection:"Televisions",source:"Jumia Uganda"},
    {id:"tankoo-jug",name:"Tankoo 1.7L Jug with 4 Cups",image:"https://ug.jumia.is/product/05/7411062/1.jpg",match:["tankoo 1.7l clear melamine water jug"],price:11800,icon:"🍹",desc:"1.7-litre clear serving jug set with four cups.",group:"Kitchen & Dining",collection:"Water Jugs",source:"Jumia Uganda"},
    {id:"stabex-gas-set",name:"Stabex 6kg Gas Full Set",image:"https://kibuga.com/assets/images/backend/product/gallery/68e3b392155b91759753106.jpg",match:["stabex gas full set 6 kg"],price:121600,icon:"🔥",desc:"6kg gas starter set listing; delivery coverage and included fittings require confirmation.",group:"Gas & Cooking",collection:"Gas Sets",source:"Jumia Uganda"}
  ];
  const weekdayNames = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const normalizeAdName = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  function campaignIsNew(item) {
    const liveNames = allProducts.map(p => normalizeAdName(p["Fashion"]));
    const adName = normalizeAdName(item.name);
    return !liveNames.some(name => name && (
      name === adName ||
      item.match.some(term => name.includes(normalizeAdName(term)) || normalizeAdName(term).includes(name))
    ));
  }
  // Assign each eligible advertised product to exactly one weekday.
  // Round-robin allocation keeps the Monday–Sunday selections distinct and balanced.
  const weeklyCampaigns = weekdayNames.map((day, dayIndex) => ({
    day,
    products: campaignProducts.filter((item, itemIndex) =>
      campaignIsNew(item) && itemIndex % weekdayNames.length === dayIndex
    )
  }));
  let campaignDetailsModal;
  function openCampaignDetails(index) {
    const product = campaignProducts[index];
    if (!product) return;
    if (!campaignDetailsModal) {
      campaignDetailsModal = document.createElement("div");
      campaignDetailsModal.className = "fm-campaign-detail-overlay";
      campaignDetailsModal.setAttribute("role", "dialog");
      campaignDetailsModal.setAttribute("aria-modal", "true");
      campaignDetailsModal.setAttribute("aria-label", "Founders Market advertised products");
      document.body.appendChild(campaignDetailsModal);
      campaignDetailsModal.addEventListener("click", event => {
        if (event.target === campaignDetailsModal || event.target.closest(".fm-campaign-close")) {
          campaignDetailsModal.hidden = true;
          return;
        }
        const moreView = event.target.closest(".fm-campaign-more-view");
        if (moreView) {
          openCampaignDetails(Number(moreView.dataset.viewAdIndex));
          return;
        }
        const addButton = event.target.closest(".fm-campaign-add, .fm-campaign-more-add");
        if (addButton) {
          const item = campaignProducts[Number(addButton.dataset.addAdIndex)];
          if (item && typeof window.fmAddCampaignProduct === "function") {
            window.fmAddCampaignProduct(item);
            addButton.textContent = "Added to Bag ✓";
            addButton.disabled = true;
          }
        }
      });
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && campaignDetailsModal && !campaignDetailsModal.hidden) {
          campaignDetailsModal.hidden = true;
        }
      });
    }
    const relatedProducts = campaignProducts
      .map((item,itemIndex)=>({item,itemIndex}))
      .filter(entry => product.collection
        ? entry.item.collection === product.collection
        : entry.item.group === product.group);
    const relatedTitle = product.collection || product.group || "Related products";
    campaignDetailsModal.innerHTML = `
      <div class="fm-campaign-detail-shell">
        <button type="button" class="fm-campaign-close" aria-label="Close details">×</button>
        <article class="fm-campaign-detail">
          <div class="fm-campaign-detail-image">${product.image ? `<img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy">` : `<div class="fm-campaign-detail-icon" role="img" aria-label="${esc(product.name)}">${product.icon}</div>`}</div>
          <div class="fm-campaign-detail-copy">
            <span class="fm-campaign-detail-kicker">THE FOUNDERS MARKET • ADVERTISED FIND</span>
            <h2>${esc(product.name)}</h2>
            <p>${esc(product.desc)}</p>
            <strong>UGX ${Number(product.price).toLocaleString("en-US")}</strong>
            <small>Reference price from ${esc(product.source)}. Availability and final price must be confirmed before fulfilment.</small>
            <button type="button" class="fm-campaign-add" data-add-ad-index="${index}">Add to Founders Market Bag</button>
            <small class="fm-campaign-holiday-note">Browse more products below before placing your order.</small>
          </div>
        </article>
        <section class="fm-campaign-more">
          <div class="fm-campaign-more-heading"><span>MORE FROM THIS COLLECTION</span><strong>${esc(relatedTitle)} • ${relatedProducts.length} choices</strong></div>
          <div class="fm-campaign-more-grid">
                ${relatedProducts.map(({item,itemIndex}) => `
                  <article class="fm-campaign-more-card">
                    <div class="fm-campaign-more-icon">${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">` : item.icon}</div>
                    <strong>${esc(item.name)}</strong>
                    <b>UGX ${Number(item.price).toLocaleString("en-US")}</b>
                    <button type="button" class="fm-campaign-more-view" data-view-ad-index="${itemIndex}">View product</button>
                    <button type="button" class="fm-campaign-more-add" data-add-ad-index="${itemIndex}">Add to Bag</button>
                  </article>`).join("")}
          </div>
        </section>
      </div>`;
    campaignDetailsModal.hidden = false;
  }

  let campaignStripIndex = 0;
  let campaignUsedIds = new Set();
  let weeklyCatalogCampaigns = [];

  function campaignStrip(seed) {
    const weekday = weeklyCatalogCampaigns[campaignStripIndex % weekdayNames.length];
    campaignStripIndex++;
    if (!weekday || !weekday.products.length) return "";
    const palettes = ["fm-ad-tile-gold","fm-ad-tile-blue","fm-ad-tile-green","fm-ad-tile-violet","fm-ad-tile-coral","fm-ad-tile-teal"];
    return `
      <section class="fm-inline-ad" aria-label="${weekday.day} featured advertisements">
        <div class="fm-inline-ad-head">
          <div><span class="fm-inline-kicker">THE FOUNDERS MARKET • CURATED FINDS</span>
          <strong>Featured product offers</strong>
          <small>Laptops • TVs • Refrigerators • Food • Beauty • Electronics</small></div>
          <span class="fm-inline-ad-mark">✦</span>
        </div>
        <div class="fm-inline-ad-track" tabindex="0" aria-label="${weekday.day} individual product advertisements">
          ${weekday.products.slice(0, 6).map((p, itemIndex) => {
            const id = esc(p["Founders Sample Products"]);
            const name = esc(p["Fashion"] || "Product");
            const price = p.fulfillment_type === "supplier_order" ? "Price on request" : "UGX " + Number(p.price_ugx || 0).toLocaleString("en-US");
            return `
              <article class="fm-inline-ad-item ${palettes[itemIndex % palettes.length]}">
                <button type="button" class="fm-inline-ad-view view-details" data-product-id="${id}" aria-label="View details for ${name}">
                  <span class="fm-inline-ad-orbit"><img src="${esc(p.image_url)}" alt="${name}" loading="lazy"></span>
                  <span class="fm-inline-ad-copy"><em>${esc(p._fmAdCategory || "FEATURED PRODUCT")}</em><strong>${name}</strong><small>${esc(p.description || "Explore this product at THE FOUNDERS MARKET.")}</small><b>${price}</b><em>THE FOUNDERS MARKET</em></span>
                </button>
                <button type="button" class="fm-inline-ad-add add-to-cart" data-product-id="${id}">View & Shop</button>
              </article>`;
          }).join("")}
        </div>
        <div class="fm-inline-ad-foot"><span>ONE PRODUCT PER BANNER</span><span>Swipe or drag to explore all six</span></div>
      </section>`;
  }

  // Capture campaign taps at document level so other homepage handlers cannot swallow them.
  // This also supports dynamically rendered campaign cards on mobile browsers.
  document.addEventListener("click", event => {
    const addButton = event.target.closest(".fm-inline-ad-add");
    const viewButton = event.target.closest(".fm-inline-ad-view");
    if (!addButton && !viewButton) return;
    const card = event.target.closest(".fm-inline-ad-item");
    // Daily catalogue ads use the normal product handlers; only legacy campaign cards carry data-ad-index.
    if (!card || !card.hasAttribute("data-ad-index")) return;
    event.preventDefault();
    event.stopPropagation();
    const index = Number(card.dataset.adIndex);
    if (addButton) {
      const item = campaignProducts[index];
      if (!item || typeof window.fmAddCampaignProduct !== "function") {
        console.error("Campaign add-to-cart function is unavailable.");
        return;
      }
      window.fmAddCampaignProduct(item);
      addButton.textContent = "Added ✓";
      addButton.disabled = true;
    } else {
      openCampaignDetails(index);
    }
  }, true);

  // Render once if product data arrived before this script initialized.
  if (Array.isArray(allProducts) && allProducts.length) renderHomepage();

})();
