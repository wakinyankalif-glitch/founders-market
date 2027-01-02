
// ======================================================
// THE FOUNDERS MARKET
// Complete Marketplace Application
// Supabase + Products + Cart + WhatsApp Checkout
// ======================================================

const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";
const SUPABASE_KEY = "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA";

// ------------------------------------------------------
// PAGE ELEMENTS
// ------------------------------------------------------

const grid = document.getElementById("productGrid");
const categoriesEl = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartGrandTotal = document.getElementById("cartGrandTotal");
const closeCart = document.getElementById("closeCart");
const checkoutButton = document.getElementById("checkoutButton");

const refreshButton = document.getElementById("refreshProducts");

const FM_CART_ICON = "<svg class=\"fm-cart-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 8H6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/></svg>";

// Full-screen Founders Market opening splash; dismisses on first products or after 1.2s.
const productLoadingIndicator = document.createElement("div");
productLoadingIndicator.id = "fmProductLoading";
productLoadingIndicator.className = "fm-product-loading";
productLoadingIndicator.setAttribute("aria-hidden", "true");
productLoadingIndicator.hidden = false;
productLoadingIndicator.innerHTML = `
  <div class="fm-splash-content">
    <div class="fm-splash-circle"><img class="fm-loading-logo" src="assets/logo-icon.svg" alt=""></div>
    <strong class="fm-splash-title">THE FOUNDERS MARKET</strong>
    <span class="fm-splash-tagline">Shop Smart. Live Better.</span>
    <span class="fm-splash-spinner" aria-hidden="true"></span>
  </div>
`;
document.body.appendChild(productLoadingIndicator);

const productLoadingStyle = document.createElement("style");
productLoadingStyle.textContent = `
  .fm-product-loading{position:fixed;inset:0;z-index:999999;display:grid;place-items:center;background:#020617;pointer-events:none;opacity:1;transition:opacity .28s ease}
  .fm-product-loading[hidden]{display:none!important}
  .fm-product-loading.is-hiding{opacity:0}
  .fm-splash-content{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;padding:24px;text-align:center}
  .fm-splash-circle{width:120px;height:120px;border:2px solid #D6AD59;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:#020617;box-shadow:0 0 24px rgba(214,173,89,.16)}
  .fm-loading-logo{display:block;width:100%;height:100%;object-fit:contain;padding:7px;border-radius:50%}
  .fm-splash-title{color:#fff;font:800 15px/1.25 Arial,sans-serif;letter-spacing:1.5px}
  .fm-splash-tagline{color:#D6AD59;font:500 12px/1.3 Arial,sans-serif;letter-spacing:.7px}
  .fm-splash-spinner{width:25px;height:25px;margin-top:5px;border:3px solid rgba(214,173,89,.25);border-top-color:#D6AD59;border-radius:50%;animation:fmSplashSpin .75s linear infinite}
  @keyframes fmSplashSpin{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){.fm-splash-spinner{animation:none}.fm-product-loading{transition:none}}
`;
document.head.appendChild(productLoadingStyle);
let fmSplashDismissed=false;
let fmSplashTimer=window.setTimeout(()=>setProductLoading(false),1200);
function setProductLoading(isLoading){
  if(isLoading){if(!fmSplashDismissed)productLoadingIndicator.hidden=false;return;}
  if(fmSplashDismissed)return;
  fmSplashDismissed=true;
  window.clearTimeout(fmSplashTimer);
  productLoadingIndicator.classList.add("is-hiding");
  window.setTimeout(()=>{productLoadingIndicator.hidden=true;productLoadingIndicator.classList.remove("is-hiding");},300);
}


let activeCategory = "All";
let allProducts = [];
let cart = [];

// ------------------------------------------------------
// SAFE TEXT DISPLAY
// ------------------------------------------------------

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatUGX(value) {
  return "UGX " + Number(value || 0).toLocaleString("en-US");
}

// ------------------------------------------------------
// PREMIUM PRODUCT VIEWER STYLES
// ------------------------------------------------------

const marketplaceStyle = document.createElement("style");

marketplaceStyle.textContent = `
  #productDetailsViewer {
    display:none;
    position:fixed;
    inset:0;
    z-index:99990;
    background:rgba(8,13,25,.82);
    backdrop-filter:blur(7px);
    align-items:center;
    justify-content:center;
    padding:18px;
    overflow-y:auto;
  }

  #productDetailsViewer .fm-details-card {
    position:relative;
    width:100%;
    max-width:900px;
    max-height:92vh;
    overflow-y:auto;
    background:#fff;
    color:#111827;
    border-radius:20px;
    box-shadow:0 25px 80px rgba(0,0,0,.3);
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:0;
  }

  #productDetailsContent {
    display:contents;
  }
  
  .fm-details-image-area {
    background:#f7f5ef;
    min-height:420px;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:25px;
    border-radius:20px 0 0 20px;
  }

  .fm-details-image {
    width:100%;
    max-height:180px;
    object-fit:contain;
    cursor:zoom-in;
  }

  .fm-details-no-image {
    color:#6b7280;
    text-align:center;
  }

  .fm-details-info {
    padding:45px 32px 30px;
    display:flex;
    flex-direction:column;
    align-items:flex-start;
  }

  .fm-details-label {
    color:#a47b2c;
    font-size:12px;
    font-weight:800;
    letter-spacing:2px;
    text-transform:uppercase;
    margin-bottom:12px;
  }

  .fm-details-title {
    font-size:27px;
    line-height:1.25;
    margin:0 0 15px;
    color:#111827;
  }

  .fm-details-price {
    color:#a47b2c;
    font-size:23px;
    font-weight:800;
    margin:0 0 20px;
  }

  .fm-details-description {
    color:#5b6472;
    font-size:15px;
    line-height:1.8;
    margin:0 0 22px;
    white-space:pre-line;
  }

  .fm-details-stock {
    background:#f7f5ef;
    border-radius:9px;
    padding:12px 15px;
    width:100%;
    box-sizing:border-box;
    color:#374151;
    font-size:14px;
    margin-bottom:20px;
  }

  .fm-details-action {
    width:100%;
    padding:15px;
    border:0;
    border-radius:10px;
    background:#111827;
    color:white;
    font-weight:800;
    font-size:15px;
    cursor:pointer;
    transition:.2s;
  }

  .fm-details-action:hover {
    background:#a47b2c;
  }

  #closeProductDetails {
    position:absolute;
    top:13px;
    right:13px;
    z-index:5;
    width:40px;
    height:40px;
    border:0;
    border-radius:50%;
    background:#eee;
    color:#111827;
    font-size:25px;
    cursor:pointer;
  }

  #imageViewer {
    display:none;
    position:fixed;
    inset:0;
    z-index:99999;
    background:rgba(0,0,0,.96);
    align-items:center;
    justify-content:center;
    padding:20px;
  }

  #largeProductImage {
    max-width:100%;
    max-width:82vw;
    max-height:72vh;
    object-fit:contain;
  }

  #closeImageViewer {
    position:absolute;
    top:15px;
    right:20px;
    width:45px;
    height:45px;
    border:0;
    border-radius:50%;
    background:white;
    font-size:30px;
    cursor:pointer;
    }
    
  .fm-related-products {
    width:100%;
    margin:10px 0 24px;
  }

  .fm-related-products h3 {
    font-size:16px;
    color:#111827;
    margin:0 0 10px;
  }

  .fm-related-grid {
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:8px;
    width:100%;
  }

  .fm-related-card {
    min-width:0;
    border:1px solid #e5e7eb;
    border-radius:10px;
    padding:8px;
    background:#fff;
  }

  .fm-related-card img {
    display:block;
    width:100%;
    height:72px;
    object-fit:contain;
    background:#f7f5ef;
    border-radius:7px;
  }

  .fm-related-card h4 {
    font-size:12px;
    line-height:1.3;
    margin:7px 0 4px;
    color:#111827;
  }

  .fm-related-card p {
    font-size:12px;
    font-weight:700;
    color:#a47b2c;
    margin:0 0 7px;
  }

  .fm-related-intro { margin:0 0 12px; color:#687386; font-size:13px; line-height:1.5; }
  .fm-related-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  .fm-related-card { display:flex; flex-direction:column; min-width:0; border:1px solid #e5e7eb; border-radius:11px; padding:9px; background:#fff; }
  .fm-related-card img { height:105px; flex:0 0 105px; }
  .fm-related-card h4 { min-height:31px; margin:8px 0 5px; }
  .fm-related-description { flex:1 1 auto; color:#687386 !important; font-size:11px !important; font-weight:400 !important; line-height:1.45; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
  .fm-related-card .fm-related-price { margin:5px 0 8px; color:#98702d; font-weight:800; }
  .fm-related-actions { display:grid; grid-template-columns:1fr; gap:6px; margin-top:auto; }
  .fm-related-view, .fm-related-add { width:100%; min-height:34px; padding:7px 6px; font-size:11px; border:1px solid #a47b2c; border-radius:8px; background:#fff; color:#111827; font-weight:700; cursor:pointer; }
  .fm-related-add { background:#111d31; border-color:#111d31; color:#fff; }
  .fm-related-add.is-added { background:#236344; border-color:#236344; }
  @media(max-width:420px) {
    .fm-related-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
    .fm-related-card { padding:7px; }
    .fm-related-card img { height:88px; flex-basis:88px; }
    .fm-related-description { font-size:10px !important; }
  }
  @media(max-width:650px) {
    #productDetailsViewer {
      padding:10px;
      align-items:flex-start;
          }
    #productDetailsViewer .fm-details-card {
      grid-template-columns:1fr;
      max-height:95vh;
      margin:auto 0;
    }
    
        .fm-details-image-area {
      min-height:160px;
      max-height:190px;
      border-radius:20px 20px 0 0;
      padding:15px;
    }

    .fm-details-title {
      font-size:23px;
    }

    .fm-details-price {
      font-size:21px;
    }
  }
#productDetailsViewer{display:none;position:fixed;inset:0;z-index:99990;background:#fff;padding:0;overflow-y:auto;align-items:stretch;justify-content:flex-start}
#productDetailsViewer .fm-details-card{width:100%;max-width:none;max-height:none;min-height:100%;margin:0;border-radius:0;overflow:visible;box-shadow:none;display:block}
#productDetailsContent{display:block}#closeProductDetails{display:none}.fm-product-page{min-height:100vh;background:#fff;padding:0 13px 88px}
.fm-detail-topbar{position:sticky;top:0;z-index:12;height:56px;margin:0 -13px 12px;display:grid;grid-template-columns:1fr auto 1fr 36px;align-items:center;gap:5px;padding:0 9px;background:#020617;color:#fff}
.fm-detail-topbar button{border:0;background:transparent;color:#fff;font-weight:700}.fm-detail-logo{width:135px;max-width:34vw}.fm-detail-logo img{width:100%;height:40px;object-fit:contain}.fm-detail-bag{justify-self:end;white-space:nowrap}.fm-detail-bag b{background:#F68B1E;border-radius:20px;padding:3px 6px}
.fm-detail-discount{position:absolute;z-index:3;top:12px;left:12px;background:#F68B1E;color:#fff;padding:6px 9px;border-radius:5px;font-size:12px;font-weight:800}.fm-detail-wishlist{position:absolute;z-index:3;top:10px;right:10px;width:38px;height:38px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px #0002;font-size:24px;color:#111}.fm-detail-wishlist.is-active{color:#e11d48}
.fm-product-main-image{width:100%;aspect-ratio:1/1;max-height:520px;display:grid;place-items:center;background:#fff;overflow:hidden}.fm-product-main-image img{width:100%;height:100%;max-height:none;object-fit:contain}
.fm-product-info{padding:14px 16px}.fm-product-brand{color:#F68B1E;font-size:12px;font-weight:800}.fm-product-title{font-size:20px!important;line-height:1.3}.fm-product-price{font-size:24px!important;font-weight:900}.fm-laptop-spec-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.fm-laptop-spec-grid>div{display:flex;flex-direction:column;gap:4px;padding:11px;border:1px solid #e5e7eb;border-radius:9px;background:#fff}.fm-laptop-spec-grid b{font-size:11px;color:#64748b;text-transform:uppercase;letter-spacing:.04em}.fm-laptop-spec-grid span{font-size:13px;color:#17243a;font-weight:700;overflow-wrap:anywhere}.fm-laptop-spec-note{font-size:12px;color:#64748b;margin:10px 0 0;line-height:1.5}.fm-product-stock{display:none!important}
.fm-detail-quantity{display:flex;align-items:center;gap:10px;padding:12px 0;border-block:1px solid #eee;margin:12px 0}.fm-detail-quantity button{width:36px;height:36px;flex:0 0 36px;border:1px solid #ddd;border-radius:8px;background:#f8fafc;font-size:20px}.fm-detail-quantity input{width:76px;height:36px;box-sizing:border-box;border:1px solid #d1d5db;border-radius:8px;text-align:center;font-size:16px;font-weight:700}.fm-detail-quantity strong{margin-left:auto;white-space:nowrap;font-size:15px}
.fm-product-delivery{padding:12px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;font-size:12px}.fm-product-delivery label{display:block;margin:8px 0 4px}.fm-product-delivery select{width:100%;height:38px;border:1px solid #ddd;border-radius:7px;background:#fff}
.fm-product-actions{position:fixed;z-index:15;left:0;right:0;bottom:0;display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:9px 12px calc(9px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #eee;box-shadow:0 -4px 16px #0001}.fm-product-actions button{height:46px!important;margin:0!important;border:0!important;border-radius:8px!important;font-size:14px!important;font-weight:800!important}.fm-product-buy{background:#111!important;color:#fff!important}.fm-product-cart{background:#F68B1E!important;color:#fff!important}
.fm-related-products{padding:14px 0;border-top:8px solid #f3f4f6}.fm-related-grid{display:flex!important;overflow-x:auto;gap:9px;padding:0 14px 12px;scroll-snap-type:x mandatory}.fm-related-card{flex:0 0 142px;scroll-snap-align:start}
@media(min-width:760px){.fm-product-layout{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:24px}.fm-product-gallery{position:sticky;top:65px;align-self:start}.fm-product-info{padding:0}}

`;


