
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
    <button class="category-button" data-category="${category.id}">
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
      p => String(p.category_id) === String(activeCategory)
    );
  }

  const search = searchInput.value.toLowerCase().trim();

  if (search) {
    filtered = filtered.filter(p =>
      String(p["Fashion"] || "").toLowerCase().includes(search) ||
      String(p.description || "").toLowerCase().includes(search)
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

  grid.innerHTML = filtered.map(product => {
    const supplierOrder = product.fulfillment_type === "supplier_order";
    const id = product["Founders Sample Products"];

    return `
      <div class="product-card">
        <div class="product-image">
      <img
  
<img
  class="product-preview"
  src="${product.image_url}"
  alt="${product["Fashion"] || "Product"}"
  loading="eager"
  tabindex="0"
  role="button"
  aria-label="View ${product["Fashion"] || "product"} image"
  onerror="this.style.display='none'; this.parentElement.textContent='Image unavailable';"
  style="display:block;width:100%;height:100%;object-fit:cover;"
>
 
// PRODUCT IMAGE VIEWER
const imageViewer = document.createElement("div");
imageViewer.id = "imageViewer";

imageViewer.innerHTML = `
  <button type="button" id="closeImageViewer"
    aria-label="Close image">&times;</button>
  <img id="largeProductImage" src="" alt="Product image">
`;

document.body.appendChild(imageViewer);

const imageViewerStyles = document.createElement("style");
imageViewerStyles.textContent = `
  #imageViewer {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(0,0,0,0.92);
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  #imageViewer.open {
    display: flex;
  }

  #largeProductImage {
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 8px;
  }

  #closeImageViewer {
    position: absolute;
    top: 15px;
    right: 20px;
    border: none;
    background: #fff;
    color: #111;
    border-radius: 50%;
    width: 42px;
    height: 42px;
    font-size: 30px;
    cursor: pointer;
  }

  .product-image img.product-preview {
    cursor: zoom-in;
  }
`;

document.head.appendChild(imageViewerStyles);

const largeProductImage =
  document.getElementById("largeProductImage");

function closeProductImage() {
  imageViewer.classList.remove("open");
  largeProductImage.src = "";
}

function openProductImage(url, alt) {
  if (!url) return;

  largeProductImage.src = url;
  largeProductImage.alt = alt || "Product image";
  imageViewer.classList.add("open");
}

document.getElementById("closeImageViewer")
  .addEventListener("click", closeProductImage);

imageViewer.addEventListener("click", event => {
  if (event.target === imageViewer) {
    closeProductImage();
  }
});

largeProductImage.addEventListener("click", event => {
  event.stopPropagation();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProductImage();
  }
});

// Handle product image taps
grid.addEventListener("click", event => {
  const image = event.target.closest("img.product-preview");

  if (!image || !grid.contains(image)) return;

  openProductImage(image.src, image.alt);
});

// Also support keyboard access
grid.addEventListener("keydown", event => {
  const image = event.target.closest("img.product-preview");

  if (image && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProductImage(image.src, image.alt);
  }
});

  alt="${product["Fashion"] || "Product"}"
  loading="eager"
  onerror="this.style.display='none'; this.parentElement.innerHTML='Image failed to load';"
  style="display:block;width:100%;height:100%;object-fit:cover;"
>
        </div>
        <div class="product-info">
          <h3>${product["Fashion"] || "Product"}</h3>
          <strong>
            ${supplierOrder
              ? "Price on request"
              : "UGX " + Number(product.price_ugx || 0).toLocaleString()}
          </strong>
          <button class="add-to-cart"
            onclick="${supplierOrder
              ? `requestSupplierQuote('${id}')`
              : `addToCart('${id}')`}">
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

  localStorage.setItem("fm-cart", JSON.stringify(cart));
  renderCart();
  cartPanel.classList.remove("hidden");
}

function renderCart() {
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  cartCount.textContent = totalItems;

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <strong>${item["Fashion"] || "Product"}</strong>
      <p>UGX ${Number(item.price_ugx).toLocaleString()}</p>
      <p>Quantity: ${item.quantity}</p>
      <button onclick="changeCartQuantity('${item["Founders Sample Products"]}', -1)">−</button>
      <button onclick="changeCartQuantity('${item["Founders Sample Products"]}', 1)">+</button>
      <button onclick="removeFromCart('${item["Founders Sample Products"]}')">Remove</button>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price_ugx) * item.quantity, 0
  );

  cartTotal.textContent = "UGX " + total.toLocaleString();
}

function changeCartQuantity(productId, amount) {
  const item = cart.find(
    product => String(product["Founders Sample Products"]) === String(productId)
  );

  if (!item) return;

  const newQuantity = item.quantity + amount;

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > Number(item.stock_quantity || 0)) {
    alert("Maximum available stock reached.");
    return;
  }

  item.quantity = newQuantity;
  localStorage.setItem("fm-cart", JSON.stringify(cart));
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(
    item => String(item["Founders Sample Products"]) !== String(productId)
  );

  localStorage.setItem("fm-cart", JSON.stringify(cart));
  renderCart();
}

cartButton.addEventListener("click", () => {
  cartPanel.classList.remove("hidden");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.add("hidden");
});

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

  } catch (error) {
    console.error("Product loading error:", error);
    alert(error.message);
    grid.innerHTML =
      "<p>Could not load products. Please try again.</p>";
  }
}


searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
// WHATSAPP CHECKOUT
const checkoutButton = document.getElementById("checkoutButton");


checkoutButton.addEventListener("click", async () => {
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
alert(customerSession ? "Customer session found" : "No customer session found");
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
loadProducts();

