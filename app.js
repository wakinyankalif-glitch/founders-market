
// THE FOUNDERS MARKET
// Supabase product connection

const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";
const SUPABASE_KEY = "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg_-89o8XlA";

const grid = document.getElementById("productGrid");

async function loadProducts() {
  if (!grid) {
    console.error("Product grid not found in index.html");
    return;
  }

  grid.innerHTML = "<p>Loading products...</p>";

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

    if (!response.ok) {
      throw new Error(await response.text());
    }

const data = await response.json();
console.log("SUPABASE DATA:", data);
console.log("PRODUCT COUNT:", data.length);
grid.innerHTML = "<h2>DATABASE TEST: " + data.length + " products received</h2>";
const products = data.filter(
  product => String(product["Active"]).toLowerCase() === "active"
);

if (products.length === 0) {
  grid.innerHTML = "<p>No active products found.</p>";
  return;
}

grid.innerHTML = products.map(product => `
  <div class="product-card">
    <div class="product-image">
      ${product.image_url
        ? `<img src="${product.image_url}" alt="${product["Fashion"]}">`
        : "🛍️"}
    </div>
    <div class="product-info">
      <h3>${product["Fashion"] || "Product"}</h3>
      <p>${product["The Founders sample products"] || ""}</p>
      <strong>UGX ${Number(product.price_ugx || 0).toLocaleString()}</strong>
    </div>
  </div>
`).join("");

    const products = data.filter(
      product =>
        String(product["Active"]).toLowerCase() === "active"
    );

    if (products.length === 0) {
      grid.innerHTML = "<p>No active products found.</p>";
      return;
    }

    grid.innerHTML = products.map(product => `
      <div class="product-card">
        <div class="product-image">
          ${
            product.image_url
              ? `<img src="${product.image_url}" alt="Product">`
              : "🛍️"
          }
        </div>
        <div class="product-info">
          <h3>${product["Fashion"] || "Product"}</h3>
          <p>${product["The Founders sample products"] || ""}</p>
          <strong>UGX ${Number(product.price_ugx || 0).toLocaleString()}</strong>
          <p>Stock: ${Number(product.stock_quantity || 0)}</p>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("Product loading error:", error);
    grid.innerHTML = "<p>Could not load products. Please try again.</p>";
  }
}

loadProducts();