document.head.appendChild(marketplaceStyle);

// ------------------------------------------------------
// PRODUCT IMAGE VIEWER
// ------------------------------------------------------

const imageViewer = document.createElement("div");
imageViewer.id = "imageViewer";

imageViewer.innerHTML = `
  <button id="closeImageViewer" aria-label="Close image">
    &times;
  </button>
  <img id="largeProductImage" alt="Product image">
`;

document.body.appendChild(imageViewer);

const largeProductImage = document.getElementById("largeProductImage");

function openProductImage(url, alt) {
  if (!url) return;

  largeProductImage.src = url;
  largeProductImage.alt = alt || "Product image";
  imageViewer.style.display = "flex";
}

function closeProductImage() {
  imageViewer.style.display = "none";
  largeProductImage.src = "";
}

document.getElementById("closeImageViewer")
  .addEventListener("click", closeProductImage);

imageViewer.addEventListener("click", event => {
  if (event.target === imageViewer) {
    closeProductImage();
  }
});

// ------------------------------------------------------
// PRODUCT DETAILS VIEWER
// ------------------------------------------------------

const detailsViewer = document.createElement("div");
detailsViewer.id = "productDetailsViewer";

detailsViewer.innerHTML = `
  <div class="fm-details-card">
    <button id="closeProductDetails" aria-label="Close details">
      &times;
    </button>
    <div id="productDetailsContent"></div>
  </div>
`;

document.body.appendChild(detailsViewer);

const detailsContent = document.getElementById("productDetailsContent");

