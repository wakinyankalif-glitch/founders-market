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
    // Food filter is handled directly by showGrid using the verified Food UUID.
    // Keep activeCategory neutral so category chips cannot apply a second filter.
    promoFilter = key === "all" ? "" : key;
    activeCategory = "All";
    if (searchEl) searchEl.value = "";
    renderCategories();
    renderHomepage();
    document.getElementById("productGrid")?.scrollIntoView({behavior:"smooth",block:"start"});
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
    const id = esc(product["Founders Sample Products"]);
    const name = esc(product["Fashion"] || "Product");
    const image = esc(product.image_url || "");
    const price = Number(product.price_ugx || 0);
    const oldPrice = Number(product.original_price_ugx || 0);
    const discount = oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
    const rating = Number(product.rating ?? product.average_rating ?? product.avg_rating ?? 0);
    const reviewCount = Number(product.review_count ?? product.reviews_count ?? product.rating_count ?? 0);
    const hasRating = Number.isFinite(rating) && rating > 0 && Number.isFinite(reviewCount) && reviewCount > 0;
    return `
      <article class="product-card" data-product-id="${id}" role="link" tabindex="0" aria-label="View ${name}">
        <div class="product-image">
          ${image ? `<img class="product-preview" src="${image}" alt="${name}" loading="lazy" onerror="this.hidden=true">` : `<div class="fm-image-placeholder"><span>IMAGE</span></div>`}
          <button type="button" class="quick-add-btn" data-quick-add data-product-id="${id}" aria-label="Add ${name} to cart">+</button>
        </div>
        <div class="product-info">
          <h3>${name}</h3>
          ${hasRating ? `<div class="fm-rating" aria-label="Rated ${rating.toFixed(1)} out of 5"><span>★</span> <small>${rating.toFixed(1)} (${reviewCount.toLocaleString("en-US")})</small></div>` : ""}
          <strong class="fm-card-price">${supplier ? "Price on request" : "UGX " + price.toLocaleString("en-US")}</strong>
          <div class="fm-card-price-meta">${oldPrice > price && !supplier ? `<del>UGX ${oldPrice.toLocaleString("en-US")}</del><span class="fm-card-discount">-${discount}%</span>` : ""}</div>
          <button type="button" class="fm-card-add add-to-cart-btn" data-card-add data-product-id="${id}" data-supplier="${supplier}">${supplier ? "Request Quote" : `${FM_SHELF_CART_ICON}<span>Add to Cart</span>`}</button>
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

function showShelves() {
  campaignStripIndex = 0;
  campaignUsedIds = new Set();
  const productPool = allProducts.filter(p =>
    String(p.Active || "").toLowerCase() === "active" && p.image_url
  );
  setHeroProductImages();

  // Curated homepage adverts: one attractive, active, image-ready catalogue product
  // from each requested category. No old generic/random advert rotation.
  const electronicsId = "2b948692-2365-416c-92a6-8546983e0942";
  const foodId = "feb7d243-6646-4acf-bb4d-b587f24e1799";
  const beautyId = "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2";
  const nameOf = p => String(p["Fashion"] || "");
  const inElectronics = p => String(p.category_id) === electronicsId;

  const pickAd = predicate => productPool.find(p => predicate(p));
  // The hero now displays the official Founders Market logo, not product tiles.
  const curatedAds = [
    { category: "LAPTOPS", product: pickAd(p => inElectronics(p) && /laptop|notebook|macbook|chromebook/i.test(nameOf(p))) },
    { category: "TELEVISIONS", product: pickAd(p => inElectronics(p) && /television|\btv\b|smart tv|led tv|oled|qled/i.test(nameOf(p))) },
    { category: "REFRIGERATORS", product: pickAd(p => inElectronics(p) && /refrigerator|fridge/i.test(nameOf(p))) },
    { category: "FOOD & GROCERIES", product: pickAd(p => String(p.category_id) === foodId) },
    { category: "BEAUTY", product: pickAd(p => String(p.category_id) === beautyId) },
    { category: "MORE ELECTRONICS", product: pickAd(p => inElectronics(p) && /tablet|monitor|headphone|earbud|speaker|printer|camera|router|projector|microwave|blender|washing machine|air conditioner/i.test(nameOf(p))) }
  ].filter(item => item.product);
  const uniqueAds = [];
  const seenAdIds = new Set();
  curatedAds.forEach(item => {
    const productId = String(item.product["Founders Sample Products"]);
    if (!seenAdIds.has(productId)) {
      seenAdIds.add(productId);
      uniqueAds.push({ ...item.product, _fmAdCategory: item.category });
    }
  });
  weeklyCatalogCampaigns = weekdayNames.map(day => ({ day, products: uniqueAds }));
  advertisedProductIds = new Set(weeklyCatalogCampaigns.flatMap(day =>
    day.products.map(p => String(p["Founders Sample Products"]))
  ));

  const activePool = allProducts.filter(p => {
    const price = Number(p.price_ugx || 0);
    return String(p.Active || "").toLowerCase() === "active" && p.image_url &&
      String(p.image_url).trim() && price >= 10000 && price <= 5000000 &&
      !excludedHomepageTerms.test(nameOf(p));
  });
  const sectionProducts = key => sortHomepageProducts(activePool.filter(p => isEligibleHomepageProduct(p,key)));
  // This catalogue record currently points to a mismatched handbag image.
  // Keep it out of homepage shelves until its product image is corrected.
  const homepageImageMismatchIds = new Set(["80c72e90-e94d-4171-8b5d-a6cae09e2964"]);
  const categoryProducts = categoryId => sortHomepageProducts(
    activePool.filter(product =>
      String(product.category_id) === String(categoryId) &&
      !homepageImageMismatchIds.has(String(product["Founders Sample Products"]))
    )
  );
  const electronicsProducts = categoryProducts(electronicsId);
  const fashionProducts = categoryProducts("af0fd1b2-4071-43f2-bf71-5765167c3093");
  const groceryProducts = categoryProducts(foodId);
  // Food is a derived view of the main product catalogue, never a replacement array.
  // Keep the category UUID exact so the Food shortcut and Food Essentials row agree.
  const foodProducts = sortHomepageProducts(allProducts.filter(p =>
    String(p.Active || "").toLowerCase() === "active" &&
    String(p.category_id) === foodCategoryId &&
    p.image_url && String(p.image_url).trim() &&
    Number(p.price_ugx || 0) > 0
  ));
  console.info("[THE FOUNDERS MARKET] Food category products:", foodProducts.length);
  const pickFoodProduct = (pattern, preferred = /./) => {
    const matches = foodProducts.filter(p => pattern.test(nameOf(p)));
    return matches.find(p => preferred.test(nameOf(p))) || matches[0] || null;
  };
  const foodEssentialsProducts = [
    pickFoodProduct(/^Rice\s*\(/i, /^Rice\s*\(1\s*kg\)/i) ||
      pickFoodProduct(/\b(rice)\b/i, /^(White|Brown|Basmati) Rice/i),
    pickFoodProduct(/cooking oil/i, /Cooking Oil \(2 litres\)|Sunflower Cooking Oil/i),
    pickFoodProduct(/\bsugar\b/i, /^Sugar \(1 kg\)/i),
    pickFoodProduct(/maize flour/i, /Maize Flour \(2 kg\)/i),
    pickFoodProduct(/\bbeans\b/i, /Dried Beans \(2 kg\)|Beans \(1 kg\)/i),
    pickFoodProduct(/\beggs\b/i, /Eggs \(tray of 30\)/i),
    pickFoodProduct(/\bmilk\b/i, /Milk \(1 litre\)|Fresh Milk \(1 litre\)|Fresh Cow Milk \(1 litre\)/i),
    pickFoodProduct(/\bbread\b/i, /Bread \(loaf\)|Bread \(large loaf\)|Brown Bread/i)
  ].filter(Boolean);
  const foodEssentialsIds = new Set(foodEssentialsProducts.map(p => String(p["Founders Sample Products"])));
  const groceryRowProducts = groceryProducts.filter(p =>
    !foodEssentialsIds.has(String(p["Founders Sample Products"]))
  );
  const isPhoneProduct = product =>
    /phone|iphone|galaxy|redmi|infinix|tecno|itel|nokia|oppo|vivo|honor|huawei|motorola|oneplus|xiaomi|realme|pixel/i.test(nameOf(product));
  const laptopNamePattern = /laptop|macbook|chromebook|elitebook|thinkpad|ideapad|thinkbook|yoga|latitude|vostro|xps|pavilion|probook|rog strix|katana|hp 250/i;
  const isLaptopProduct = product => laptopNamePattern.test(nameOf(product)) &&
    !/desktop|monitor|printer|scanner|server|backpack|tablet|tower/i.test(nameOf(product));
  const phoneProducts = sortPhoneHomepageProducts(electronicsProducts.filter(isPhoneProduct));
  // Reserve laptop models for the dedicated Laptops & Computers row.
  const televisionProducts = sortHomepageProducts(electronicsProducts.filter(product => !isPhoneProduct(product) && !isLaptopProduct(product)));
  const homeCategoryProducts = categoryProducts("d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a");
  const beautyProducts = categoryProducts(beautyId);
  const laptopProducts = sortHomepageProducts(electronicsProducts.filter(isLaptopProduct));
  const viewAllCard = (categoryId, filterKey = "") => `
    <article class="product-card fm-view-all-card" data-view-all-category="${categoryId}" ${filterKey ? `data-view-all-filter="${filterKey}"` : ""} role="button" tabindex="0" aria-label="View all products">
      <div class="product-image fm-view-all-image" style="display:flex;align-items:center;justify-content:center;background:#fff7ed">
        <span aria-hidden="true" style="display:flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:#F68B1E;color:#fff;font-size:36px;font-weight:700">→</span>
      </div>
      <div class="product-info"><h3>View All</h3><strong class="fm-card-price">Explore all products</strong></div>
    </article>`;
  const section = (title, subtitle, categoryId, items, filterKey = "") => items.length ? `
    <section class="product-shelf fm-home-row">
      <div class="fm-home-row-heading"><div class="fm-home-row-copy"><h3 class="fm-home-row-title">${title}</h3>${subtitle ? `<p class="fm-home-row-subtitle">${subtitle}</p>` : ""}</div>
        <button class="shelf-explore fm-home-arrow" type="button" data-shelf-category="${categoryId}" ${filterKey ? `data-shelf-filter="${filterKey}"` : ""} aria-label="See all ${title}">→</button>
      </div><div class="shelf-track">${items.slice(0,20).map(card).join("")}${filterKey ? viewAllCard(categoryId,filterKey) : viewAllCard(categoryId)}</div>
    </section>` : "";
  const firstNamedProduct = pattern => activePool.find(p => pattern.test(nameOf(p)) && p.image_url);
  const adDefinitions = {
    fashion: [
      ["Shoes","shoes","shoe|sneaker|trainer|heel|sandal|boot"],
      ["Bags","bags","bag|handbag|backpack|purse"],
      ["Watches","watches","watch|wristwatch"],
      ["Sunglasses","sunglasses","sunglasses|eyewear"]
    ],
    grocery: [
      ["Cooking Oil","cooking-oil","cooking oil|sunflower oil|vegetable oil|olive oil"],
      ["Baby Food","baby-food","cerelac|baby food|infant cereal|formula"],
      ["Meat","meat","beef|chicken|goat|pork|meat|liver|mince"],
      ["Drinks","drinks","juice|water|soda|drink|beverage|milk"]
    ],
    phones: [
      ["Earbuds","earbuds","earbud|earphone|headphone|airpods"],
      ["Phone Cases","phone-cases","phone case|phone cover|mobile case"],
      ["Chargers","chargers","charger|charging cable|power adapter"],
      ["Smart Watch","smart-watch","smartwatch|smart watch|fitness watch"]
    ],
    tvs: [
      ["Soundbar","soundbar","soundbar|home theatre|speaker"],
      ["TV Stand","tv-stand","tv stand|television stand|media console"],
      ["Fridge","fridge","fridge|refrigerator|freezer"],
      ["Cooker","cooker","cooker|stove|oven|hot plate"]
    ],
    home: [
      ["Sofa","sofa","sofa|couch|settee"],
      ["Bed","bed","bed frame|bed|mattress"],
      ["Dining","dining","dining table|dining set|dining chair"],
      ["Curtains","curtains","curtain|drape"]
    ],
    beauty: [
      ["Skincare","skincare","skincare|skin care|lotion|serum|cream|cleanser"],
      ["Perfume","perfume","perfume|fragrance|body spray"],
      ["Hair","hair","hair|shampoo|conditioner|wig|braid|curler"],
      ["Makeup","makeup","makeup|cosmetic|lipstick|foundation|mascara"]
    ],
    laptops: [
      ["Laptop Bags","laptopBags","laptop bag|laptop backpack"],
      ["Mouse","laptopMouse","mouse|mice"],
      ["Laptop Chargers","laptopChargers","laptop charger|notebook charger|usb-c laptop charger"],
      ["Headphones","laptopHeadphones","headphone|headset|over-ear|on-ear"]
    ]
  };
  const adRows = {
    fashion: adDefinitions.fashion,
    grocery: adDefinitions.grocery,
    phones: adDefinitions.phones,
    tvs: adDefinitions.tvs,
    home: adDefinitions.home,
    beauty: adDefinitions.beauty,
    laptops: adDefinitions.laptops
  };
  const findSquareAdProduct = (key, pattern) => {
    const matcher = new RegExp(pattern, "i");
    const candidates = activePool.filter(p => matcher.test(nameOf(p)));
    const categoryByKey = {
      fashion:"af0fd1b2-4071-43f2-bf71-5765167c3093",
      grocery:foodId,
      phones:electronicsId,
      tvs:electronicsId,
      home:"d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a",
      beauty:beautyId,
      laptops:electronicsId
    };
    return candidates.find(p => String(p.category_id) === categoryByKey[key]) || candidates[0] || null;
  };
  const renderSquareAd = (ad, sectionKey) => {
    const product = findSquareAdProduct(sectionKey, ad[2]);
    if (!product?.image_url) return "";
    const filterKey = ad[1];
    return `<a class="fm-square-ad" href="#productGrid" data-fm-ad-filter="${filterKey}" aria-label="Shop ${esc(ad[0])}">
      <img class="fm-square-ad-image" src="${esc(product.image_url)}" alt="" aria-hidden="true" loading="lazy" decoding="async" onerror="this.closest('.fm-square-ad').hidden=true">
      <span class="fm-square-ad-ad">AD</span>
      <span class="fm-square-ad-copy"><strong>${esc(ad[0])}</strong><small>from UGX ${Number(product.price_ugx || 0).toLocaleString("en-US")}</small><b>Shop</b></span>
    </a>`;
  };
  const renderSquareAdRow = (key) => {
    const tiles = (adRows[key] || []).map(ad => renderSquareAd(ad,key)).join("");
    return tiles ? `<div class="fm-square-ad-row" aria-label="Sponsored ${key} categories">${tiles}</div>` : "";
  };
  // Assign each catalogue product to the first matching homepage section only.
  // Priority follows the visible section order; no product can repeat in a later row.
  const usedHomepageProductIds = new Set();
  const uniqueSectionItems = items => items.filter(product => {
    const id = String(product["Founders Sample Products"] || "");
    if (!id || usedHomepageProductIds.has(id)) return false;
    usedHomepageProductIds.add(id);
    return true;
  });
  const rowData = [
    {title:"Fit Looks",subtitle:"New Year Essentials • Fresh styles",categoryId:"af0fd1b2-4071-43f2-bf71-5765167c3093",items:uniqueSectionItems(fashionProducts)},
    {title:"Grocery",subtitle:"New Year Essentials • Everyday favourites",categoryId:foodId,items:uniqueSectionItems(groceryRowProducts)},
    {title:"Food Essentials",subtitle:"Rice, oil, sugar & daily food • Fresh prices",categoryId:foodId,items:uniqueSectionItems(foodEssentialsProducts),filterKey:"food"},
    {title:"Phones",subtitle:"New Year Essentials • Stay connected",categoryId:electronicsId,items:uniqueSectionItems(phoneProducts)},
    {title:"TVs & Electronics",subtitle:"New Year Essentials • Upgrade your technology",categoryId:electronicsId,items:uniqueSectionItems(televisionProducts)},
    {title:"Home",subtitle:"New Year Essentials • Make home feel better",categoryId:"d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a",items:uniqueSectionItems(homeCategoryProducts)},
    {title:"Beauty",subtitle:"New Year Essentials • Everyday self-care",categoryId:beautyId,items:uniqueSectionItems(beautyProducts)},
    {title:"Laptops & Computers",subtitle:"New Year Essentials • HP, Dell, Lenovo & Apple",categoryId:electronicsId,items:uniqueSectionItems(laptopProducts),filterKey:"laptops"}
  ];
  const shelfMarkup = rowData.map((row,index)=>section(row.title,row.subtitle,row.categoryId,row.items,row.filterKey || "")+renderSquareAdRow(["fashion","grocery","tvs","phones","home","beauty","laptops"][index])).join("");
  shelvesEl.innerHTML = shelfMarkup;

  // Square ads only: duplicated track gives a seamless, constant-speed loop.
  shelvesEl.querySelectorAll(".fm-square-ad-row").forEach((track, rowIndex) => {
    if (track.dataset.autoMoveReady === "true") return;
    track.dataset.autoMoveReady = "true";

    const originals = Array.from(track.querySelectorAll(":scope > .fm-square-ad"));
    if (originals.length < 2) return;
    const cloneSet = originals.map(tile => {
      const clone = tile.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      clone.querySelectorAll("a,button,[tabindex]").forEach(el => el.setAttribute("tabindex", "-1"));
      return clone;
    });
    cloneSet.forEach(clone => track.appendChild(clone));

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // First row travels left; second right; repeat for subsequent rows.
    const direction = rowIndex % 2 === 0 ? 1 : -1;
    let pausedUntil = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let moved = false;
    let suppressClick = false;
    let hovering = false;
    let frameId = 0;
    let loopWidth = 0;

    const measureLoop = () => {
      const firstClone = track.children[originals.length];
      if (!firstClone) return;
      loopWidth = firstClone.offsetLeft - track.children[0].offsetLeft;
      if (direction < 0 && track.scrollLeft < loopWidth) track.scrollLeft = loopWidth;
    };
    measureLoop();
    window.addEventListener("resize", measureLoop, {passive:true});

    const pauseFor = ms => { pausedUntil = performance.now() + ms; };
    track.addEventListener("pointerdown", event => {
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      moved = false;
      pauseFor(2000);
    }, {passive:true});
    track.addEventListener("pointermove", event => {
      if (Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY) > 10) moved = true;
    }, {passive:true});
    const releasePointer = () => {
      pauseFor(2000);
      if (moved) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 450);
      }
    };
    track.addEventListener("pointerup", releasePointer, {passive:true});
    track.addEventListener("pointercancel", releasePointer, {passive:true});
    track.addEventListener("mouseenter", () => { hovering = true; pauseFor(2000); });
    track.addEventListener("mouseleave", () => { hovering = false; pauseFor(2000); });
    track.addEventListener("wheel", () => pauseFor(2000), {passive:true});
    track.addEventListener("click", event => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClick = false;
    }, true);

    const move = () => {
      if (!track.isConnected) return;
      if (loopWidth > 0 && !hovering && performance.now() >= pausedUntil) {
        track.scrollLeft += direction * 0.5;
        if (direction > 0 && track.scrollLeft >= loopWidth) {
          track.scrollLeft -= loopWidth;
        } else if (direction < 0 && track.scrollLeft <= 0) {
          track.scrollLeft += loopWidth;
        }
      }
      frameId = requestAnimationFrame(move);
    };
    frameId = requestAnimationFrame(move);
  });
  if (!shelvesEl.dataset.squareAdClickReady) {
    shelvesEl.addEventListener("click", event => {
      const ad = event.target.closest(".fm-square-ad[data-fm-ad-filter]");
      if (!ad) return;
      event.preventDefault();
      applyPromoFilter(ad.dataset.fmAdFilter);
    });
    shelvesEl.dataset.squareAdClickReady = "true";
  }


  // Auto-move the compact advert tiles continuously; pause while customers touch, drag or scroll.
  campaignSlot?.querySelectorAll(".fm-inline-ad-track").forEach(track => {
    if (track.dataset.autoAdvertReady === "true") return;
    const originals = Array.from(track.children);
    if (originals.length > 1) originals.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    track.dataset.autoAdvertReady = "true";
    let pausedUntil = 0;
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    const pause = () => { pausedUntil = Date.now() + 2600; };
    track.addEventListener("pointerdown", event => {
      pause();
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true; startX = event.clientX; startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", event => {
      if (dragging) track.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stop = () => { dragging = false; track.classList.remove("is-dragging"); pause(); };
    track.addEventListener("pointerup", stop);
    track.addEventListener("pointercancel", stop);
    track.addEventListener("lostpointercapture", stop);
    track.addEventListener("touchstart", pause, {passive:true});
    track.addEventListener("touchend", pause, {passive:true});
    track.addEventListener("wheel", pause, {passive:true});
    const move = () => {
      if (!dragging && Date.now() > pausedUntil && track.scrollWidth > track.clientWidth + 2) {
        track.scrollLeft += 0.42;
        const loopAt = track.scrollWidth / 2;
        if (track.scrollLeft >= loopAt) track.scrollLeft -= loopAt;
      }
      requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
  });

  // Auto-move product cards below each banner; customers can still swipe/drag horizontally.
  shelvesEl.querySelectorAll(".promo-products").forEach(track => {
    if (track.dataset.autoScrollReady === "true") return;
    const originals = Array.from(track.children);
    if (originals.length < 2) return;
    originals.forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    track.dataset.autoScrollReady = "true";
    let pausedUntil = 0;
    const pauseForInteraction = () => { pausedUntil = Date.now() + 2400; };
    track.addEventListener("pointerdown", pauseForInteraction, { passive: true });
    track.addEventListener("touchstart", pauseForInteraction, { passive: true });
    track.addEventListener("wheel", pauseForInteraction, { passive: true });
    track.addEventListener("pointerup", pauseForInteraction, { passive: true });
    track.addEventListener("touchend", pauseForInteraction, { passive: true });
    const moveCards = () => {
      if (Date.now() > pausedUntil && track.scrollWidth > track.clientWidth + 2) {
        track.scrollLeft += 0.5;
        const loopPoint = track.scrollWidth / 2;
        if (track.scrollLeft >= loopPoint) track.scrollLeft -= loopPoint;
      }
      requestAnimationFrame(moveCards);
    };
    requestAnimationFrame(moveCards);
  });

  // Daily ad rows use native touch scrolling and mouse drag; no scripted motion fights the user's gesture.
  shelvesEl.querySelectorAll(".fm-inline-ad-track").forEach(track => {
    if (track.dataset.adMotionReady === "true") return;
    track.dataset.adMotionReady = "true";
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    track.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      startX = event.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", event => {
      if (!dragging) return;
      track.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stopDrag = () => {
      dragging = false;
      track.classList.remove("is-dragging");
    };
    track.addEventListener("pointerup", stopDrag);
    track.addEventListener("pointercancel", stopDrag);
    track.addEventListener("lostpointercapture", stopDrag);
    track.addEventListener("wheel", event => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        track.scrollLeft += event.deltaY;
        event.preventDefault();
      }
    }, { passive: false });
  });

  // Capture taps on banner product images and open the matching product page.
  if (!shelvesEl.dataset.imageTapCaptureReady) {
    shelvesEl.addEventListener("click", event => {
      const image = event.target.closest(".banner-product-previews img.product-preview");
      if (!image) return;
      const productCard = image.closest("[data-product-id]");
      if (!productCard) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openProductDetails(productCard.dataset.productId);
    }, true);
    shelvesEl.dataset.imageTapCaptureReady = "true";
  }

  // Auto-move banner product previews, while allowing customers to swipe/drag them.
  shelvesEl.querySelectorAll(".banner-product-previews").forEach(track => {
    if (track.dataset.autoScrollReady === "true") return;
    track.dataset.autoScrollReady = "true";
    let pausedUntil = 0;
    let frameId;
    const pauseForInteraction = () => { pausedUntil = Date.now() + 2200; };
    track.addEventListener("pointerdown", pauseForInteraction, { passive: true });
    track.addEventListener("touchstart", pauseForInteraction, { passive: true });
    track.addEventListener("wheel", pauseForInteraction, { passive: true });
    track.addEventListener("pointerup", pauseForInteraction, { passive: true });
    track.addEventListener("touchend", pauseForInteraction, { passive: true });
    const move = () => {
      if (Date.now() > pausedUntil && track.scrollWidth > track.clientWidth + 2) {
        track.scrollLeft += 0.45;
        const loopPoint = track.scrollWidth / 2;
        if (track.scrollLeft >= loopPoint) track.scrollLeft -= loopPoint;
      }
      frameId = requestAnimationFrame(move);
    };
    frameId = requestAnimationFrame(move);
  });

  shelvesEl.hidden = false;
  gridEl.hidden = true;
  gridEl.innerHTML = "";
  if (resultLineEl) resultLineEl.hidden = true;
  shelvesRenderedProductCount = allProducts.length;
}


  function showGrid() {
    const search = (searchEl?.value || "").toLowerCase().trim();
    let list = [...allProducts];

    // Apply real user filters only. Featured is a sort mode, never a category.
    if (activeCategory !== "All") {
      list = list.filter(p => String(p.category_id) === String(activeCategory));
    }
    if (promoFilter === "food") {
      list = list.filter(p => String(p.category_id || "").trim().toLowerCase() === foodCategoryId.toLowerCase());
    } else if (promoFilter && ["freshHome","phonesAudio","savings","top","beauty","fashion","laptops","laptopBags","laptopMouse","laptopChargers","laptopHeadphones"].includes(promoFilter)) {
      list = list.filter(p => isEligibleHomepageProduct(p,promoFilter));
    }
    if (search) {
      list = list.filter(p =>
        String(p["Fashion"] || "").toLowerCase().includes(search) ||
        String(p.description || "").toLowerCase().includes(search)
      );
    }

    const salesOf = p => Number(p.sales_count ?? p.total_sales ?? p.order_count ?? p.orders_count ?? p.sold_count ?? p.units_sold ?? p.purchase_count ?? 0) || 0;
    const ratingOf = p => Number(p.rating ?? p.average_rating ?? p.avg_rating ?? 0) || 0;
    if (sortEl?.value === "low") {
      list.sort((a,b) => Number(a.price_ugx || 0) - Number(b.price_ugx || 0));
    } else if (sortEl?.value === "high") {
      list.sort((a,b) => Number(b.price_ugx || 0) - Number(a.price_ugx || 0));
    } else {
      list.sort((a,b) =>
        ratingOf(b) - ratingOf(a) ||
        salesOf(b) - salesOf(a) ||
        (Date.parse(b.created_at || "") || 0) - (Date.parse(a.created_at || "") || 0)
      );
    }

    // Keep homepage shelves visible regardless of category, search or sort.
    shelvesEl.hidden = false;
    if (campaignSlot) campaignSlot.hidden = false;
    gridEl.hidden = false;
    if (resultLineEl) resultLineEl.hidden = false;
    const count = document.getElementById("resultCount");
    if (count) count.textContent = list.length + " products";

    if (list.length) {
      gridEl.innerHTML = list.map(card).join("");
    } else {
      const hasUserFilter = Boolean(search || activeCategory !== "All" || promoFilter);
      gridEl.innerHTML = hasUserFilter
        ? '<div class="fm-no-results"><p>No matching products found.</p><button type="button" data-clear-filters>Clear Filters</button></div>'
        : '<p class="fm-empty-catalogue">Products are temporarily unavailable. Please refresh.</p>';
    }
  }

  function renderHomepage() {
    renderFlashDeals();
    if (shelvesRenderedProductCount !== allProducts.length || !shelvesEl.children.length) showShelves();
    // The homepage shelves and the Featured catalogue grid are independent.
    // With no filters, show every loaded active product in Featured; filters
    // only narrow the grid and never hide the homepage rows above it.
    showGrid();
  }

  // Replace the global renderer used by category controls and product loading.
  renderProducts = renderHomepage;
  searchEl?.addEventListener("input", renderHomepage);
  sortEl?.addEventListener("change", renderHomepage);
  gridEl.addEventListener("click", event => {
    if (!event.target.closest("[data-clear-filters]")) return;
    activeCategory = "All";
    promoFilter = "";
    if (searchEl) searchEl.value = "";
    if (sortEl) sortEl.value = "featured";
    renderCategories();
    renderHomepage();
  });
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
    const homeFilter = event.target.closest("[data-home-filter]");
    if (homeFilter) {
      activeCategory = "All"; promoFilter = homeFilter.dataset.homeFilter || "";
      if (searchEl) searchEl.value = "";
      renderHomepage();
      document.getElementById("shop")?.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }
    const viewAll = event.target.closest("[data-view-all-category]");
    if (viewAll) {
      event.preventDefault();
      event.stopPropagation();
      activeCategory = viewAll.dataset.viewAllCategory;
      promoFilter = viewAll.dataset.viewAllFilter || "";
      if (searchEl) searchEl.value = "";
      renderCategories();
      renderHomepage();
      document.getElementById("shop")?.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }
    const explore = event.target.closest(".shelf-explore");
    const details = event.target.closest(".view-details");
    const productCard = event.target.closest(".product-card[data-product-id]");

    if (explore) {
      if (explore.dataset.shelfFilter) {
        applyPromoFilter(explore.dataset.shelfFilter);
        return;
      }
      activeCategory = explore.dataset.shelfCategory;
      renderCategories();
      renderHomepage();
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    } else if (details) {
      event.preventDefault();
      event.stopPropagation();
      openProductDetails(details.dataset.productId);
    } else if (productCard?.classList.contains("product-card") && !event.target.closest("button, a, input, select, textarea")) {
      // Tapping any product card opens its product detail page.
      event.preventDefault();
      openProductDetails(productCard.dataset.productId);
    }
  });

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
