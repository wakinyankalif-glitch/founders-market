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
    const stock = Number(product.stock_quantity || 0);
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
          <button class="add-to-cart" data-product-id="${id}" data-supplier="${supplier}" ${!supplier && stock < 1 ? "disabled" : ""}>
            ${supplier ? "Request Supplier Quote" : stock > 0 ? "Add to Cart" : "Out of Stock"}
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
    "Home & Living": "home-living",
    "Agriculture": "agriculture",
    "Beauty": "beauty",
    "Books & Stationery": "books-stationery",
    "Sports": "sports",
    "Baby & Kids": "baby-kids",
    "Toys & Games": "toys-games"
  };

  function categoryBanner(shelf) {
    const products = shelf.products.filter(p => p.image_url);
    if (!products.length) return "";

    return `
      <section class="promo-banner category-banner ${bannerStyles[shelf.title]}">
        <div class="promo-heading">
          <div>
            <span class="shelf-kicker">THE FOUNDERS MARKET COLLECTION</span>
            <h3>${esc(shelf.title)}</h3>
            <p>${esc(shelf.subtitle)}</p>
          </div>
          <span class="promo-decoration">✦</span>
        </div>
        <div class="promo-products">
          ${products.slice(0, 8).map(card).join("")}
        </div>
      </section>`;
  }

  shelvesEl.innerHTML = `
    ${featured.length ? `
      <section class="promo-banner featured-vertical">
        <div class="promo-heading">
          <div>
            <span class="shelf-kicker">HANDPICKED ACROSS THE MARKET</span>
            <h3>Featured Products</h3>
            <p>Special finds from different collections.</p>
          </div>
          <span class="promo-decoration">✦</span>
        </div>
        <div class="promo-products">
          ${featured.map(card).join("")}
        </div>
      </section>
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
      if (add.dataset.supplier === "true") requestSupplierQuote(add.dataset.productId);
      else addToCart(add.dataset.productId);
    } else if (image) {
      openProductImage(image.src, image.alt);
    }
  });
  // In case the product request completed before this file loaded.
if (Array.isArray(allProducts) && allProducts.length) renderHomepage();
})();


/* FOUNDERS MARKET — DISTINCT CATEGORY BANNERS */

.category-banner {
  margin: 28px 0;
  padding: 22px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0,0,0,.10);
}

.category-banner .promo-heading h3 {
  font-size: 25px;
  font-weight: 900;
}

.category-banner .promo-products {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

/* FEATURED PRODUCTS — VERTICAL PRESENTATION */

.featured-vertical {
  margin: 25px 0 35px;
  padding: 24px;
  border-radius: 22px;
  background: linear-gradient(135deg, #101d32, #344b68, #94733e);
  color: #fff;
}

.featured-vertical .promo-heading h3 {
  font-size: 29px;
  font-weight: 900;
  letter-spacing: .5px;
}

.featured-vertical .promo-heading p {
  color: #f4e8d0;
}

.featured-vertical .shelf-kicker {
  color: #f1d18a;
}

.featured-vertical .promo-products {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.featured-vertical .product-card {
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px;
  border-radius: 14px;
  background: #fff;
  color: #202b3d;
}

.featured-vertical .product-image {
  height: 115px;
  border-radius: 10px;
}

.featured-vertical .product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.featured-vertical .product-info h3 {
  font-size: 14px;
}

.featured-vertical .product-info strong {
  color: #98702d;
  font-size: 15px;
}

/* DISTINCT CATEGORY COLOURS */

.mobile-phones {
  background: linear-gradient(120deg, #102b46, #24749a);
  color: #fff;
}

.home-living {
  background: linear-gradient(120deg, #f3e6d1, #d6b98d);
  color: #553c25;
}

.agriculture {
  background: linear-gradient(120deg, #173d2d, #6b9c55);
  color: #fff;
}

.beauty {
  background: linear-gradient(120deg, #542b48, #c17b9c);
  color: #fff;
}

.books-stationery {
  background: linear-gradient(120deg, #26345c, #7189b9);
  color: #fff;
}

.sports {
  background: linear-gradient(120deg, #263d32, #8b9e48);
  color: #fff;
}

.baby-kids {
  background: linear-gradient(120deg, #f7e3e9, #f2c7d4);
  color: #713e58;
}

.toys-games {
  background: linear-gradient(120deg, #463078, #a17acb);
  color: #fff;
}

/* MOBILE DISPLAY */

@media (max-width: 700px) {
  .category-banner,
  .featured-vertical {
    padding: 14px;
    border-radius: 15px;
  }

  .category-banner .promo-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .featured-vertical .product-card {
    grid-template-columns: 95px minmax(0, 1fr);
    gap: 9px;
    padding: 8px;
  }

  .featured-vertical .product-image {
    height: 95px;
  }

  .featured-vertical .product-info h3 {
    font-size: 12px;
  }
}