let fmPreviousGridDisplay = "";
let fmPreviousShelvesHidden = true;
let fmPreviousWindowScroll = 0;
function openProductDetail(productId) {
  const product = allProducts.find(
    p => String(p["Founders Sample Products"] ?? p.id) === String(productId)
  );
  if (!product) {
    detailsContent.innerHTML = "<div class='fm-product-not-found'><h2>Product not found</h2><p>This product may no longer be available.</p><button type='button' id='fmProductBackFallback'>Back to Shop</button></div>";
    detailsViewer.style.display = "block";
    document.getElementById("fmProductBackFallback")?.addEventListener("click", closeProductDetails);
    return;
  }

  const supplierOrder = product.fulfillment_type === "supplier_order";
  const name = product["Fashion"] || "Product";
  const description = product.description || "Contact us for more information about this product.";
  let galleryImages = [];
  if (product.image_url) galleryImages.push(product.image_url);
  if (Array.isArray(product.property_images)) galleryImages.push(...product.property_images);
  else if (typeof product.property_images === "string") {
    try {
      const parsed = JSON.parse(product.property_images);
      if (Array.isArray(parsed)) galleryImages.push(...parsed);
    } catch (_) {}
  }
  galleryImages = [...new Set(galleryImages.filter(Boolean))].slice(0, 8);
  const mainImage = galleryImages[0] || "";
  const price = supplierOrder ? "Price on request" : formatUGX(product.price_ugx);
  const originalPrice = Number(product.original_price_ugx || 0);
  const discountPercent = originalPrice > Number(product.price_ugx || 0) ? Math.round((originalPrice - Number(product.price_ugx || 0)) / originalPrice * 100) : 0;
  const category = categoryOptions.find(c => String(c.id) === String(product.category_id));
  const brand = product.brand || product.Brand || "THE FOUNDERS MARKET";
  // Show different products from the same category for every product page.
  // This applies across the entire marketplace, without filtering by brand.
  const sameCategoryProducts = allProducts.filter(p =>
    String(p["Founders Sample Products"]) !== String(productId) &&
    String(p.Active || "").toLowerCase() === "active" &&
    String(p.category_id) === String(product.category_id) &&
    p.image_url
  );
  // Rotate the category list using this product's ID so each product page
  // gets its own varied recommendations rather than the same first few cards.
  const recommendationSeed = Array.from(String(productId))
    .reduce((total, char) => (total * 31 + char.charCodeAt(0)) >>> 0, 7);
  const recommendationStart = sameCategoryProducts.length
    ? recommendationSeed % sameCategoryProducts.length
    : 0;
  const rotatedProducts = sameCategoryProducts.slice(recommendationStart)
    .concat(sameCategoryProducts.slice(0, recommendationStart));
  const relatedProducts = rotatedProducts.slice(0, 12);
  const relatedHeading = "You May Also Like";
  const isLaptop = /laptop|notebook|macbook|chromebook|elitebook|thinkpad|ideapad|latitude|pavilion|vivobook|aspire|gaming|inspiron|vostro|xps|probook|thinkbook|yoga/i.test(name) &&
    !/desktop|monitor|printer|scanner|motherboard|mouse|backpack|tower|all-in-one/i.test(name);
  const laptopText = name + " " + String(description || "");
  const laptopSpec = pattern => (laptopText.match(pattern) || [])[1] || "Confirm with seller";
  const laptopSpecsMarkup = isLaptop ? `
    <section class="fm-product-section fm-laptop-specs">
      <h3>Laptop Specifications</h3>
      <div class="fm-laptop-spec-grid">
        <div><b>Processor</b><span>${escapeHTML(laptopSpec(/(Intel Core [i3579][ -]?\d*|Core Ultra [3579]|Core [3579]|Ryzen [3579]|Apple M[1-5]|Celeron|Pentium)/i))}</span></div>
        <div><b>RAM</b><span>${escapeHTML(laptopSpec(/(4|8|16|32|64)\s*GB\s*(?:RAM)?/i))}</span></div>
        <div><b>Storage</b><span>${escapeHTML(laptopSpec(/(128|256|512|1024|2048)\s*GB\s*(?:SSD|NVMe|storage)?/i))}</span></div>
        <div><b>Screen size</b><span>${escapeHTML(laptopSpec(/(11|12|13|14|15(?:\.6)?|16|17(?:\.3)?)\s*(?:-|\s)?inch/i))}</span></div>
        <div><b>Battery</b><span>Confirm with seller</span></div>
        <div><b>Warranty</b><span>Confirm with seller</span></div>
      </div>
      <p class="fm-laptop-spec-note">Exact configuration, battery condition and warranty should be confirmed before ordering.</p>
    </section>` : "";

  detailsContent.innerHTML = `
    <div class="fm-product-page">
      <header class="fm-detail-topbar"><button type="button" id="fmProductBack">← Back</button><a href="./" class="fm-detail-logo"><img src="assets/logo.svg" alt="THE FOUNDERS MARKET"></a><button type="button" id="fmDetailBag">🛍 Shopping Bag <b id="fmDetailBagCount">0</b></button><button type="button" id="fmDetailShare" aria-label="Share product">↗</button></header>
      <div class="fm-product-breadcrumb">Home <span>›</span> ${escapeHTML(category?.name || "Shop")} <span>›</span> ${escapeHTML(name)}</div>
      <div class="fm-product-layout">
        <div class="fm-product-gallery">
          <div class="fm-product-main-image" id="fmProductMainImage">
            ${discountPercent && !supplierOrder ? `<span class="fm-detail-discount">-${discountPercent}%</span>` : ""}
            <button type="button" id="fmDetailWishlist" class="fm-detail-wishlist" aria-label="Add to wishlist">♡</button>
            ${mainImage ? `<img id="fmProductHeroImage" src="${escapeHTML(mainImage)}" alt="${escapeHTML(name)}">` : '<div class="fm-details-no-image">Product image unavailable</div>'}
          </div>
          ${galleryImages.length > 1 ? `<div class="fm-product-thumbs">${galleryImages.map((url,i) => `
            <button class="fm-product-thumb ${i===0?'active':''}" type="button" data-gallery-image="${escapeHTML(url)}" aria-label="View product image ${i+1}">
              <img src="${escapeHTML(url)}" alt="">
            </button>`).join("")}</div>` : ""}
        </div>
        <div class="fm-product-info">
          <p class="fm-product-brand">${escapeHTML(brand)}</p>
          <h1 class="fm-product-title">${escapeHTML(name)}</h1>
          <div class="fm-product-meta">${category ? "Category: " + escapeHTML(category.name) + " · " : ""}Sold through THE FOUNDERS MARKET</div>
          <div class="fm-product-pricebox">
            <div class="fm-product-price">${price}</div>
            ${discountPercent && !supplierOrder ? `<div class="fm-product-old-price"><del>${formatUGX(originalPrice)}</del> <span>-${discountPercent}% OFF</span></div>` : ""}
            <div class="fm-product-price-note">VAT included where applicable</div>
          </div>
          <div class="fm-product-actions">
            <button type="button" class="fm-product-buy add-to-cart-btn" id="fmProductBuy">${supplierOrder ? "Request a Quote" : `${FM_CART_ICON}<span>Add to Cart</span>`}</button>
            <button type="button" class="fm-product-cart" id="fmProductAdd">${supplierOrder ? "Contact Seller" : "Buy Now"}</button>
          </div>
          <div class="fm-product-delivery">
            <h3>Delivery & order information</h3>
            <p>🚚 <b>Delivery in Kampala 1–2 days</b><br>Delivery fee calculated at checkout.</p>
            <p>💵 <b>Pay on Delivery</b></p><p>↩️ <b>Easy returns</b></p>
            <label for="fmDeliveryLocation">Delivery location</label><select id="fmDeliveryLocation"><option>Kampala</option><option>Wakiso</option><option>Entebbe</option><option>Jinja</option><option>Other location</option></select>
          </div>
          <div class="fm-product-seller"><strong>Sold by The Founders Market</strong><span>✓ Verified seller</span></div>
        </div>
      </div>
      <section class="fm-product-section">
        <h3>Product Description</h3>
        <div class="fm-product-description">${escapeHTML(description)}</div>
      </section>
      ${laptopSpecsMarkup}
      <section class="fm-product-section">
        <h3>${escapeHTML(relatedHeading)}</h3>
        <div class="fm-product-related">
          ${relatedProducts.map(item => {
            const itemId = escapeHTML((item["Founders Sample Products"] ?? item.id));
            const itemName = escapeHTML(item["Fashion"] || "Product");
            const itemSupplier = item.fulfillment_type === "supplier_order";
            return `
              <article class="fm-related-card" data-product-id="${itemId}" role="button" tabindex="0" aria-label="Open ${itemName}">
                <img src="${escapeHTML(item.image_url || "")}" alt="${itemName}" loading="lazy" decoding="async">
                <h4>${itemName}</h4>
                <p class="fm-related-price">${itemSupplier ? "Price on request" : formatUGX(item.price_ugx)}</p>
                <div class="fm-related-actions">
                  <button type="button" class="fm-related-view" data-product-id="${itemId}">View Product</button>
                  <button type="button" class="fm-related-add add-to-cart-btn" data-product-id="${itemId}" data-supplier="${itemSupplier}">${itemSupplier ? "Request Quote" : `${FM_CART_ICON}<span>Add to Cart</span>`}</button>
                </div>
              </article>`;
          }).join("")}
        </div>
      </section>
    </div>
  `;

  fmPreviousWindowScroll = window.scrollY;
  if (grid) { fmPreviousGridDisplay = grid.style.display || ""; grid.style.display = "none"; }
  const shelves = document.getElementById("productShelves");
  if (shelves) { fmPreviousShelvesHidden = shelves.hidden; shelves.hidden = true; shelves.style.display = "none"; }
  detailsViewer.style.display = "block"; detailsViewer.hidden = false;
  detailsViewer.scrollTop = 0;
  detailsContent.scrollTop = 0;
  detailsViewer.setAttribute("aria-hidden","false");
  document.body.classList.add("fm-product-page-open");
  document.title = name + " | THE FOUNDERS MARKET";
  requestAnimationFrame(() => { detailsViewer.scrollTop = 0; });
  if(new URLSearchParams(location.search).get("product")!==String(productId)){if(!new URLSearchParams(location.search).get("product"))window.fmProductScrollY=window.scrollY;history.pushState({fmProduct:String(productId)},"","?product="+encodeURIComponent(productId));}
  const bc=document.getElementById("fmDetailBagCount");if(bc)bc.textContent=cart.reduce((n,x)=>n+Number(x.quantity||0),0);
  document.getElementById("fmProductBack")?.addEventListener("click",closeProductDetails);document.getElementById("fmDetailBag")?.addEventListener("click",()=>cartPanel?.classList.remove("hidden"));
  document.getElementById("fmDetailShare")?.addEventListener("click",async()=>{try{if(navigator.share)await navigator.share({title:name,text:name,url:location.href});else await navigator.clipboard.writeText(location.href);}catch(e){}});
  document.getElementById("fmDetailWishlist")?.addEventListener("click",e=>{let saved=[];try{saved=JSON.parse(localStorage.getItem("foundersMarketWishlist")||"[]");}catch(x){}if(!Array.isArray(saved))saved=[];const has=saved.map(String).includes(String(productId));saved=has?saved.filter(v=>String(v)!==String(productId)):saved.concat(String(productId));localStorage.setItem("foundersMarketWishlist",JSON.stringify(saved));e.currentTarget.textContent=has?"♡":"♥";e.currentTarget.classList.toggle("is-active",!has);});
    let detailQuantity=1;
  const detailUnitPrice=Number(product.price_ugx||0);
  const qty=document.createElement("div");
  qty.className="fm-detail-quantity";
  qty.innerHTML='<b>Quantity</b><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><input type="number" min="1" step="1" inputmode="numeric" value="1" aria-label="Enter quantity"><button type="button" data-q="1" aria-label="Increase quantity">＋</button><strong>'+formatUGX(detailUnitPrice)+'</strong>';
  detailsContent.querySelector(".fm-product-pricebox")?.after(qty);
  const detailQtyInput=qty.querySelector("input");
  const updateDetailQuantity=()=>{detailQuantity=Math.max(1,Math.floor(Number(detailQtyInput.value)||1));detailQtyInput.value=String(detailQuantity);qty.querySelector("strong").textContent=formatUGX(detailUnitPrice*detailQuantity);};
  detailQtyInput.addEventListener("input",()=>{const n=Number(detailQtyInput.value);if(Number.isFinite(n)&&n>=1){detailQuantity=Math.floor(n);qty.querySelector("strong").textContent=formatUGX(detailUnitPrice*detailQuantity);}});
  detailQtyInput.addEventListener("change",updateDetailQuantity);
  qty.querySelectorAll("[data-q]").forEach(b=>b.addEventListener("click",()=>{detailQuantity=Math.max(1,detailQuantity+Number(b.dataset.q));detailQtyInput.value=String(detailQuantity);qty.querySelector("strong").textContent=formatUGX(detailUnitPrice*detailQuantity);}));
  const addProductToBag = () => {
    if (supplierOrder) { requestSupplierQuote(productId); return; }
    addToCart(productId,false,detailQuantity); renderCart(); const detailCount=document.getElementById("fmDetailBagCount");if(detailCount)detailCount.textContent=cart.reduce((n,item)=>n+Number(item.quantity||0),0); const t=document.getElementById("toast");if(t){t.textContent="Added to cart";t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1500);}
  };
  document.getElementById("fmProductBuy")?.addEventListener("click", addProductToBag);
  document.getElementById("fmProductAdd")?.addEventListener("click",()=>{if(supplierOrder){requestSupplierQuote(productId);return;}addToCart(productId,false,detailQuantity);renderCart();closeProductDetails();cartPanel?.classList.remove("hidden");setTimeout(()=>document.getElementById("checkoutButton")?.scrollIntoView({behavior:"smooth",block:"center"}),100);});

  const heroImage = document.getElementById("fmProductHeroImage");
  if (heroImage) {
    document.getElementById("fmProductMainImage")?.addEventListener("click", () => openProductImage(heroImage.src, name));
    if (galleryImages.length > 1) {
      let touchStartX = 0;
      heroImage.addEventListener("touchstart", event => { touchStartX = event.touches[0].clientX; }, {passive:true});
      heroImage.addEventListener("touchend", event => {
        const delta = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) < 35) return;
        let index = galleryImages.indexOf(heroImage.getAttribute("src"));
        index = (index + (delta < 0 ? 1 : -1) + galleryImages.length) % galleryImages.length;
        heroImage.src = galleryImages[index];
        detailsContent.querySelectorAll(".fm-product-thumb").forEach((thumb, i) => thumb.classList.toggle("active", i === index));
      }, {passive:true});
    }
  }
}
detailsContent.addEventListener("click", event => {
  const relatedCard = event.target.closest(".fm-related-card");
  if (relatedCard && !event.target.closest("button")) {
    openProductDetails(relatedCard.dataset.productId);
    return;
  }
  const thumb = event.target.closest(".fm-product-thumb");
  if (thumb) {
    const hero = document.getElementById("fmProductHeroImage");
    if (hero) hero.src = thumb.dataset.galleryImage;
    detailsContent.querySelectorAll(".fm-product-thumb").forEach(node => node.classList.toggle("active", node === thumb));
    return;
  }
  const relatedButton = event.target.closest(".fm-related-view");
  const addButton = event.target.closest(".fm-related-add");

  if (relatedButton) {
    openProductDetails(relatedButton.dataset.productId);
    return;
  }

  if (addButton) {
    const relatedId = addButton.dataset.productId;
    if (addButton.dataset.supplier === "true") {
      requestSupplierQuote(relatedId);
    } else {
      window.fmSetAddedButton?.(addButton, relatedId, "Add to Cart");
    }
  }
});
// Product controls: cart clicks add only; product image/card/View Product opens detail.
document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!target) return;
  const cartControl = target.closest(".quick-add-btn,[data-quick-add],.add-to-cart,.add-to-cart-btn,.fm-card-add,.fm-related-add");
  if (cartControl) {
    if (cartControl.id === "fmProductBuy") return;
    event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
    const id = cartControl.dataset.productId;
    if (cartControl.matches(".quick-add-btn,[data-quick-add]")) {
      const added = window.fmQuickAddProduct?.(id);
      if (added) { cartControl.textContent = "✓"; cartControl.classList.add("is-added"); }
    } else if (cartControl.dataset.supplier === "true") requestSupplierQuote(id);
    else window.fmSetAddedButton?.(cartControl, id, "Add to Cart");
    return;
  }
  if (target.closest("[data-view-all-category],[data-shelf-category],.shelf-explore")) return;
  const viewButton = target.closest(".view-details,.view-product,.fm-inline-ad-view,.fm-related-view,[data-view-product]");
  const productCard = target.closest(".product-card[data-product-id],.fm-related-card[data-product-id],.banner-product-previews [data-product-id]");
  const productId = viewButton?.dataset.productId || productCard?.dataset.productId;
  if (!productId || !allProducts.some(p => String(p["Founders Sample Products"] ?? p.id) === String(productId))) return;
  event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
  openProductDetail(productId);
}, true);
const openProductDetails = openProductDetail;

