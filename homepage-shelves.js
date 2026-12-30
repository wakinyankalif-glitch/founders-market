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
      String(p.status || "").toLowerCase() === "active" && p.image_url
    );

    const featured = productPool.slice(0, 8);

    const visible = shelves.map(shelf => ({
      ...shelf,
      products: allProducts.filter(p =>
        String(p.category_id) === shelf.id &&
        (!shelf.test || shelf.test(String(p["Fashion"] || "")))
      )
    })).filter(shelf => shelf.products.length);

    const promotions = [
      {
        title: "TOP PICKS",
        subtitle: "Discover products worth exploring.",
        style: "top-picks"
      },
      {
        title: "WEEKEND DISCOVERIES",
        subtitle: "Find something special this weekend.",
        style: "weekend"
      },
      {
        title: "FLASH FINDS",
        subtitle: "Explore exciting finds across the market.",
        style: "flash"
      },
      {
        title: "WISHLIST WEDNESDAYS",
        subtitle: "Add your next favourite to your wishlist.",
        style: "wishlist"
      },
      {
        title: "BIGGER SAVINGS",
        subtitle: "Discover great value across our collections.",
        style: "savings"
      }
    ];

    function promoBanner(promo, index) {
      const start = index * 4;
      const products = productPool.slice(start, start + 4);

      if (!products.length) return "";

      return `
        <section class="promo-banner ${promo.style}">
          <div class="promo-heading">
            <div>
              <span class="shelf-kicker">THE FOUNDERS MARKET</span>
              <h3>${promo.title}</h3>
              <p>${promo.subtitle}</p>
            </div>
            <span class="promo-decoration">✦</span>
          </div>
          <div class="promo-products">
            ${products.map(card).join("")}
          </div>
        </section>`;
    }

    shelvesEl.innerHTML = `
      ${featured.length ? `
        <section class="product-shelf featured-shelf">
          <div class="shelf-heading">
            <div>
              <span class="shelf-kicker">HANDPICKED FOR YOU</span>
              <h3>Featured Products</h3>
              <p>Discover something special today.</p>
            </div>
          </div>
          <div class="shelf-track">
            ${featured.map(card).join("")}
          </div>
        </section>
      ` : ""}

      ${visible.map((shelf, i) => `
        <div class="shelf-and-promo">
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
          ${i < promotions.length
            ? promoBanner(promotions[i], i)
            : ""}
        </div>
      `).join("")}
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
/* FEATURED PRODUCTS — PREMIUM DISPLAY */
.featured-shelf {
  background: linear-gradient(135deg, #111827, #26364d);
  padding: 22px;
  border-radius: 18px;
  margin-bottom: 28px;
  color: #ffffff;
}

.featured-shelf .shelf-heading h3 {
  color: #ffffff;
  font-size: 25px;
  font-weight: 800;
}

.featured-shelf .shelf-heading p {
  color: #e5e7eb;
}

.featured-shelf .shelf-kicker {
  color: #e5c47b;
  letter-spacing: 2px;
}

.featured-shelf .product-card {
  min-width: 190px;
  max-width: 190px;
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
}

.featured-shelf .product-image {
  height: 175px;
}

.featured-shelf .product-info {
  padding: 12px;
}

.featured-shelf .product-info h3 {
  color: #111827;
  font-size: 14px;
}

.featured-shelf .product-info strong {
  color: #9a6b18;
}
/* FOUNDERS MARKET — DECORATIVE SHOPPING BANNERS */

.shelf-and-promo {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.promo-banner {
  padding: 20px;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(17,24,39,.09);
}

.promo-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.promo-heading h3 {
  margin: 0;
  font-size: clamp(20px, 3vw, 27px);
  font-weight: 900;
  letter-spacing: .5px;
}

.promo-heading p {
  margin: 6px 0 0;
  font-size: 12px;
  opacity: .85;
}

.promo-decoration {
  font-size: 42px;
  opacity: .65;
}

.promo-products {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.promo-products .product-card {
  width: 100%;
  min-width: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 4px 14px rgba(0,0,0,.10);
}

.promo-products .product-image {
  height: 145px;
  padding: 10px;
  background: #fff;
}

.promo-products .product-info {
  padding: 10px;
}

.promo-products .product-info h3 {
  color: #202b3d;
  font-size: 11px;
}

.promo-products .product-info strong {
  color: #98702d;
  font-size: 13px;
}

.promo-products .view-details,
.promo-products .add-to-cart {
  font-size: 10px;
}

/* Individual banner identities */

.top-picks {
  background: linear-gradient(120deg, #14243d, #34516c);
  color: #fff;
}

.weekend {
  background: linear-gradient(120deg, #f4e6ce, #fff8ed);
  color: #634322;
}

.flash {
  background: linear-gradient(120deg, #542b35, #913e43);
  color: #fff;
}

.wishlist {
  background: linear-gradient(120deg, #eee5f8, #f9f2ff);
  color: #593b78;
}

.savings {
  background: linear-gradient(120deg, #173d35, #39735b);
  color: #fff;
}

/* Mobile layout */

@media (max-width: 700px) {
  .promo-banner {
    padding: 14px;
    border-radius: 14px;
  }

  .promo-heading {
    margin-bottom: 12px;
  }

  .promo-heading h3 {
    font-size: 19px;
  }

  .promo-heading p {
    font-size: 10px;
  }

  .promo-decoration {
    font-size: 30px;
  }

  .promo-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .promo-products .product-image {
    height: 125px;
  }
}

