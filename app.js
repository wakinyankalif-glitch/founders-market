const products = [
 {id:"p1",name:"Everyday Backpack",category:"Fashion",seller:"Kampala Essentials",price:65000,source:"Marketplace seller",image:""},
 {id:"p2",name:"Wireless Headphones",category:"Electronics",seller:"Tech Corner UG",price:89000,source:"Marketplace seller",image:""},
 {id:"p3",name:"Stainless Steel Flask",category:"Home",seller:"Founders Store",price:32000,source:"Founders Market",image:""},
 {id:"p4",name:"Skincare Starter Set",category:"Beauty",seller:"Glow Uganda",price:54000,source:"Marketplace seller",image:""},
 {id:"p5",name:"Kitchen Storage Set",category:"Home",seller:"Founders Store",price:47000,source:"Founders Market",image:""},
 {id:"p6",name:"USB-C Fast Charger",category:"Electronics",seller:"Tech Corner UG",price:38000,source:"Marketplace seller",image:""},
 {id:"p7",name:"Unisex Cotton T-Shirt",category:"Fashion",seller:"Kampala Essentials",price:28000,source:"Marketplace seller",image:""},
 {id:"p8",name:"Packaged Coffee 500g",category:"Food",seller:"Pearl Coffee Co.",price:26000,source:"Marketplace seller",image:""}
];
let cart = JSON.parse(localStorage.getItem("fm-cart") || "[]");
let activeCategory = "All";
const money = n => "UGX " + Number(n).toLocaleString("en-UG");
const categories = ["All",...new Set(products.map(p=>p.category))];
const grid = document.getElementById("productGrid");
function renderCategories(){
 document.getElementById("categories").innerHTML = categories.map(c=>`<button class="category-chip ${activeCategory===c?"active":""}" data-category="${c}">${c}</button>`).join("");
 document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderCategories();renderProducts()}));
}
function renderProducts(){
 const q=document.getElementById("searchInput").value.toLowerCase();
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.seller} ${p.category}`).toLowerCase().includes(q));
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 document.getElementById("resultCount").textContent=`${list.length} products`;
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<span class="product-placeholder">FM</span>`}</div><div class="product-info"><span class="tag">${p.category} · ${p.source}</span><h3>${p.name}</h3><p class="seller">Sold by ${p.seller}</p><div class="price-row"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">Add +</button></div></div></article>`).join(""):`<div class="empty">No products found. Try another search.</div>`;
 document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.add)));
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your cart");}
function saveCart(){localStorage.setItem("fm-cart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);renderCart();}
function renderCart(){
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty.</p>';document.getElementById("checkoutButton").disabled=true;}
 else{box.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-item"><span><b>${p.name}</b><br>${x.qty} × ${money(p.price)}</span><span><b>${money(p.price*x.qty)}</b><br><button data-remove="${x.id}">Remove</button></span></div>`}).join("");document.getElementById("checkoutButton").disabled=false;}
 const total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("cartTotal").textContent=money(total);
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==b.dataset.remove);saveCart()}));
}
function showToast(t){const el=document.getElementById("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800);}
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartButton").addEventListener("click",()=>document.getElementById("cartPanel").classList.remove("hidden"));
document.getElementById("closeCart").addEventListener("click",()=>document.getElementById("cartPanel").classList.add("hidden"));
document.getElementById("cartPanel").addEventListener("click",e=>{if(e.target.id==="cartPanel")e.currentTarget.classList.add("hidden")});
document.getElementById("checkoutButton").addEventListener("click",()=>showToast("Checkout is not connected in this demo."));
renderCategories();async function loadProducts(){
  const { data, error } = await supabase
    .from("products")
    .select("*");

  if(error){
    console.error(error);
    showToast("Could not load products");
    return;
  }

  if(data && data.length){
    products.length = 0;
    data.forEach(p => products.push({
      id: p.id,
      name: p.name,
      category: p.category_id || "Other",
      seller: "Founders Seller",
      price: Number(p.price_ugx),
      source: "Founders Market",
      image: p.image || ""
    }));
    renderCategories();
    renderProducts();
  }
}


saveCart();();
const SUPABASE_URL = "https://tvcudegehieddykfiuti.supabase.co";

const SUPABASE_KEY = "sb_publishable_JYpOo0EFmU1dAm4Md3z9Qg";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
 );,loadProducts();
);if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
