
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

// SAFE TEXT DISPLAY
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// PRODUCT IMAGE VIEWER
const imageViewer = document.createElement("div");
imageViewer.id = "imageViewer";
imageViewer.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  z-index:99999;
  background:rgba(0,0,0,0.94);
  align-items:center;
  justify-content:center;
  padding:20px;
`;

imageViewer.innerHTML = `
  <button id="closeImageViewer"
    style="position:absolute;top:15px;right:20px;
    font-size:32px;background:white;border:0;
    border-radius:50%;width:45px;height:45px;">
    &times;
  </button>
  <img id="largeProductImage"
    style="max-width:100%;max-height:85vh;object-fit:contain;">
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
  if (event.target === imageViewer) closeProductImage();
});

// PRODUCT DETAILS VIEWER
const detailsViewer = document.createElement("div");
detailsViewer.id = "productDetailsViewer";
detailsViewer.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  z-index:99990;
  background:rgba(0,0,0,0.75);
  align-items:center;
  justify-content:center;
  padding:16px;
  overflow-y:auto;
`;

detailsViewer.innerHTML = `
  <div style="
    background:white;
    color:#111827;
    width:100%;
    max-width:520px;
    max-height:90vh;
    overflow-y:auto;
    border-radius:16px;
    padding:18px;
    position:relative;
  ">
    <button id="closeProductDetails"
      style="
        position:absolute;
        top:10px;
        right:12px;
        border:0;
        background:#eeeeee;
        border-radius:50%;
        width:38px;
        height:38px;
        font-size:24px;
        cursor:pointer;
      ">&times;</button>

    <div id="productDetailsContent"></div>
  </div>
