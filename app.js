

/* =========================================
   THE FOUNDERS MARKET
   Main application
========================================= */

// SUPABASE CONNECTION
const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";

// KEEP YOUR EXISTING PUBLISHABLE KEY HERE
const SUPABASE_KEY = "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEYsb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA
);
console.log("SUPABASE LIBRARY:", window.supabase);
console.log("SUPABASE CLIENT:", supabase);

// APPLICATION DATA
let products = [];
let cart = JSON.parse(localStorage.getItem("fm-cart") || "[]");
let activeCategory = "All";

let categories = ["All"];

const grid = document.getElementById("productGrid");


// CATEGORY IDENTIFICATION
const categoryNames = {
  "2b948692-2365-416c-92a6-8546983e0942": "Electronics",
  "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a": "Home",
  "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2": "Beauty",
  "feb7d243-6646-4acf-bb4d-b587f24e1799": "Food"
};


// PRICE FORMAT
const money = n =>
  "UGX " + Number(n || 0).toLocaleString("en-UG");


// DISPLAY CATEGORIES
function renderCategories() {
  const categoryBox = document.getElementById("categories");

  categoryBox.innerHTML = categories.map(c =>
    `<button class="category-chip ${activeCategory === c ? "active" : ""}"
      data-category="${c}">${c}</button>`
  ).join("");

  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}


// DISPLAY PRODUCTS
function renderProducts() {
  const q = document.getElementById("searchInput").value.toLowerCase();

  let list = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (`${p.name} ${p.seller} ${p.category}`).toLowerCase().includes(q)
  );

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  document.getElementById("resultCount").textContent =
    `${list.length} products`;

  grid.innerHTML = list.length
    ? list.map(p => `
      <article class="product-card">

        <div class="product-image">
          ${p.image
            ? `<img src="${p.image}" alt="${p.name}">`
            : `<span class="product-placeholder">FM</span>`
          }
        </div>

        <div class="product-info">

          <span class="tag">
            ${p.category} · ${p.source}
          </span>

          <h3>${p.name}</h3>

          <p class="seller">
            Sold by ${p.seller}
          </p>

          <div class="price-row">
            <span class="price">${money(p.price)}</span>
            <button class="add-button" data-add="${p.id}">
              Add +
            </button>
          </div>

        </div>
      </article>
    `).join("")
    : `<div class="empty">No products found.</div>`;

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });
}



// LOAD REAL PRODUCTS FROM SUPABASE
async function loadProducts() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const result = await response.text();
     grid.innerHTML = `
  <div style="padding:20px;overflow-wrap:anywhere">
    <h2>SUPABASE CONNECTION TEST</h2>
    <p>HTTP STATUS: ${response.status}</p>
    <pre>${result}</pre>
  </div>
`;
return;
console.log("SUPABASE HTTP STATUS:", response.status);
console.log("SUPABASE RESPONSE:", result);
    grid.innerHTML = `
      <div style="padding:20px;overflow-wrap:anywhere">
        <h3>SUPABASE TEST</h3>
        <p>HTTP STATUS: ${response.status}</p>
        <pre>${result}</pre>
      </div>
    `;

  } catch (error) {
    grid.innerHTML = `
      <p style="color:red">CONNECTION ERROR: ${error.message}</p>
    `;
  }
}

return;

  if (error) {
    grid.innerHTML = `
      <div style="color:red;padding:20px">
        SUPABASE ERROR: ${error.message}
      </div>
    `;
    console.error("SUPABASE ERROR:", error);
    return;
  }

  grid.innerHTML = `
    <div style="padding:20px;color:green">
      SUPABASE CONNECTED.
      PRODUCTS RECEIVED: ${(data || []).length}
    </div>
  `;

  console.log("PRODUCT DATA:", data);
  products = (data || []).map(p => ({
    id: p["Founders Sample Products"],
    name: p["Fashion"],
    description: p["The Founders sample products"] || "",
    category: categoryNames[p.category_id] || "Other",
    seller: "Founders Store",
    price: Number(p.price_ugx),
    stock: Number(p.stock_quantity || 0),
    source: "Founders Market",
    image: p.image_url || ""
  }));

  categories = [
    "All",
    ...new Set(products.map(p => p.category))
  ];

  // Remove cart items that no longer exist
  cart = cart.filter(item =>
    products.some(p => p.id === item.id)
  );

  saveCart();
  renderCategories();
  renderProducts();

  console.log("Founders Market products loaded:", products);
}


// ADD PRODUCT TO CART
function addToCart(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  if (product.stock <= 0) {
    showToast("This product is currently out of stock");
    return;
  }

  const item = cart.find(x => x.id === id);

  if (item) {
    if (item.qty >= product.stock) {
      showToast("No more stock available");
      return;
    }
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();
  showToast("Added to your cart");
}


// SAVE CART
function saveCart() {
  localStorage.setItem("fm-cart", JSON.stringify(cart));

  document.getElementById("cartCount").textContent =
    cart.reduce((n, x) => n + x.qty, 0);

  renderCart();
}


// DISPLAY CART
function renderCart() {
  const box = document.getElementById("cartItems");

  if (!cart.length) {
    box.innerHTML = '<p class="empty">Your cart is empty.</p>';
    document.getElementById("checkoutButton").disabled = true;
  } else {
    box.innerHTML = cart.map(x => {
      const p = products.find(y => y.id === x.id);

      if (!p) return "";

      return `
        <div class="cart-item">
          <span>
            <b>${p.name}</b><br>
            ${x.qty} × ${money(p.price)}
          </span>

          <span>
            <b>${money(p.price * x.qty)}</b><br>
            <button data-remove="${x.id}">Remove</button>
          </span>
        </div>
      `;
    }).join("");

    document.getElementById("checkoutButton").disabled = false;
  }

  const total = cart.reduce((n, x) => {
    const p = products.find(y => y.id === x.id);
    return n + (p ? p.price * x.qty : 0);
  }, 0);

  document.getElementById("cartTotal").textContent = money(total);

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      cart = cart.filter(x => x.id !== button.dataset.remove);
      saveCart();
    });
  });
}


// NOTIFICATIONS
function showToast(message) {
  const el = document.getElementById("toast");

  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => {
    el.classList.remove("show");
  }, 1800);
}


// SEARCH AND SORT
document.getElementById("searchInput")
  .addEventListener("input", renderProducts);

document.getElementById("sortSelect")
  .addEventListener("change", renderProducts);


// CART OPEN AND CLOSE
document.getElementById("cartButton")
  .addEventListener("click", () => {
    document.getElementById("cartPanel").classList.remove("hidden");
  });

document.getElementById("closeCart")
  .addEventListener("click", () => {
    document.getElementById("cartPanel").classList.add("hidden");
  });

document.getElementById("cartPanel")
  .addEventListener("click", event => {
    if (event.target.id === "cartPanel") {
      event.currentTarget.classList.add("hidden");
    }
  });


// CHECKOUT PLACEHOLDER
document.getElementById("checkoutButton")
  .addEventListener("click", () => {
    showToast("Checkout is not connected yet.");
  });


// START APPLICATION
console.log("FOUNDERS MARKET APP STARTED");
renderCategories();
saveCart();
loadProducts().catch(error => {
  console.error("STARTUP ERROR:", error);
});



// SERVICE WORKER
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => console.error(error));
  });
}