function closeProductDetails() {
  const q = new URLSearchParams(location.search).get("product");
  if (q) { history.back(); return; }
  detailsViewer.style.display = "none";
  detailsViewer.setAttribute("aria-hidden","true");
  document.body.classList.remove("fm-product-page-open");
  document.title = "THE FOUNDERS MARKET | Shop Africa";
  if (grid) grid.style.display = fmPreviousGridDisplay;
  const shelves = document.getElementById("productShelves");
  if (shelves) { shelves.hidden = fmPreviousShelvesHidden; shelves.style.display = ""; }
  detailsViewer.hidden = true;
  window.scrollTo({top: window.fmProductScrollY ?? fmPreviousWindowScroll, behavior:"instant"});
}
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("product");
  if (id) openProductDetails(id);
  else if (detailsViewer.style.display !== "none") {
    detailsViewer.style.display = "none";
    detailsViewer.setAttribute("aria-hidden","true");
    document.body.classList.remove("fm-product-page-open");
    document.title = "THE FOUNDERS MARKET | Shop Africa";
    if (grid) grid.style.display = fmPreviousGridDisplay;
    const shelves = document.getElementById("productShelves");
    if (shelves) { shelves.hidden = fmPreviousShelvesHidden; shelves.style.display = ""; }
    detailsViewer.hidden = true;
    window.scrollTo({top: window.fmProductScrollY ?? fmPreviousWindowScroll, behavior:"instant"});
  }
});
 
// ------------------------------------------------------
// JUMIA-STYLE QUICK VIEW BOTTOM SHEET
// Uses the existing allProducts catalogue and existing cart functions.
// ------------------------------------------------------
const quickView = document.createElement("div");
quickView.id = "fmQuickView";
quickView.className = "fm-quick-view";
quickView.setAttribute("aria-hidden", "true");
quickView.innerHTML = '<section class="fm-quick-sheet" role="dialog" aria-modal="true" aria-label="Product quick view"><button type="button" class="fm-quick-close" aria-label="Close quick view">×</button><div class="fm-quick-content"></div></section>';
document.body.appendChild(quickView);

function closeProductQuickView() {
  quickView.classList.remove("is-open");
  quickView.setAttribute("aria-hidden", "true");
  document.body.classList.remove("fm-quick-view-open");
}

function openProductQuickView(productId) {
  const product = allProducts.find(item =>
    String((item["Founders Sample Products"] ?? item.id)) === String(productId)
  );
  if (!product) return;

  const supplier = product.fulfillment_type === "supplier_order";
  const name = product["Fashion"] || "Product";
  const image = product.image_url || "";
  const priceValue = Number(product.price_ugx || 0);
  const oldPrice = Number(product.original_price_ugx || product.oldPrice || 0);
  const discount = oldPrice > priceValue
    ? Math.round(((oldPrice - priceValue) / oldPrice) * 100)
    : 0;
  const description = String(product.description || "Contact us for more information about this product.");
  const shortDescription = description.length > 220
    ? description.slice(0, 217).trimEnd() + "…"
    : description;
  let quantity = 1;
  const content = quickView.querySelector(".fm-quick-content");

  content.innerHTML = `
    <div class="fm-quick-image-wrap">
      ${discount && !supplier ? `<span class="fm-quick-discount">-${discount}%</span>` : ""}
      ${image ? `<img class="fm-quick-image" src="${escapeHTML(image)}" alt="${escapeHTML(name)}">` : `<div class="fm-image-placeholder"><span>IMAGE TODO</span><strong>${escapeHTML(name)}</strong></div>`}
    </div>
    <div class="fm-quick-details">
      <h2 class="fm-quick-title">${escapeHTML(name)}</h2>
      <div class="fm-quick-rating" aria-label="Rated 4.5 out of 5">★★★★★ <span>4.5</span></div>
      <div class="fm-quick-prices">
        <strong>${supplier ? "Price on request" : formatUGX(priceValue)}</strong>
        ${oldPrice > priceValue && !supplier ? `<del>${formatUGX(oldPrice)}</del>` : ""}
      </div>
      <p class="fm-quick-description">${escapeHTML(shortDescription)}</p>
      <div class="fm-quick-quantity">
        <span>Quantity</span>
        <div class="fm-quick-quantity-control">
          <button type="button" data-quantity-change="-1" aria-label="Decrease quantity">−</button>
          <input type="number" min="1" step="1" inputmode="numeric" value="1" aria-label="Enter quantity">
          <button type="button" data-quantity-change="1" aria-label="Increase quantity">+</button>
        </div>
        <strong class="fm-quick-line-total">${supplier ? "Price on request" : formatUGX(priceValue)}</strong>
      </div>
      <div class="fm-quick-actions">
        <button type="button" class="fm-quick-add">${supplier ? "Request Quote" : "Add to Cart"}</button>
        <button type="button" class="fm-quick-buy">Buy Now</button>
      </div>
    </div>`;

  const quantityInput = content.querySelector(".fm-quick-quantity input");
  const quickLineTotal = content.querySelector(".fm-quick-line-total");
  const updateQuickQuantity = () => {
    quantity = Math.max(1,Math.floor(Number(quantityInput.value)||1));
    quantityInput.value = String(quantity);
    if (quickLineTotal && !supplier) quickLineTotal.textContent = formatUGX(priceValue*quantity);
  };
  quantityInput.addEventListener("input",()=>{const n=Number(quantityInput.value);if(Number.isFinite(n)&&n>=1){quantity=Math.floor(n);if(quickLineTotal&&!supplier)quickLineTotal.textContent=formatUGX(priceValue*quantity);}});
  quantityInput.addEventListener("change",updateQuickQuantity);
  content.querySelectorAll("[data-quantity-change]").forEach(button => {
    button.addEventListener("click", () => {
      quantity = Math.max(1, quantity + Number(button.dataset.quantityChange));
      quantityInput.value = String(quantity);
      if (quickLineTotal && !supplier) quickLineTotal.textContent = formatUGX(priceValue*quantity);
    });
  });

  const addSelection = openCart => {
    closeProductQuickView();
    if (supplier) {
      requestSupplierQuote(productId);
      return;
    }
    const existingItem = cart.find(item =>
      String((item["Founders Sample Products"] ?? item.id)) === String(productId)
    );
    addToCart(productId, false, quantity);
    saveCart();
    renderCart();
    if (openCart) document.getElementById("cartPanel")?.classList.remove("hidden");
    else {
      const toast = document.getElementById("toast");
      if (toast) {
        toast.textContent = "Added to cart";
        toast.classList.add("show");
        window.clearTimeout(window.fmQuickViewToastTimer);
        window.fmQuickViewToastTimer = window.setTimeout(() => toast.classList.remove("show"), 1700);
      }
    }
  };

  content.querySelector(".fm-quick-add").addEventListener("click", () => addSelection(false));
  content.querySelector(".fm-quick-buy").addEventListener("click", () => addSelection(true));

  quickView.classList.add("is-open");
  quickView.setAttribute("aria-hidden", "false");
  document.body.classList.add("fm-quick-view-open");
}

quickView.querySelector(".fm-quick-close").addEventListener("click", closeProductQuickView);
quickView.addEventListener("click", event => {
  if (event.target === quickView) closeProductQuickView();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && quickView.classList.contains("is-open")) closeProductQuickView();
});


document.getElementById("closeProductDetails")
  .addEventListener("click", closeProductDetails);

detailsViewer.addEventListener("click", event => {
  if (event.target === detailsViewer) {
    closeProductDetails();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProductImage();
    closeProductDetails();
  }
});

// ------------------------------------------------------
// SHOPPING CART - LOAD SAVED CART
// ------------------------------------------------------