`;

document.body.appendChild(detailsViewer);

const detailsContent = document.getElementById("productDetailsContent");

function openProductDetails(productId) {
  const product = allProducts.find(
    p => String(p["Founders Sample Products"]) === String(productId)
  );

  if (!product) return;

  const supplierOrder = product.fulfillment_type === "supplier_order";
  const image = product.image_url || "";
  const name = product["Fashion"] || "Product";
  const description = product.description || "No additional description available.";
  const price = supplierOrder
    ? "Price on request"
    : "UGX " + Number(product.price_ugx || 0).toLocaleString();

  detailsContent.innerHTML = `
    ${image ? `
      <img src="${escapeHTML(image)}"
        alt="${escapeHTML(name)}"
        style="width:100%;max-height:300px;object-fit:contain;
        border-radius:12px;margin-bottom:15px;cursor:zoom-in;"
        id="detailsProductImage">
    ` : ""}

    <h2 style="font-size:23px;margin:8px 0;">
      ${escapeHTML(name)}
    </h2>

    <strong style="font-size:20px;color:#b38a32;">
      ${price}
    </strong>

    <p style="margin-top:14px;line-height:1.6;">
      ${escapeHTML(description)}
    </p>

    <p style="margin-top:12px;">
      ${supplierOrder
        ? "Available on supplier order"
        : "Available stock: " + Number(product.stock_quantity || 0)}
    </p>

    <button id="detailsActionButton"
      style="
        width:100%;
        padding:13px;
        margin-top:14px;
        background:#111827;
        color:white;
        border:0;
        border-radius:9px;
        font-weight:bold;
        cursor:pointer;
      ">
      ${supplierOrder ? "Request Supplier Quote" : "Add to Cart"}
    </button>
  `;

  detailsViewer.style.display = "flex";

  const actionButton = document.getElementById("detailsActionButton");

  actionButton.addEventListener("click", () => {
    closeProductDetails();

    if (supplierOrder) {
      requestSupplierQuote(productId);
    } else {
      addToCart(productId);
    }
  });

  const detailsImage = document.getElementById("detailsProductImage");

  if (detailsImage) {
    detailsImage.addEventListener("click", () => {
      openProductImage(image, name);
    });
  }
}

function closeProductDetails() {
  detailsViewer.style.display = "none";
}

document.getElementById("closeProductDetails")
  .addEventListener("click", closeProductDetails);

detailsViewer.addEventListener("click", event => {
  if (event.target === detailsViewer) closeProductDetails();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProductImage();
    closeProductDetails();
  }
});

// SHOPPING CART
let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("fm-cart") || "[]");
  cart = Array.isArray(savedCart)
    ? savedCart.filter(item =>
        item &&
        item["Founders Sample Products"] != null &&
        Number(item.quantity) > 0
      )
    : [];
} catch (error) {
  cart = [];
}

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");
const toast = document.getElementById("toast");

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
  categoriesEl.innerHTML = categoryOptions.map(category => `
    <button
      class="category-chip ${activeCategory === category.id ? "active" : ""}"
      data-category="${category.id}">
      ${escapeHTML(category.name)}
    </button>
  `).join("");

  categoriesEl.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

// DISPLAY PRODUCTS
function renderProducts() {
  if (!grid) return;

  let filtered = [...allProducts];

  if (activeCategory !== "All") {
    filtered = filtered.filter(
      p => String(p.category_id) === String(activeCategory)
    );
  }

  const search = (searchInput?.value || "").toLowerCase().trim();

  if (search) {
    filtered = filtered.filter(p =>
      String(p["Fashion"] || "").toLowerCase().includes(search) ||
      String(p.description || "").toLowerCase().includes(search)
    );
  }

  if (sortSelect?.value === "low") {
    filtered.sort((a, b) => Number(a.price_ugx) - Number(b.price_ugx));
  }

  if (sortSelect?.value === "high") {
    filtered.sort((a, b) => Number(b.price_ugx) - Number(a.price_ugx));
  }

  if (resultCount) {
    resultCount.textContent = filtered.length + " products";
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

    return `
      <div class="product-card">
        <div class="product-image">
          ${image ? `
            <img
              class="product-preview"
              src="${image}"
              alt="${name}"
              loading="lazy"
              style="display:block;width:100%;height:100%;
              object-fit:cover;cursor:zoom-in;"
            >
          ` : `
            <div style="padding:25px;text-align:center;">
              Image unavailable
            </div>
          `}
        </div>

        <div class="product-info">
          <h3>${name}</h3>

          <strong>
            ${supplierOrder
              ? "Price on request"
              : "UGX " + Number(product.price_ugx || 0).toLocaleString()}
          </strong>

          <button class="view-details"
            data-product-id="${id}"
            style="display:block;width:100%;padding:10px;margin-top:9px;
            border:1px solid #b38a32;border-radius:8px;
            background:white;color:#111827;font-weight:bold;cursor:pointer;">
            View Details
          </button>

          <button class="add-to-cart"
            data-product-id="${id}"
            data-supplier="${supplierOrder}">
            ${supplierOrder ? "Request Supplier Quote" : "Add to Cart"}
          </button>

          <p>${supplierOrder
            ? "Available on supplier order"
            : "Stock: " + Number(product.stock_quantity || 0)}</p>
        </div>
      </div>
    `;
  }).join("");
}

// PRODUCT BUTTON ACTIONS
grid.addEventListener("click", event => {
  const detailsButton = event.target.closest(".view-details");
  const cartAction = event.target.closest(".add-to-cart");
  const productImage = event.target.closest(".product-preview");

  if (detailsButton) {
    openProductDetails(detailsButton.dataset.productId);
    return;
  }

  if (cartAction) {
    const id = cartAction.dataset.productId;

    if (cartAction.dataset.supplier === "true") {
      requestSupplierQuote(id);
    } else {
      addToCart(id);
    }
    return;
  }

  if (productImage) {
    openProductImage(productImage.src, productImage.alt);
  }
});

// SUPPLIER QUOTES
function requestSupplierQuote(productId) {
  const product = allProducts.find(
    p => String(p["Founders Sample Products"]) === String(productId)
  );

  if (!product) {
    alert("Product not found.");
    return;
  }

  const message = "Hello FOUNDERS MARKET, I need a supplier quote for " +
    product["Fashion"] +
    ". Please share the price, availability and delivery details.";

  window.open(
    "https://wa.me/256774189070?text=" + encodeURIComponent(message),
    "_blank"
  );
}

// ADD TO CART
function addToCart(productId) {
  const product = allProducts.find(
    item => String(item["Founders Sample Products"]) === String(productId)
  );

  if (!product) return;

  const existing = cart.find(
    item => String(item["Founders Sample Products"]) === String(productId)
  );

  if (existing) {
    if (existing.quantity >= Number(product.stock_quantity || 0)) {
      alert("Sorry, maximum available stock reached.");
      return;
    }
    existing.quantity++;
  } else {
    if (Number(product.stock_quantity || 0) < 1) {
      alert("This product is out of stock.");
      return;
    }

    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();

  if (cartPanel) cartPanel.classList.remove("hidden");
}

function saveCart() {
  localStorage.setItem("fm-cart", JSON.stringify(cart));
}

// DISPLAY CART
function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  const totalItems = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0), 0
  );

  cartCount.textContent = totalItems;

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <strong>${escapeHTML(item["Fashion"] || "Product")}</strong>
      <p>UGX ${Number(item.price_ugx || 0).toLocaleString()}</p>
      <p>Quantity: ${Number(item.quantity || 0)}</p>
      <button onclick="changeCartQuantity('${escapeHTML(item["Founders Sample Products"])}', -1)">−</button>
      <button onclick="changeCartQuantity('${escapeHTML(item["Founders Sample Products"])}', 1)">+</button>
      <button onclick="removeFromCart('${escapeHTML(item["Founders Sample Products"])}')">Remove</button>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price_ugx || 0) * Number(item.quantity || 0), 0
  );

  cartTotal.textContent = "UGX " + total.toLocaleString();
}

function changeCartQuantity(productId, amount) {
  const item = cart.find(
    product => String(product["Founders Sample Products"]) === String(productId)
  );

  if (!item) return;

  const newQuantity = Number(item.quantity) + amount;

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > Number(item.stock_quantity || 0)) {
    alert("Maximum available stock reached.");
    return;
  }

  item.quantity = newQuantity;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(
    item => String(item["Founders Sample Products"]) !== String(productId)
  );

  saveCart();
  renderCart();
}

// CART OPEN AND CLOSE
cartButton?.addEventListener("click", () => {
  cartPanel?.classList.remove("hidden");
});

closeCart?.addEventListener("click", () => {
  cartPanel?.classList.add("hidden");
});

// LOAD PRODUCTS FROM SUPABASE
async function loadProducts() {
  if (!grid) {
    console.error("Product grid not found");
    return;
  }

  grid.innerHTML = "<p>Loading products...</p>";

  try {
    const pageSize = 1000;
    let from = 0;
    let allActiveProducts = [];

    while (true) {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?select=*&Active=eq.active&order=%22Founders%20Sample%20Products%22.asc`,
        {
          headers: {
            apikey: SUPABASE_KEY,
            Range: `${from}-${from + pageSize - 1}`
          }
        }
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const page = await response.json();
      allActiveProducts = allActiveProducts.concat(page);

      if (page.length < pageSize) break;

      from += pageSize;
    }

    allProducts = allActiveProducts;

    console.log("Loaded active products:", allProducts.length);

    renderCategories();
    renderProducts();
    renderCart();

  } catch (error) {
    console.error("Product loading error:", error);
    alert(error.message);
    grid.innerHTML = "<p>Could not load products. Please try again.</p>";
  }
}

