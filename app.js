
// THE FOUNDERS MARKET
// Supabase product connection

const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";
const SUPABASE_KEY = "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA";


const grid = document.getElementById("productGrid");
const categoriesEl = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");

let activeCategory = "All";
let allProducts = [];
// SHOPPING CART
let cart = [];

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");
const toast = document.getElementById("toast");
const categoryOptions = [
  { name: "All", id: "All" },
  { name: "Electronics", id: "2b948692-2365-416c-92a6-8546983e0942" },
  { name: "Home & Furniture", id: "d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a" },
  { name: "Beauty", id: "cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2" },
  { name: "Food", id: "feb7d243-6646-4acf-bb4d-b587f24e1799" }
];

function renderCategories() {
  categoriesEl.innerHTML = categoryOptions.map(category => `
    <button class="category-button"
      data-category="${category.id}">
      ${category.name}
    </button>
  `).join("");

  categoriesEl.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderProducts();
    });
  });
}

function renderProducts() {
  let filtered = [...allProducts];

  if (activeCategory !== "All") {
    filtered = filtered.filter(
      product => product.category_id === activeCategory
    );
  }

  const search = searchInput.value.toLowerCase().trim();

  if (search) {
    filtered = filtered.filter(product =>
      String(product["Fashion"] || "").toLowerCase().includes(search) ||
      String(product["The Founders sample products"] || "")
        .toLowerCase().includes(search)
    );
  }

  if (sortSelect.value === "low") {
    filtered.sort((a, b) => Number(a.price_ugx) - Number(b.price_ugx));
  }

  if (sortSelect.value === "high") {
    filtered.sort((a, b) => Number(b.price_ugx) - Number(a.price_ugx));
  }

  resultCount.textContent = filtered.length + " products";

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No matching products found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image">
        ${product.image_url
          ? `<img src="${product.image_url}" alt="Product">`
          : "🛍️"}
      </div>
      <div class="product-info">
        <h3>${product["Fashion"] || "Product"}</h3>
        <p>${product["The Founders sample products"] || ""}</p>
        <strong>UGX ${Number(product.price_ugx || 0).toLocaleString()}</strong>
        <button class="add-to-cart"
  onclick="addToCart('${product.id}')">
  Add to Cart
</button>
        <p>Stock: ${Number(product.stock_quantity || 0)}</p>
      </div>
    </div>
  `).join("");
}
function addToCart(productId) {
  const product = allProducts.find(
    item => String(item.id) === String(productId)
  );

  if (!product) return;

  const existing = cart.find(
    item => String(item.id) === String(productId)
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = totalItems;

  localStorage.setItem("fm-cart", JSON.stringify(cart));
}
async function loadProducts() {
  if (!grid) {
    console.error("Product grid not found");
    return;
  }

  grid.innerHTML = "<p>Loading products...</p>";

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*`,
      {
      headers: {
  apikey: SUPABASE_KEY
      }
        
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();
alert("Supabase returned " + data.length + " products");
    allProducts = data.filter(product =>
      String(product["Active"]).toLowerCase() === "active"
    );

    renderCategories();
    renderProducts();

  } catch (error) {
    console.error("Product loading error:", error);
    alert(error.message);
    grid.innerHTML =
      "<p>Could not load products. Please try again.</p>";
  }
}

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

loadProducts();