try {
  const savedCart = JSON.parse(localStorage.getItem("fm-cart") || "[]");

  cart = Array.isArray(savedCart)
    ? savedCart.filter(item =>
        item &&
        (item["Founders Sample Products"] ?? item.id) != null &&
        Number(item.quantity) > 0
      )
    : [];
} catch (error) {
  cart = [];
}

// ------------------------------------------------------
// PRODUCT CATEGORIES
// ------------------------------------------------------

const categoryOptions = [
  { name: "All", id: "All" },
  { name: "Food", id: "feb7d243-6646-4acf-bb4d-b587f24e1799" },
  { name: "Electronics", id: "2b948692-2365-416c-92a6-8546983e0942" },
  { name: "Fashion", id: "af0fd1b2-4071-43f2-bf71-5765167c3093" },
  { name: "Beauty", id: "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2" },
  { name: "Home & Furniture", id: "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a" },
  { name: "Real Estate", id: "a9860cac-ea1f-43e3-ba07-430e148548a3" },
  { name: "Agriculture", id: "b43c418d-16f1-4171-bad1-d29f236f1d0e" },
  { name: "Automotive", id: "21b2574e-41d9-48f8-aa69-cc0b28e5e194" },
  { name: "Books & Stationery", id: "5ba68b9a-7968-4b26-ae42-a60de7242d79" },
  { name: "Sports", id: "933a0644-7b45-43d2-b24e-ffd8dc6d18cf" },
  { name: "Toys & Games", id: "09aaf06e-8513-4a65-8fa1-91e32ba1c85c" },
  { name: "Baby & Kids", id: "609a1abe-e211-4503-bcab-4a1f0b1038d9" }
];

function renderCategories() {
  if (!categoriesEl) return;

  categoriesEl.innerHTML = categoryOptions.map(category => `
    <button
      class="category-chip ${activeCategory === category.id ? "active" : ""}"
      data-category="${escapeHTML(category.id)}">
      ${escapeHTML(category.name)}
    </button>
  `).join("");

  categoriesEl.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      window.fmClearHomepagePromoFilter?.();
      activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

// ------------------------------------------------------
// DISPLAY PRODUCTS
// ------------------------------------------------------

function renderProducts() {
  if (!grid) return;

  let filtered = [...allProducts];

  if (activeCategory !== "All") {
    filtered = filtered.filter(
      product => String(product.category_id) === String(activeCategory)
    );
  }

  const search = (searchInput?.value || "").toLowerCase().trim();

  if (search) {
    filtered = filtered.filter(product =>
      String(product["Fashion"] || "").toLowerCase().includes(search) ||
      String(product.description || "").toLowerCase().includes(search)
    );
  }

  if (sortSelect?.value === "low") {
    filtered.sort((a, b) =>
      Number(a.price_ugx || 0) - Number(b.price_ugx || 0)
    );
  }

  if (sortSelect?.value === "high") {
    filtered.sort((a, b) =>
      Number(b.price_ugx || 0) - Number(a.price_ugx || 0)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No matching products found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const supplierOrder = product.fulfillment_type === "supplier_order";
    const id = escapeHTML(product["Founders Sample Products"]);
    const name = escapeHTML(product["Fashion"] || "Product");
    const image = escapeHTML(product.image_url || "");
    const originalPrice = Number(product.original_price_ugx || 0);
    const discountPercent = originalPrice > Number(product.price_ugx || 0) ? Math.round((originalPrice - Number(product.price_ugx || 0)) / originalPrice * 100) : 0;
    

    return `
      <div class="product-card" data-product-id="${id}" role="link" tabindex="0" aria-label="View ${name}">

        <div class="product-image">
          ${discountPercent && !supplierOrder ? `<span class="fm-discount-badge">-${discountPercent}%</span>` : ""}
          ${image
            ? `<img
                 class="product-preview"
                 src="${image}"
                 alt="${name}"
                 onclick="openProductDetail('${id}')"
                 loading="lazy"
                 style="display:block;width:100%;height:100%;object-fit:contain;;cursor:zoom-in;"
               >`
            : `<div class="fm-image-placeholder"><span>IMAGE TODO</span><strong>${name}</strong></div>`
          }
          <button type="button" class="quick-add-btn" data-quick-add data-product-id="${id}" aria-label="Add ${name} to cart">+</button>
        </div>

        <div class="product-info">

          <h3>${name}</h3>

          <strong>
            ${supplierOrder
              ? "Price on request"
              : formatUGX(product.price_ugx)
            }
          </strong>
          ${discountPercent && !supplierOrder ? `<del class="fm-card-old-price">${formatUGX(originalPrice)}</del>` : ""}

          <button type="button" class="add-to-cart add-to-cart-btn" data-product-id="${id}" data-supplier="${supplierOrder}">
            ${supplierOrder ? "Request Supplier Quote" : `${FM_CART_ICON}<span>Add to Cart</span>`}
          </button>

          <button
            class="view-details"
            data-product-id="${id}"
            onclick="event.stopPropagation();openProductDetail('${id}')"
            style="display:block;width:100%;padding:10px;margin-top:9px;border:1px solid #b38a32;border-radius:8px;background:white;color:#111827;font-weight:bold;cursor:pointer;">
            View Product
          </button>

        </div>
      </div>
    `;
  }).join("");
}

// ------------------------------------------------------
// PRODUCT BUTTON ACTIONS
// ------------------------------------------------------

grid?.addEventListener("click", event => {
  const quickAdd = event.target.closest(".quick-add-btn");
  if (quickAdd) {
    event.preventDefault();
    event.stopPropagation();
    const added = window.fmQuickAddProduct?.(quickAdd.dataset.productId);
    if (added) {
      quickAdd.textContent = "✓";
      quickAdd.classList.add("is-added");
      window.clearTimeout(quickAdd._fmCheckTimer);
      quickAdd._fmCheckTimer = window.setTimeout(() => {
        quickAdd.textContent = "+";
        quickAdd.classList.remove("is-added");
      }, 1000);
    }
    return;
  }
  const detailsButton = event.target.closest(".view-details");
  const cartAction = event.target.closest(".add-to-cart");
  const productCard = event.target.closest(".product-card");

  if (detailsButton) {
    event.preventDefault();
    event.stopPropagation();
    openProductDetails(detailsButton.dataset.productId);
    return;
  }
  if (cartAction) {
    event.preventDefault();
    event.stopPropagation();
    const productId = cartAction.dataset.productId;
    if (cartAction.dataset.supplier === "true") requestSupplierQuote(productId);
    else window.fmSetAddedButton?.(cartAction, productId, "Add to Cart");
    return;
  }
  if (productCard) {
    event.preventDefault();
    openProductDetails(productCard.dataset.productId);
  }
});

grid?.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-card")) {
    event.preventDefault();
    openProductDetails(event.target.dataset.productId);
  }
});

// ------------------------------------------------------
// SUPPLIER QUOTES THROUGH WHATSAPP
// ------------------------------------------------------

function requestSupplierQuote(productId) {
  const product = allProducts.find(
    p => String(p["Founders Sample Products"]) === String(productId)
  );

  if (!product) {
    alert("Product not found.");
    return;
  }

  const message =
    "Hello FOUNDERS MARKET, I need a supplier quote for " +
    product["Fashion"] +
    ". Please share the price, availability and delivery details.";

  window.open(
    "https://wa.me/256774189070?text=" + encodeURIComponent(message),
    "_blank"
  );
}

// ------------------------------------------------------
// SAVE CART
// ------------------------------------------------------

function saveCart() {
  try {
    localStorage.setItem("fm-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save cart:", error);
    alert("Your cart could not be saved on this device.");
  }
}

// ------------------------------------------------------
// ADD PRODUCTS TO CART
// ------------------------------------------------------

window.fmAddCampaignProduct = function(product) {
  if (!product || !product.id || !Number.isFinite(Number(product.price)) || Number(product.price) <= 0) return;
  const productId = "AD-" + String(product.id);
  const existing = cart.find(item => String((item["Founders Sample Products"] ?? item.id)) === productId);
  if (existing) {
    existing.quantity = Number(existing.quantity || 0) + 1;
  } else {
    cart.push({
      "Founders Sample Products": productId,
      "Fashion": product.name,
      image_url: product.image || "",
      description: product.desc || "",
      price_ugx: Number(product.price),
      fulfillment_type: "campaign_ad",
      campaign_source: product.source || "Founders Market campaign",
      quantity: 1
    });
  }
  saveCart();
  renderCart();
  cartPanel?.classList.remove("hidden");
};

function addToCart(productId, openCartPanel = true, quantity = 1) {
  const product = allProducts.find(
    item => String((item["Founders Sample Products"] ?? item.id)) === String(productId)
  );
  
  if (!product) return;

  const existing = cart.find(
    item => String((item["Founders Sample Products"] ?? item.id)) === String(productId)
  );

  if (existing) {
    existing.quantity = Number(existing.quantity || 0) + Math.max(1, Number(quantity) || 1);
  } else {
    cart.push({ ...product, quantity: Math.max(1, Number(quantity) || 1) });
  }

  saveCart();
  renderCart();

  if (openCartPanel) cartPanel?.classList.remove("hidden");
}

// Shared homepage/grid quick-add action. Keep the customer on the product list.
window.fmQuickAddProduct = function(productId) {
  const product = allProducts.find(
    item => String((item["Founders Sample Products"] ?? item.id)) === String(productId)
  );
  if (!product) return false;
  addToCart(productId, false);
  const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const bagCount = document.getElementById("cartCount");
  const bottomCount = document.getElementById("bottomCartCount");
  if (bagCount) bagCount.textContent = String(totalItems);
  if (bottomCount) bottomCount.textContent = String(totalItems);
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = "Added to cart";
    toast.classList.add("show");
    window.clearTimeout(window.fmQuickAddToastTimer);
    window.fmQuickAddToastTimer = window.setTimeout(() => toast.classList.remove("show"), 1500);
  }
  return true;
};

window.fmSetAddedButton = function(button, productId, defaultLabel = "Add to Cart") {
  const added = window.fmQuickAddProduct?.(productId);
  if (!added || !button) return !!added;
  button.innerHTML = `<svg class="fm-check-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Added</span>`;
  button.classList.add("is-added");
  window.clearTimeout(button._fmAddedTimer);
  button._fmAddedTimer = window.setTimeout(() => {
    button.innerHTML = `${FM_CART_ICON}<span>${defaultLabel}</span>`;
    button.classList.remove("is-added");
  }, 1500);
  return true;
};

