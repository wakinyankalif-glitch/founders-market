
/* =========================================
   THE FOUNDERS MARKET
   Clean application version
========================================= */

// 1. SUPABASE CONNECTION
const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";
const SUPABASE_KEY = "= "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA";";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// 2. APPLICATION DATA
let products = [];
let cart = JSON.parse(localStorage.getItem("fm-cart") || "[]");
let activeCategory = "All";
let categories = ["All"];

// 3. PAGE ELEMENTS
const grid = document.getElementById("productGrid");

// 4. PRICE FORMAT
function money(value) {
  return "UGX " + Number(value || 0).toLocaleString("en-UG");
}

// 5. LOAD PRODUCTS FROM SUPABASE
async function loadProducts(){
  grid.innerHTML = "<p>Loading Founders Market products...</p>";

  try {
    const { data, error } = await supabase
      .from("products")
      .select("*");

    if (error) throw error;

    const categoryNames = {
      "2b948692-2365-416c-92a6-8546983e0942": "Electronics",
      "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a": "Home & Furniture",
      "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2": "Beauty",
      "feb7d243-6646-4acf-bb4d-b587f24e1799": "Food"
    };

    products = (data || [])
      .filter(p => String(p["Active"]).toLowerCase() === "active")
      .map(p => ({
        id: p["Founders Sample Products"],
        name: p["Fashion"],
        description: p["The Founders sample products"] || "",
        category: categoryNames[p.category_id] || "Other",
        seller: "Founders Store",
        price: Number(p.price_ugx || 0),
        stock: Number(p.stock_quantity || 0),
        source: "Founders Market",
        image: p.image_url || ""
      }));

    console.log("Active products loaded:", products);

    renderCategories();
    renderProducts();

  } catch (error) {
    console.error("PRODUCT LOADING ERROR:", error);

    grid.innerHTML = `
      <div class="empty">
        <h3>Products could not load</h3>
        <p>${error.message}</p>
      </div>
    `;
  }
}

// 6. CATEGORIES
function renderCategories() {
  const found = [...new Set(products.map(p => p.category))];
  categories = ["All", ...found];

  const container = document.getElementById("categoryFilters");

  if (!container) return;

  container.innerHTML = categories.map(category => `
    <button class="category-button"
      data-category="${category}">
      ${category}
    </button>
  `).join("");

  container.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderProducts();
    });
  });
}

// 7. DISPLAY PRODUCTS
function renderProducts() {
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  const q = searchInput
    ? searchInput.value.toLowerCase()
    : "";

  let list = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (`${p.name} ${p.seller} ${p.category}`)
      .toLowerCase()
      .includes(q)
  );

  if (sortSelect && sortSelect.value === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sortSelect && sortSelect.value === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  const resultCount = document.getElementById("resultCount");

  if (resultCount) {
    resultCount.textContent = `${list.length} products`;
  }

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
          <span class="tag">${p.category}</span>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <p class="seller">Sold by ${p.seller}</p>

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

  grid.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });
}

// 8. SHOPPING CART
function saveCart() {
  localStorage.setItem("fm-cart", JSON.stringify(cart));

  const count = document.getElementById("cartCount");

  if (count) {
    count.textContent = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();

  alert("Product added to your cart!");
}

// 9. SEARCH AND SORT
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {
  sortSelect.addEventListener("change", renderProducts);
}

// 10. START APPLICATION
console.log("FOUNDERS MARKET STARTED");

saveCart();
loadProducts();
