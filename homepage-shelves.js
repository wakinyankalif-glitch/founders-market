/* THE FOUNDERS MARKET — HORIZONTAL PRODUCT SHELVES
   Add this file after app.js in index.html.
   Uses the existing Supabase products and existing cart/details actions.
*/
(function () {
  const shelvesEl = document.getElementById("productShelves");
  const gridEl = document.getElementById("productGrid");
  const resultLineEl = document.querySelector(".result-line");
  const searchEl = document.getElementById("searchInput");
  const sortEl = document.getElementById("sortSelect");

  if (!shelvesEl || !gridEl) return;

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

  function card(product) {
    const supplier = product.fulfillment_type === "supplier_order";
    const id = esc(product["Founders Sample Products"]);
    const name = esc(product["Fashion"] || "Product");
    const image = esc(product.image_url || "");
   
    return `
      <article class="product-card">
        <div class="product-image">
          ${image
            ? `<img class="product-preview" src="${image}" alt="${name}" loading="lazy">`
            : `<div class="product-no-image">Image unavailable</div>`}
        </div>
        <div class="product-info">
          <h3>${name}</h3>
          <strong>${supplier ? "Price on request" : "UGX " + Number(product.price_ugx || 0).toLocaleString("en-US")}</strong>
          <button class="view-details" data-product-id="${id}">View Details</button>
          <button
  class="add-to-cart"
  data-product-id="${id}"
  data-supplier="${supplier}"
>
  ${supplier
    ? "Request Supplier Quote"
    : "Add to Cart"
  }
</button>
        </div>
      </article>`;
  }
  
function showShelves() {
  const productPool = allProducts.filter(p =>
    String(p.Active || "").toLowerCase() === "active" && p.image_url
  );

  const featured = productPool.slice(0, 8);

  const visible = shelves.map(shelf => ({
    ...shelf,
    products: allProducts.filter(p =>
      String(p.category_id) === shelf.id &&
      (!shelf.test || shelf.test(String(p["Fashion"] || "")))
    )
  })).filter(shelf => shelf.products.length);

const bannerStyles = {
  "Mobile Phones": "mobile-phones",
  "Food & Groceries": "food-groceries",
  "Fashion": "fashion",
  "More Electronics": "more-electronics",
  "Laptops": "laptops",
  "Televisions": "televisions",
  "Home & Living": "home-living",
  "Agriculture": "agriculture",
  "Beauty": "beauty",
  "Books & Stationery": "books-stationery",
  "Sports": "sports",
  "Baby & Kids": "baby-kids",
  "Toys & Games": "toys-games"
};

function categoryBanner(shelf) {
  const products = shelf.products.filter(p =>
    String(p.Active || "").toLowerCase() === "active" && p.image_url
  );

  if (!products.length) return "";

  const previewProducts = products.slice(0, 4);
const previews = [...previewProducts, ...previewProducts];

  return `
    <div class="promo-section category-promo">
      <section class="promo-banner category-banner ${bannerStyles[shelf.title]}">
        <div class="promo-heading">
          <div>
            <span class="shelf-kicker">THE FOUNDERS MARKET COLLECTION</span>
            <h3>${esc(shelf.title)}</h3>
            <p>${esc(shelf.subtitle)}</p>
          </div>
          <span class="promo-decoration">✦</span>
        </div>

        <div class="banner-product-previews">
          ${previews.map(p => `
            <div class="banner-mini-product">
              <img class="product-preview" src="${esc(p.image_url)}"
                   alt="${esc(p["Fashion"] || "Product")}"
                   loading="lazy">
              <span>${esc(p["Fashion"] || "Product")}</span>
              <strong>${p.fulfillment_type === "supplier_order" ? "Price on request" : "UGX " + Number(p.price_ugx || 0).toLocaleString("en-US")}</strong>
              <button class="add-to-cart banner-mini-add" data-product-id="${esc(p["Founders Sample Products"])}">
                ${p.fulfillment_type === "supplier_order" ? "Request Quote" : "Add to Cart"}
              </button>
            </div>
          `).join("")}
        </div>
      </section>

      <div class="promo-products">
        ${products.slice(0, 8).map(card).join("")}
      </div>
    </div>`;
}
  shelvesEl.innerHTML = `
    ${featured.length ? `
      <div class="promo-section featured-section">
        <section class="promo-banner featured-vertical">
          <div class="promo-heading">
            <div>
              <span class="shelf-kicker">HANDPICKED ACROSS THE MARKET</span>
              <h3>Featured Products</h3>
              <p>Special finds from different collections.</p>
            </div>
            <span class="promo-decoration">✦</span>
          </div>

          <div class="banner-product-previews">
            ${[...featured.slice(0, 6), ...featured.slice(0, 6)].map(p => `
              <div class="banner-mini-product">
                <img class="product-preview" src="${esc(p.image_url)}"
                     alt="${esc(p["Fashion"] || "Product")}"
                     loading="lazy">
                <span>${esc(p["Fashion"] || "Product")}</span>
                <strong>${p.fulfillment_type === "supplier_order" ? "Price on request" : "UGX " + Number(p.price_ugx || 0).toLocaleString("en-US")}</strong>
                <button class="add-to-cart banner-mini-add" data-product-id="${esc(p["Founders Sample Products"])}">
                  ${p.fulfillment_type === "supplier_order" ? "Request Quote" : "Add to Cart"}
                </button>
              </div>
            `).join("")}
          </div>
        </section>

        <div class="promo-products">
          ${featured.map(card).join("")}
        </div>
      </div>
    ` : ""}
    ${visible.map((shelf, i) => bannerStyles[shelf.title]
      ? categoryBanner(shelf)
      : `
        <section class="product-shelf">
          <div class="shelf-heading">
            <div>
              <span class="shelf-kicker">FOUNDERS COLLECTION</span>
              <h3>${esc(shelf.title)}</h3>
              <p>${esc(shelf.subtitle)}</p>
            </div>
            <button class="shelf-explore"
              data-shelf-category="${esc(shelf.id)}">
              Explore all <span>→</span>
            </button>
          </div>
          <div class="shelf-track" id="fm-shelf-${i}">
            ${shelf.products.map(card).join("")}
          </div>
        </section>
      `
    ).join("")}
  `;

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

  // Capture taps on banner product images before other shelf handlers.
  // This remains reliable even when animated preview elements are nested or moved.
  if (!shelvesEl.dataset.imageTapCaptureReady) {
    shelvesEl.addEventListener("click", event => {
      const image = event.target.closest(".banner-product-previews img.product-preview");
      if (!image) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openProductImage(image.currentSrc || image.src, image.alt);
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
}


  function showGrid() {
    const search = (searchEl?.value || "").toLowerCase().trim();
    let list = [...allProducts];

    if (activeCategory !== "All") {
      list = list.filter(p => String(p.category_id) === String(activeCategory));
    }
    if (search) {
      list = list.filter(p =>
        String(p["Fashion"] || "").toLowerCase().includes(search) ||
        String(p.description || "").toLowerCase().includes(search)
      );
    }
    if (sortEl?.value === "low") list.sort((a, b) => Number(a.price_ugx || 0) - Number(b.price_ugx || 0));
    if (sortEl?.value === "high") list.sort((a, b) => Number(b.price_ugx || 0) - Number(a.price_ugx || 0));

    shelvesEl.hidden = true;
    gridEl.hidden = false;
    if (resultLineEl) resultLineEl.hidden = false;
    const count = document.getElementById("resultCount");
    if (count) count.textContent = list.length + " products";
    gridEl.innerHTML = list.length ? list.map(card).join("") : "<p>No matching products found.</p>";
  }

  function renderHomepage() {
    if (activeCategory === "All" && !(searchEl?.value || "").trim()) showShelves();
    else showGrid();
  }

  // Replace the global renderer used by category controls and product loading.
  renderProducts = renderHomepage;
  searchEl?.addEventListener("input", renderHomepage);
  sortEl?.addEventListener("change", renderHomepage);

  shelvesEl.addEventListener("click", event => {
    const explore = event.target.closest(".shelf-explore");
    const details = event.target.closest(".view-details");
    const add = event.target.closest(".add-to-cart");
    const image = event.target.closest(".product-preview");

    if (explore) {
      activeCategory = explore.dataset.shelfCategory;
      renderCategories();
      renderHomepage();
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
        } else if (details) {
      openProductDetails(details.dataset.productId);
    } else if (add) {
      const productId = add.dataset.productId;
      const product = allProducts.find(p =>
        String(p["Founders Sample Products"]) === String(productId)
      );
      if (product?.fulfillment_type === "supplier_order") {
        requestSupplierQuote(productId);
      } else {
        addToCart(productId);
      }
    } else if (image) {
      openProductImage(image.src, image.alt);
    }
  });
  // In case the product request completed before this file loaded.
if (Array.isArray(allProducts) && allProducts.length) renderHomepage();
})();