// ------------------------------------------------------
// DISPLAY SHOPPING CART
// ------------------------------------------------------

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  const totalItems = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  cartCount.textContent = totalItems;

  cartItems.innerHTML = cart.map(item => {
    const id = escapeHTML((item["Founders Sample Products"] ?? item.id));
    const name = escapeHTML(item["Fashion"] || "Product");
    const image = escapeHTML(item.image_url || "");
    const description = escapeHTML(item.description || "Contact us for more product information.");
    const price = Number(item.price_ugx || 0);
    const quantity = Number(item.quantity || 0);

    return `
      <article class="cart-item" style="display:grid;grid-template-columns:88px minmax(0,1fr);gap:12px;padding:14px 0;border-bottom:1px solid #e5e7eb;">
        <div style="width:88px;height:88px;background:#f7f5ef;border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;">
          ${image ? `<img src="${image}" alt="${name}" style="width:100%;height:100%;object-fit:contain;">` : `<span style="font-size:11px;color:#6b7280;">No image</span>`}
        </div>
        <div style="min-width:0;">
          <strong style="display:block;margin-bottom:5px;">${name}</strong>
          <p class="cart-item-description" style="font-size:13px;line-height:1.5;color:#596273;margin:4px 0 8px;">${description}</p>
          <p style="margin:4px 0;"><strong>Unit price: ${formatUGX(price)}</strong></p>
          <div class="fm-cart-qty-row" style="display:flex;align-items:center;gap:7px;margin:8px 0">
            <span>Quantity</span>
            <button class="cart-quantity-button" data-product-id="${id}" data-change="-1" aria-label="Decrease quantity">−</button>
            <input class="cart-quantity-input" type="number" min="1" step="1" inputmode="numeric" value="${quantity}" data-product-id="${id}" aria-label="Enter quantity">
            <button class="cart-quantity-button" data-product-id="${id}" data-change="1" aria-label="Increase quantity">+</button>
          </div>
          <p class="cart-line-total" style="margin:4px 0 9px;font-weight:800;color:#98702d;">Item total: ${formatUGX(price * quantity)}</p>
          <button class="cart-remove-button" data-product-id="${id}">Remove</button>
        </div>
      </article>
    `;
  }).join("");

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price_ugx || 0) * Number(item.quantity || 0),
    0
  );

    cartTotal.textContent = formatUGX(total);

  if (cartGrandTotal) {
    cartGrandTotal.textContent = formatUGX(total + 3000);
  }
}
// ------------------------------------------------------
// CART QUANTITY AND REMOVE ACTIONS
// ------------------------------------------------------

function changeCartQuantity(productId, amount) {
  const item = cart.find(
    product => String((product["Founders Sample Products"] ?? product.id)) === String(productId)
  );

  if (!item) return;

  const newQuantity = Math.max(1, Number(item.quantity||1) + amount);
  item.quantity = newQuantity;

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(
    item => String((item["Founders Sample Products"] ?? item.id)) !== String(productId)
  );

  saveCart();
  renderCart();
}

cartItems?.addEventListener("input", event => {
  const input = event.target.closest(".cart-quantity-input");
  if (!input) return;
  const item = cart.find(product => String((product["Founders Sample Products"] ?? product.id)) === String(input.dataset.productId));
  if (!item) return;
  const value = Number(input.value);
  if (!Number.isFinite(value) || value < 1) return;
  item.quantity = Math.floor(value);
  const card = input.closest(".cart-item");
  const line = card?.querySelector(".cart-line-total");
  if (line) line.textContent = "Item total: " + formatUGX(Number(item.price_ugx||0)*item.quantity);
  const total = cart.reduce((sum,p)=>sum+Number(p.price_ugx||0)*Number(p.quantity||0),0);
  if (cartTotal) cartTotal.textContent = formatUGX(total);
  if (cartGrandTotal) cartGrandTotal.textContent = formatUGX(total+3000);
  const totalItems = cart.reduce((sum,p)=>sum+Number(p.quantity||0),0);
  if (cartCount) cartCount.textContent = String(totalItems);
  const bottomCartCount = document.getElementById("bottomCartCount");
  if (bottomCartCount) bottomCartCount.textContent = String(totalItems);
  saveCart();
});
cartItems?.addEventListener("change", event => {
  const input = event.target.closest(".cart-quantity-input");
  if (!input) return;
  input.value = String(Math.max(1,Math.floor(Number(input.value)||1)));
  const item = cart.find(product => String((product["Founders Sample Products"] ?? product.id)) === String(input.dataset.productId));
  if (item) item.quantity = Number(input.value);
  saveCart();
  renderCart();
});
cartItems?.addEventListener("click", event => {
  const quantityButton = event.target.closest(".cart-quantity-button");
  const removeButton = event.target.closest(".cart-remove-button");

  if (quantityButton) {
    changeCartQuantity(
      quantityButton.dataset.productId,
      Number(quantityButton.dataset.change)
    );
  }

  if (removeButton) {
    removeFromCart(removeButton.dataset.productId);
  }
});

// ------------------------------------------------------
// OPEN AND CLOSE CART
// ------------------------------------------------------

cartButton?.addEventListener("click", () => {
  cartPanel?.classList.remove("hidden");
});

closeCart?.addEventListener("click", () => {
  cartPanel?.classList.add("hidden");
});

// ------------------------------------------------------
// LOAD PRODUCTS FROM SUPABASE
// ------------------------------------------------------

async function loadProducts() {
  if (!grid) { console.error("[THE FOUNDERS MARKET] Product grid element #productGrid is missing."); return; }
  activeCategory = "All";
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "featured";
  setProductLoading(true);

  const endpoint = SUPABASE_URL + "/rest/v1/products";
  const productId = product => String(product?.["Founders Sample Products"] || product?.id || "").trim();
  const mergeUnique = (existing, incoming) => {
    const byId = new Map();
    [...(existing || []), ...(incoming || [])].forEach(product => {
      const id = productId(product);
      if (id) byId.set(id, product);
    });
    return [...byId.values()];
  };
  const publishProducts = source => {
    // Supplier-only columns are never requested by the public product queries.
    // Demo imports are merged locally for this browser only; only Active rows are displayed.
    try {
      const staged = JSON.parse(localStorage.getItem("fm-demo-imported-products") || "[]");
      if (Array.isArray(staged)) {
        allProducts = mergeUnique(allProducts, staged.filter(product => String(product.Active || "draft").toLowerCase() === "active"));
      }
    } catch (storageError) {
      console.warn("[THE FOUNDERS MARKET] Local demo imports could not be loaded.", storageError);
    }
    allProducts = mergeUnique([], allProducts);
    renderCategories();
    renderCart();
    const countsByCategory = Object.fromEntries(categoryOptions.map(category => [
      category.name,
      category.id === "All" ? allProducts.length :
        allProducts.filter(product => String(product.category_id) === String(category.id)).length
    ]));
    console.info("[THE FOUNDERS MARKET] Product inventory", {
      source, totalProducts: allProducts.length,
      categoryCounts: countsByCategory, foodProducts: countsByCategory.Food || 0
    });
    window.dispatchEvent(new CustomEvent("fm:products-loaded", {
      detail: { source, totalProducts: allProducts.length, categoryCounts: countsByCategory }
    }));
    renderProducts();
  };

  try {
    if (!window.supabase?.createClient) {
      throw new Error("Supabase JS client did not load. Check the CDN script and network/CSP settings.");
    }
    const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const pageSize = 500;
    const { data: firstPage, error: firstError, count: totalCount } = await client
      .from("products").select('"Founders Sample Products","Founders store","Founders sample products",category_id,"The Founders sample products","Fashion",price_ugx,stock_quantity,image_url,"Active",created_at,"Electronics",description,fulfillment_type,property_type,listing_type,property_location,land_size,land_size_unit,bedrooms,bathrooms,property_tenure,furnished,parking_spaces,property_price_ugx,property_contact,property_description,property_status,property_rent_period,property_year_built,property_images,original_price_ugx,original_property_price_ugx', { count: "exact" }).eq("Active", "active")
      .order("created_at", { ascending: false })
      .order("Founders Sample Products", { ascending: true })
      .range(0, pageSize - 1);

    if (firstError) {
      console.error("[THE FOUNDERS MARKET] Supabase products request failed", {
        stage: "first page", endpoint, method: "GET",
        status: firstError.status ?? firstError.statusCode ?? null,
        code: firstError.code ?? null, message: firstError.message ?? String(firstError),
        details: firstError.details ?? null, hint: firstError.hint ?? null
      });
      throw firstError;
    }
    if (!Array.isArray(firstPage)) throw new Error("Supabase returned a non-array response for the first products page.");

    console.info("[THE FOUNDERS MARKET] Supabase first-page response", {
      returnedProducts: firstPage.length,
      reportedTotal: totalCount,
      endpoint
    });
    // A successful HTTP response with zero rows is not a usable catalogue.
    // Route this case through the same local-backup fallback as a failed request.
    if (firstPage.length === 0) {
      throw new Error("Supabase returned zero active products. Trying the deployed products-backup.json catalogue.");
    }

    const total = Number.isFinite(totalCount) ? totalCount : firstPage.length;
    // Publish the first real page immediately, before requesting later pages.
    allProducts = mergeUnique([], firstPage);
    publishProducts("Supabase first page");
    setProductLoading(false);

    for (let from = pageSize; from < total; from += pageSize) {
      const to = Math.min(from + pageSize - 1, total - 1);
      const { data, error } = await client
        .from("products").select('"Founders Sample Products","Founders store","Founders sample products",category_id,"The Founders sample products","Fashion",price_ugx,stock_quantity,image_url,"Active",created_at,"Electronics",description,fulfillment_type,property_type,listing_type,property_location,land_size,land_size_unit,bedrooms,bathrooms,property_tenure,furnished,parking_spaces,property_price_ugx,property_contact,property_description,property_status,property_rent_period,property_year_built,property_images,original_price_ugx,original_property_price_ugx').eq("Active", "active")
        .order("created_at", { ascending: false })
        .order("Founders Sample Products", { ascending: true })
        .range(from, to);

      if (error) {
        console.error("[THE FOUNDERS MARKET] Supabase products page failed", {
          stage: "pagination", endpoint, method: "GET", range: from + "-" + to,
          status: error.status ?? error.statusCode ?? null,
          code: error.code ?? null, message: error.message ?? String(error),
          details: error.details ?? null, hint: error.hint ?? null
        });
        throw error;
      }
      if (!Array.isArray(data)) throw new Error("Supabase returned a non-array response for range " + from + "-" + to + ".");
      if (!data.length) {
        console.warn("[THE FOUNDERS MARKET] Supabase returned an empty page before the reported total.", {
          endpoint, range: from + "-" + to, reportedTotal: total, loadedSoFar: allProducts.length
        });
        break;
      }
      allProducts = mergeUnique(allProducts, data);
    }

    publishProducts("Supabase catalogue");
    if (allProducts.length !== total) {
      console.warn("[THE FOUNDERS MARKET] Catalogue is partially loaded.", {
        reportedTotal: total, loadedUniqueProducts: allProducts.length
      });
    } else {
      console.info("[THE FOUNDERS MARKET] Full active catalogue loaded successfully.", {
        totalProducts: allProducts.length, endpoint
      });
    }
    const directId = new URLSearchParams(location.search).get("product");
    if (directId) openProductDetails(directId);
  } catch (error) {
    const detail = {
      endpoint, method: "GET",
      status: error?.status ?? error?.statusCode ?? null,
      code: error?.code ?? null,
      message: String(error?.message || error || "Unknown loading error"),
      details: error?.details ?? null, hint: error?.hint ?? null,
      possibleNetworkOrCorsFailure: error instanceof TypeError
    };
    console.error("[THE FOUNDERS MARKET] Product loading failed; keeping any products already loaded.", detail);

    if (!allProducts.length) {
      try {
        const backupUrl = new URL("./products-backup.json", document.baseURI).href;
        const response = await fetch(backupUrl, { cache: "no-store" });
        if (!response.ok) throw new Error("Local backup request failed: HTTP " + response.status + " " + response.statusText);
        const backup = await response.json();
        if (!Array.isArray(backup)) throw new Error("Local backup JSON is valid but is not a product array.");
        allProducts = mergeUnique([], backup.map(product => ({ ...product, Active: product.Active || "active" })));
        if (!allProducts.length) throw new Error("Local backup contains no valid products with unique IDs.");
        console.warn("[THE FOUNDERS MARKET] Loaded local backup products because Supabase failed.", {
          backupUrl, backupProducts: allProducts.length
        });
        publishProducts("Local backup");
      } catch (backupError) {
        console.error("[THE FOUNDERS MARKET] Local backup also failed.", {
          message: String(backupError?.message || backupError), backupFile: "products-backup.json"
        });
      }
    } else {
      publishProducts("Supabase partial catalogue");
    }

    if (!allProducts.length) {
      grid.innerHTML = '<div class="fm-products-load-error"><p>Products could not be loaded.</p><small>' +
        escapeHTML(detail.message) + '</small><button type="button" id="fmRetryProducts">Try Again</button></div>';
      document.getElementById("fmRetryProducts")?.addEventListener("click", loadProducts);
    }
  } finally {
    setProductLoading(false);
  }
}
// ------------------------------------------------------
// REFRESH PRODUCTS
// ------------------------------------------------------