// REFRESH BUTTON — REGISTER ONLY ONCE
const refreshButton = document.getElementById("refreshProducts");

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

// SEARCH AND SORT
searchInput?.addEventListener("input", renderProducts);
sortSelect?.addEventListener("change", renderProducts);

// WHATSAPP CHECKOUT
const checkoutButton = document.getElementById("checkoutButton");

checkoutButton?.addEventListener("click", async () => {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const location = document.getElementById("customerLocation").value.trim();

  if (!name || !phone || !location) {
    alert("Please enter your name, phone number and delivery location.");
    return;
  }

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const orderItems = cart.map(item =>
    `${item["Fashion"]} x ${item.quantity} - UGX ${(Number(item.price_ugx) * item.quantity).toLocaleString()}`
  ).join("\n");

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price_ugx) * item.quantity, 0
  );

  const authClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  const { data: sessionData } = await authClient.auth.getSession();
  const customerSession = sessionData?.session || null;

  const orderData = {
    currency: "UGX",
    subtotal_ugx: total,
    delivery_fee_ugx: 0,
    total_ugx: total,
    delivery_name: name,
    delivery_phone: phone,
    delivery_address: location,
    customer_id: customerSession ? customerSession.user.id : null,
    items: cart.map(item => ({
      product_id: item["Founders Sample Products"],
      name: item["Fashion"],
      quantity: item.quantity,
      unit_price_ugx: Number(item.price_ugx)
    }))
  };

  const orderResponse = await fetch(
    `${SUPABASE_URL}/rest/v1/orders`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        ...(customerSession
          ? { Authorization: `Bearer ${customerSession.access_token}` }
          : {}),
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(orderData)
    }
  );

  if (!orderResponse.ok) {
    const errorText = await orderResponse.text();
    alert("Order could not be saved: " + errorText);
    return;
  }

  const message = `NEW FOUNDERS MARKET ORDER\n\nCustomer: ${name}\nPhone: ${phone}\nDelivery location: ${location}\n\n${orderItems}\n\nTOTAL: UGX ${total.toLocaleString()}`;

  window.open(
    "https://wa.me/256774189070?text=" + encodeURIComponent(message),
    "_blank"
  );
});

// INITIALIZE
renderCart();
loadProducts();