refreshButton?.addEventListener("click", async function () {
  this.disabled = true;
  this.textContent = "Refreshing...";

  try {
    await loadProducts();
  } finally {
    this.disabled = false;
    this.textContent = "↻ Refresh Products";
  }
});

// ------------------------------------------------------
// SEARCH AND SORT
// ------------------------------------------------------

searchInput?.addEventListener("input", renderProducts);
sortSelect?.addEventListener("change", renderProducts);

// ------------------------------------------------------
// CHECKOUT + SUPABASE ORDER SAVING + LOCAL ADMIN DEMO COPY
// ------------------------------------------------------

function fmNextLocalOrderNumber() {
  let next = Number(localStorage.getItem("fm-order-seq") || "1001");
  if (!Number.isFinite(next) || next < 1001) next = 1001;
  localStorage.setItem("fm-order-seq", String(next + 1));
  return "FM-" + String(next).padStart(4, "0");
}

checkoutButton?.addEventListener("click", async () => {
  try {
    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const locationInput = document.getElementById("customerLocation");
    const name = nameInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const address = locationInput?.value.trim() || "";

    if (!name || !phone || !address) {
      alert("Please enter your name, phone number and delivery location.");
      return;
    }
    if (!cart.length) {
      alert("Your shopping bag is empty.");
      return;
    }
    if (cart.some(item => !Number.isSafeInteger(Number(item.quantity)) || Number(item.quantity) < 1)) {
      alert("Please check the quantities in your shopping bag.");
      return;
    }

    checkoutButton.disabled = true;
    checkoutButton.textContent = "Submitting order…";

    const subtotal = cart.reduce((sum, item) =>
      sum + Number(item.price_ugx || 0) * Number(item.quantity || 0), 0);
    const deliveryFee = 3000;
    const customerItems = cart.map(item => ({
      product_id: String(item["Founders Sample Products"] ?? item.id).startsWith("AD-")
        ? null : (item["Founders Sample Products"] ?? item.id),
      name: item["Fashion"] || "Product",
      quantity: Number(item.quantity),
      unit_price_ugx: Number(item.price_ugx || 0),
      // Kept only in the same-device demo order copy; never included in public product data.
      supplier: item.supplier || "",
      supplierUrl: item.supplierUrl || "",
      costPrice: Number(item.costPrice || 0),
      sourceId: item.sourceId || ""
    }));
    let allocatedOrderNumber = fmNextLocalOrderNumber();
    try {
      if (window.supabase?.createClient) {
        const numberClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        const { data: serverOrderNumber, error: numberError } = await numberClient.rpc("next_founders_order_number");
        if (!numberError && typeof serverOrderNumber === "string" && /^FM-\\d+$/.test(serverOrderNumber)) {
          allocatedOrderNumber = serverOrderNumber;
        } else if (numberError) {
          console.warn("[THE FOUNDERS MARKET] Server order number allocator unavailable; using local demo number.", numberError);
        }
      }
    } catch (numberError) {
      console.warn("[THE FOUNDERS MARKET] Server order number allocator unavailable; using local demo number.", numberError);
    }

    const localOrder = {
      order_number: allocatedOrderNumber,
      created_at: new Date().toISOString(),
      delivery_name: name,
      delivery_phone: phone,
      delivery_address: address,
      items: customerItems,
      subtotal_ugx: subtotal,
      delivery_fee_ugx: deliveryFee,
      total_ugx: subtotal + deliveryFee,
      payment_provider: "Cash on Delivery",
      status: "New",
      storage: "local"
    };

    let savedOrder = null;
    try {
      const authClient = window.supabase?.createClient
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
      let customerSession = null;
      if (authClient) {
        const { data: sessionData } = await authClient.auth.getSession();
        customerSession = sessionData?.session || null;
      }

      const databaseOrder = {
        order_number: localOrder.order_number,
        currency: "UGX",
        subtotal_ugx: subtotal,
        delivery_fee_ugx: deliveryFee,
        total_ugx: subtotal + deliveryFee,
        delivery_name: name,
        delivery_phone: phone,
        delivery_address: address,
        customer_id: customerSession ? customerSession.user.id : null,
        payment_provider: "Cash on Delivery",
        items: customerItems.map(item => ({
          product_id: item.product_id,
          name: item.name,
          quantity: item.quantity,
          unit_price_ugx: item.unit_price_ugx
        }))
      };
      const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          ...(customerSession ? { Authorization: `Bearer ${customerSession.access_token}` } : {}),
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(databaseOrder)
      });
      if (!response.ok) throw new Error(await response.text());
      savedOrder = { ...localOrder, storage: "database+local" };
    } catch (databaseError) {
      console.warn("[THE FOUNDERS MARKET] Database order insert unavailable; saving this demo order in this browser.", databaseError);
      savedOrder = localOrder;
    }

    const orders = JSON.parse(localStorage.getItem("fm-admin-orders") || "[]");
    orders.unshift(savedOrder);
    localStorage.setItem("fm-admin-orders", JSON.stringify(orders));

    const confirmation = document.getElementById("orderConfirmation");
    if (confirmation) {
      confirmation.classList.remove("hidden");
      const heading = confirmation.querySelector("h3");
      if (heading) heading.textContent = "Order " + savedOrder.order_number + " placed successfully!";
      const detail = document.createElement("p");
      detail.textContent = "Order number: " + savedOrder.order_number;
      confirmation.querySelector("p")?.after(detail);
      confirmation.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    checkoutButton.textContent = "Order Placed Successfully!";
    const itemSummary = customerItems.map(item =>
      `${item.name} x ${item.quantity} - ${formatUGX(item.unit_price_ugx * item.quantity)}`
    ).join("\n");
    const message =
      `NEW FOUNDERS MARKET ORDER ${savedOrder.order_number}\n\nCustomer: ${name}\nPhone: ${phone}\nDelivery location: ${address}\n\n${itemSummary}\n\nSubtotal: ${formatUGX(subtotal)}\nDelivery fee: ${formatUGX(deliveryFee)}\nTOTAL: ${formatUGX(subtotal + deliveryFee)}`;
    window.open("https://wa.me/256774189070?text=" + encodeURIComponent(message), "_blank");

    cart = [];
    saveCart();
    renderCart();
    if (nameInput) nameInput.value = "";
    if (phoneInput) phoneInput.value = "";
    if (locationInput) locationInput.value = "";
  } catch (error) {
    console.error("Checkout error:", error);
    alert("Checkout could not be completed: " + error.message);
  } finally {
    if (checkoutButton && checkoutButton.textContent !== "Order Placed Successfully!") {
      checkoutButton.disabled = false;
      checkoutButton.textContent = "Place Order";
    }
  }
});

// INITIALIZE MARKETPLACE
// ------------------------------------------------------

renderCart();
loadProducts();

// ======================================================
// END OF THE FOUNDERS MARKET APPLICATION
// ======================================================




// FULL-SCREEN PRODUCT DETAILS VIEW
marketplaceStyle.textContent += `
  #productDetailsViewer {
    position:fixed;
    inset:0;
    width:100vw;
    height:100vh;
    height:100dvh;
    padding:0;
    margin:0;
    align-items:stretch;
    justify-content:stretch;
    overflow:hidden;
    background:#fff;
    backdrop-filter:none;
  }

  #productDetailsViewer .fm-details-card {
    width:100%;
    max-width:none;
    height:100%;
    max-height:none;
    min-height:100%;
    margin:0;
    border-radius:0;
    box-shadow:none;
    overflow-y:auto;
    grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  }

  #productDetailsViewer .fm-details-image-area {
    min-height:100%;
    border-radius:0;
    padding:clamp(20px,5vw,64px);
  }

  #productDetailsViewer .fm-details-image {
    max-height:46vh;
    max-height:46dvh;
  }

  #productDetailsViewer .fm-details-info {
    padding:clamp(55px,7vh,90px) clamp(22px,5vw,72px) 40px;
    overflow-wrap:anywhere;
  }

  #productDetailsViewer #closeProductDetails {
    position:fixed;
    top:16px;
    right:18px;
    width:46px;
    height:46px;
    background:#f1f1f1;
    box-shadow:0 2px 12px rgba(0,0,0,.12);
  }

  @media(max-width:650px) {
    #productDetailsViewer .fm-details-card {
      display:grid;
      grid-template-columns:minmax(0,1fr);
      grid-template-rows:auto 1fr;
      height:100%;
      max-height:none;
      margin:0;
      border-radius:0;
    }

    #productDetailsViewer .fm-details-image-area {
      min-height:38vh;
      min-height:38dvh;
      max-height:42vh;
      max-height:42dvh;
      padding:18px 22px;
      border-radius:0;
    }

    #productDetailsViewer .fm-details-image {
      max-height:27vh;
      max-height:27dvh;
    }

    #productDetailsViewer .fm-details-info {
      padding:24px 22px 36px;
    }

    #productDetailsViewer .fm-details-title {
      font-size:24px;
    }
  }
`;


// PRODUCT DETAILS: FULL-WIDTH, TOP-TO-BOTTOM LAYOUT
marketplaceStyle.textContent += `
  #productDetailsViewer {
    padding:0;
    align-items:stretch;
    justify-content:stretch;
  }
  #productDetailsViewer .fm-details-card {
    display:grid;
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(220px,42vh) auto;
    width:100%;
    max-width:none;
    height:100%;
    max-height:100%;
    min-height:100%;
    margin:0;
    border-radius:0;
    overflow-y:auto;
  }
  #productDetailsViewer .fm-details-image-area {
    min-height:0;
    max-height:none;
    height:100%;
    border-radius:0;
    padding:18px;
  }
  #productDetailsViewer .fm-details-image {
    width:auto;
    max-width:80%;
    max-height:36vh;
    max-height:36dvh;
    object-fit:contain;
  }
  #productDetailsViewer .fm-details-info {
    width:100%;
    box-sizing:border-box;
    padding:24px clamp(20px,6vw,70px) 40px;
  }
  #productDetailsViewer #closeProductDetails {
    position:fixed;
    top:14px;
    right:14px;
  }
  @media(max-width:650px) {
    #productDetailsViewer .fm-details-card {
      grid-template-columns:minmax(0,1fr);
      grid-template-rows:minmax(190px,34vh) auto;
    }
    #productDetailsViewer .fm-details-image-area {
      min-height:0;
      max-height:none;
      height:100%;
      padding:14px;
    }
    #productDetailsViewer .fm-details-image {
      max-width:78%;
      max-height:28vh;
      max-height:28dvh;
    }
    #productDetailsViewer .fm-details-info {
      padding:20px 18px 32px;
    }
  }
`;


// Product page layout overrides (kept inside the stylesheet template).
marketplaceStyle.textContent += `
#productDetailsViewer{
  display:none;position:fixed;inset:0;z-index:99990;background:#f4f5f7;
  overflow-y:auto;padding:0;align-items:stretch;justify-content:flex-start;
  backdrop-filter:none;
}
#productDetailsViewer .fm-details-card{
  position:relative;width:min(1180px,100%);max-width:1180px;min-height:100vh;
  max-height:none;overflow:visible;margin:0 auto;background:#fff;color:#202a3a;
  border-radius:0;box-shadow:none;display:block;
}
#productDetailsContent{display:block}
#closeProductDetails{
  position:sticky;top:10px;float:right;margin:12px 14px -52px 0;z-index:15;
  width:40px;height:40px;border:1px solid #e3e6eb;border-radius:50%;
  background:#fff;color:#17243a;font-size:25px;cursor:pointer;box-shadow:0 2px 8px #00000012;
}
.fm-product-page{padding:18px 22px 44px;clear:both}
.fm-product-breadcrumb{font-size:12px;color:#727b88;margin:4px 0 16px}
.fm-product-breadcrumb span{color:#a17b39}
.fm-product-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:28px;align-items:start}
.fm-product-gallery{min-width:0}
.fm-product-main-image{height:clamp(340px,52vw,560px);background:#fff;border:1px solid #e8ebef;border-radius:8px;display:grid;place-items:center;padding:16px;cursor:zoom-in;overflow:hidden}
.fm-product-main-image img{width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;object-position:center}
.fm-product-thumb img{width:100%;height:100%;object-fit:contain;object-position:center;background:#fff}
.fm-related-card{cursor:pointer}
.fm-related-card img{width:100%;height:170px;display:block;object-fit:contain;object-position:center;background:#fff;padding:8px;box-sizing:border-box}
.fm-related-card:hover{outline:2px solid #b58a37;outline-offset:1px}
.fm-related-card button{position:relative;z-index:1}
.fm-product-thumbs{display:flex;gap:10px;overflow-x:auto;padding:12px 2px}
.fm-product-thumb{width:68px;height:68px;flex:0 0 68px;border:1px solid #dfe3e8;border-radius:6px;background:#fff;padding:4px;cursor:pointer}
.fm-product-thumb.active{border:2px solid #b58a37}
.fm-product-thumb img{width:100%;height:100%;object-fit:contain}
.fm-product-info{padding:4px 2px}
.fm-product-brand{font-size:12px;color:#8a6b32;font-weight:800;text-transform:uppercase;letter-spacing:1.1px;margin:0 0 8px}
.fm-product-title{font-size:25px;line-height:1.35;color:#202a3a;margin:0 0 12px;font-weight:700}
.fm-product-meta{font-size:12px;color:#727b88;border-bottom:1px solid #eceff2;padding:0 0 14px;margin-bottom:16px}
.fm-product-pricebox{background:#faf9f6;border-radius:8px;padding:16px;margin:0 0 16px}
.fm-product-price{font-size:29px;font-weight:800;color:#17243a}
.fm-product-price-note{font-size:12px;color:#78808c;margin-top:5px}
.fm-product-stock{display:none!important}
.cart-quantity-input{width:70px;height:34px;box-sizing:border-box;border:1px solid #d1d5db;border-radius:7px;text-align:center;font-size:15px;font-weight:700}
.cart-quantity-button{width:34px;height:34px;border:1px solid #d1d5db;border-radius:7px;background:#f8fafc;font-size:18px}
.fm-quick-quantity-control{display:flex;align-items:center;gap:8px}
.fm-quick-quantity-control button{width:34px;height:34px;flex:0 0 34px;border:1px solid #d1d5db;border-radius:7px;background:#f8fafc;font-size:18px}
.fm-quick-quantity-control input{width:72px;height:34px;box-sizing:border-box;border:1px solid #d1d5db;border-radius:7px;text-align:center;font-size:15px;font-weight:700}
.fm-quick-line-total{display:block;margin-top:9px;text-align:right;font-size:16px;font-weight:800;color:#98702d}
.fm-cart-qty-row .cart-quantity-button{flex:0 0 34px}
.fm-product-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0}
.fm-product-buy,.fm-product-cart{min-height:48px;border-radius:7px;padding:12px 14px;font-size:14px;font-weight:800;cursor:pointer}
.fm-product-buy{border:1px solid #10223b;background:#10223b;color:#fff}
.fm-product-cart{border:1px solid #c49a4b;background:#fff;color:#17243a}
.fm-product-delivery{border:1px solid #e6e9ee;border-radius:8px;padding:14px;margin:16px 0}
.fm-product-delivery h3{font-size:14px;margin:0 0 10px;color:#263247}
.fm-product-delivery p{font-size:12px;line-height:1.55;color:#687386;margin:7px 0}
.fm-product-seller{border-top:1px solid #eceff2;padding:14px 0;font-size:12px;color:#667080}
.fm-product-section{border-top:8px solid #f3f4f6;margin-top:28px;padding:22px 0 8px}
.fm-product-section h3{font-size:19px;color:#17243a;margin:0 0 14px}
.fm-product-description{font-size:14px;line-height:1.8;color:#4c5666;white-space:pre-line}
.fm-product-related{display:flex;gap:10px;overflow-x:auto;padding:0 0 12px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}.fm-product-related .fm-related-card{flex:0 0 148px;scroll-snap-align:start}
.fm-product-related .fm-related-card{min-width:0}
@media(max-width:720px){
 #productDetailsViewer{padding:0}
 #productDetailsViewer .fm-details-card{width:100%;min-height:100vh;margin:0}
 .fm-product-page{padding:0 13px 88px}
 .fm-product-layout{grid-template-columns:1fr;gap:14px}
 .fm-product-main-image{height:285px;padding:14px}
 .fm-product-info{padding:0}
 .fm-product-title{font-size:20px}
 .fm-product-price{font-size:25px}
 .fm-product-actions{grid-template-columns:1fr 1fr;position:fixed;left:0;right:0;bottom:0;background:#fff;padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:99995}
 .fm-product-buy,.fm-product-cart{font-size:12px;min-height:46px;padding:10px 7px}
 .fm-product-related{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .fm-product-section{margin-top:20px;padding-top:18px}
 #closeProductDetails{margin:8px 9px -48px 0}
}
`;

