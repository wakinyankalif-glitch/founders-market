(() => {
"use strict";
const DEMO_PASSWORD = "founders123";
const KEYS = {orders:"fm-admin-orders",products:"fm-demo-imported-products",markup:"fm-category-markups",suppliers:"fm-supplier-directory"};
const initialSuppliers = [
 {id:"translink-uganda",name:"Translink Uganda Ltd",website:"https://translink.co.ug/",categories:"Electronics, mobile phones, computers, televisions and home appliances",outreach:"Not contacted",connection:"Not connected",notes:"Company partnership and reseller permission not yet confirmed."},
 {id:"kiboko-enterprises",name:"Kiboko Enterprises Ltd",website:"https://www.kibokoenterprises.com/",categories:"FMCG, personal care, home care, baby care and consumer durables",outreach:"Not contacted",connection:"Not connected",notes:"Company partnership and reseller permission not yet confirmed."}
];
const categories = [
{name:"Food",id:"feb7d243-6646-4acf-bb4d-b587f24e1799"},
{name:"Electronics",id:"2b948692-2365-416c-92a6-8546983e0942"},
{name:"Fashion",id:"af0fd1b2-4071-43f2-bf71-5765167c3093"},
{name:"Beauty",id:"cb5247cc-9f19-4b1c-8e6b-b12c74ac3fa2"},
{name:"Home & Furniture",id:"d8c4198d-ea8c-4efb-860c-3a6c6c4faa4a"},
{name:"Real Estate",id:"a9860cac-ea1f-43e3-ba07-430e148548a3"},
{name:"Agriculture",id:"b43c418d-16f1-4171-bad1-d29f236f1d0e"},
{name:"Automotive",id:"21b2574e-41d9-48f8-aa69-cc0b28e5e194"},
{name:"Books & Stationery",id:"5ba68b9a-7968-4b26-ae42-a60de7242d79"},
{name:"Sports",id:"933a0644-7b45-43d2-b24e-ffd8dc6d18cf"},
{name:"Toys & Games",id:"09aaf06e-8513-4a65-8fa1-91e32ba1c85c"},
{name:"Baby & Kids",id:"609a1abe-e211-4503-bcab-4a1f0b1038d9"},
{name:"Accessories",id:"8275c8f3-e6d8-461b-b042-8ee9a37774dd"}
];
const $=id=>document.getElementById(id);
const read=(key,fallback=[])=>{try{const v=JSON.parse(localStorage.getItem(key)||"null");return v??fallback}catch{return fallback}};
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const money=n=>"UGX "+Number(n||0).toLocaleString("en-US");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let previewRows=[];
let importedCache=[];

$("adminLoginForm").addEventListener("submit",e=>{
 e.preventDefault();
 if($("adminPassword").value!==DEMO_PASSWORD){$("loginError").textContent="Incorrect demo password.";return;}
 sessionStorage.setItem("fm-admin-demo-session","1");showAdmin();
});
$("adminLogout").addEventListener("click",()=>{sessionStorage.removeItem("fm-admin-demo-session");$("adminApp").hidden=true;$("adminLogin").hidden=false;$("adminPassword").value="";});
function showAdmin(){$("adminLogin").hidden=true;$("adminApp").hidden=false;seedSuppliers();renderSuppliers();renderOrders();renderMarkup();renderStaged();}
function seedSuppliers(){
 const saved=read(KEYS.suppliers,null);
 if(!Array.isArray(saved)||!saved.length)write(KEYS.suppliers,initialSuppliers);
}
function renderSuppliers(){
 const list=read(KEYS.suppliers,initialSuppliers);
 $("supplierDirectory").innerHTML=list.map(s=>'<article class="supplier-card"><div class="supplier-card-head"><div><strong>'+esc(s.name)+'</strong><small>'+esc(s.categories)+'</small></div><span class="supplier-state">'+esc(s.connection)+'</span></div><p>'+esc(s.notes||"")+'</p><div class="supplier-meta"><span>Outreach: <b>'+esc(s.outreach)+'</b></span><a href="'+esc(s.website)+'" target="_blank" rel="noopener noreferrer">Official website ↗</a></div><label class="supplier-status-label">Outreach progress<select data-supplier-id="'+esc(s.id)+'" class="supplier-outreach"><option '+(s.outreach==="Not contacted"?"selected":"")+'>Not contacted</option><option '+(s.outreach==="Contacted"?"selected":"")+'>Contacted</option><option '+(s.outreach==="Reply received"?"selected":"")+'>Reply received</option><option '+(s.outreach==="Partnership approved"?"selected":"")+'>Partnership approved</option></select></label></article>').join("");
 $("supplierDirectory").querySelectorAll(".supplier-outreach").forEach(sel=>sel.addEventListener("change",()=>{
  const all=read(KEYS.suppliers,initialSuppliers),supplier=all.find(x=>x.id===sel.dataset.supplierId);
  if(supplier){supplier.outreach=sel.value;if(sel.value==="Partnership approved")supplier.notes="Supplier says partnership is approved; verify the signed terms and fulfilment process before enabling any live integration.";write(KEYS.suppliers,all);renderSuppliers();}
 }));
}
if(sessionStorage.getItem("fm-admin-demo-session")==="1")showAdmin();

function renderOrders(){
 const orders=read(KEYS.orders,[]).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
 const today=new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"});
 const todayOrders=orders.filter(o=>new Date(o.created_at).toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"})===today);
 $("statOrders").textContent=orders.length;
 $("statSales").textContent=money(todayOrders.reduce((s,o)=>s+Number(o.total_ugx||0),0));
 $("statPending").textContent=orders.filter(o=>["New","Confirmed","Ordered"].includes(o.status||"New")).length;
 const body=$("ordersBody");
 if(!orders.length){body.innerHTML='<tr><td colspan="8">No demo orders in this browser yet. Place a test order from the storefront on this same device.</td></tr>';return;}
 body.innerHTML=orders.map((o,index)=>{
  const items=Array.isArray(o.items)?o.items:[];
  const qty=items.reduce((s,i)=>s+Number(i.quantity||0),0);
  const status=o.status||"New";
  const itemHtml=items.map(i=>'<div><strong>'+esc(i.name||"Product")+'</strong> × '+Number(i.quantity||0)+'<div>'+money(Number(i.unit_price_ugx||0)*Number(i.quantity||0))+'</div>'+(i.supplierUrl?'<a class="supplier-link" href="'+esc(i.supplierUrl)+'" target="_blank" rel="noopener noreferrer">Open supplier ↗</a>':'<small>No supplier URL saved</small>')+'</div>').join("<hr>");
  return '<tr><td><strong>'+esc(o.order_number||("FM-DEMO-"+(index+1)))+'</strong><br><small>'+new Date(o.created_at).toLocaleString("en-UG")+'</small></td><td>'+esc(o.delivery_name)+'</td><td><a href="tel:'+esc(o.delivery_phone)+'">'+esc(o.delivery_phone)+'</a><br>'+esc(o.delivery_address)+'</td><td>'+itemHtml+'</td><td>'+qty+'</td><td><strong>'+money(o.total_ugx)+'</strong></td><td>'+esc(o.payment_provider||"Cash on Delivery")+'</td><td><select data-order-index="'+index+'" class="order-status"><option '+(status==="New"?"selected":"")+'>New</option><option '+(status==="Confirmed"?"selected":"")+'>Confirmed</option><option '+(status==="Ordered"?"selected":"")+'>Ordered</option><option '+(status==="Delivered"?"selected":"")+'>Delivered</option><option '+(status==="Cancelled"?"selected":"")+'>Cancelled</option></select></td></tr>';
 }).join("");
 body.querySelectorAll(".order-status").forEach(select=>select.addEventListener("change",()=>{
  const all=read(KEYS.orders,[]);const order=all.find(o=>(o.order_number||"")===orders[Number(select.dataset.orderIndex)]?.order_number);
  if(order){order.status=select.value;write(KEYS.orders,all);renderOrders();}
 }));
}
$("refreshOrders").addEventListener("click",renderOrders);
window.addEventListener("storage",event=>{if(event.key===KEYS.orders)renderOrders();});

function getMarkups(){return read(KEYS.markup,{});}
function renderMarkup(){
 const saved=getMarkups();
 $("markupGrid").innerHTML=categories.map(c=>'<label class="markup-field"><span>'+esc(c.name)+'</span><input type="number" min="0" max="1000" step="0.5" data-category-id="'+c.id+'" value="'+Number(saved[c.id]??20)+'">%</label>').join("");
}
$("saveMarkup").addEventListener("click",()=>{
 const values={};document.querySelectorAll("[data-category-id]").forEach(i=>values[i.dataset.categoryId]=Math.max(0,Math.min(1000,Number(i.value)||0)));
 write(KEYS.markup,values);$("markupMessage").textContent="Saved in this browser. New imported products will use these percentages.";
});
function categoryFor(value){
 const raw=String(value||"").trim().toLowerCase();
 return categories.find(c=>c.id===value)||categories.find(c=>c.name.toLowerCase()===raw)||categories.find(c=>c.name.toLowerCase().replace(/[^a-z0-9]/g,"")===raw.replace(/[^a-z0-9]/g,""));
}
function csvParse(text){
 const rows=[];let row=[],cell="",quoted=false;
 for(let i=0;i<text.length;i++){const ch=text[i],next=text[i+1];if(ch==='"'&&quoted&&next==='"'){cell+='"';i++;}else if(ch==='"'){quoted=!quoted;}else if(ch===","&&!quoted){row.push(cell);cell="";}else if((ch==="\n"||ch==="\r")&&!quoted){if(ch==="\r"&&next==="\n")i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell="";}else cell+=ch;}
 row.push(cell);if(row.some(x=>x.trim()))rows.push(row);
 if(rows.length<2)throw new Error("CSV needs a header row and at least one product row.");
 const headers=rows.shift().map(h=>h.trim());return rows.map(values=>Object.fromEntries(headers.map((h,i)=>[h,values[i]??""])));
}
function normalize(raw){
 const get=(...keys)=>{for(const k of keys){if(raw[k]!==undefined&&raw[k]!==null&&raw[k]!=="")return raw[k];const found=Object.keys(raw).find(x=>x.toLowerCase()===k.toLowerCase());if(found&&raw[found]!=="")return raw[found];}return "";};
 const cat=categoryFor(get("category","category_name","category_id"));
 if(!cat)throw new Error("Unknown category for product: "+get("name","title","Fashion"));
 const name=String(get("name","title","Fashion")).trim();
 const cost=Number(get("costPrice","cost_price_ugx","cost"));
 if(!name||!Number.isFinite(cost)||cost<0)throw new Error("Each product needs a name and a valid costPrice.");
 const markups=getMarkups(),markup=Number(get("markupPercent","markup_percent") || (markups[cat.id] ?? 20));
 const computed=Math.round((cost*(1+markup/100))/500)*500;
 const suppliedPrice=Number(get("price_ugx","sellingPrice","price"));
 const price=suppliedPrice>0?Math.round(suppliedPrice/500)*500:computed;
 return {
  "Founders Sample Products":crypto.randomUUID(), "Founders sample products":false,
  "The Founders sample products": "Supplier Import", "Fashion":name,
  category_id:cat.id, category_name:cat.name, price_ugx:price,
  stock_quantity:0,image_url:String(get("image_url","image","imageUrl")||""),
  description:String(get("description")||""),Active:"draft",
  supplier:String(get("supplier","supplier_name")||""),
  supplierUrl:String(get("supplierUrl","supplier_url","url")||""),
  costPrice:Math.round(cost),sourceId:String(get("sourceId","source_id","sku")||"").trim(),
  markupPercent:markup,fulfillment_type:"ready_stock"
 };
}
function parseInput(){
 const raw=$("importText").value.trim();if(!raw)throw new Error("Choose a file or paste CSV / JSON first.");
 let data;if(raw.startsWith("[")||raw.startsWith("{")){data=JSON.parse(raw);if(!Array.isArray(data))data=[data];}else data=csvParse(raw);
 if(!Array.isArray(data)||!data.length)throw new Error("No product rows found.");
 return data.map(normalize);
}
$("importFile").addEventListener("change",async e=>{
 const file=e.target.files[0];if(!file)return;
 $("importText").value=await file.text();
 $("importMessage").textContent="Loaded "+file.name+". Select Preview Import to validate.";
});
$("previewImport").addEventListener("click",()=>{
 try{
  previewRows=parseInput();
  const seen=new Set(read(KEYS.products,[]).map(p=>p.sourceId).filter(Boolean));
  const incoming=new Set();
  previewRows=previewRows.map(p=>({...p,_duplicate:!!p.sourceId&&(seen.has(p.sourceId)||incoming.has(p.sourceId))}));previewRows.forEach(p=>{if(p.sourceId)incoming.add(p.sourceId);});
  $("importPreview").innerHTML=previewRows.map(p=>'<tr><td>'+esc(p.Fashion)+'</td><td>'+esc(p.category_name)+'</td><td>'+esc(p.supplier)+'</td><td>'+money(p.costPrice)+'</td><td>'+p.markupPercent+'%</td><td><strong>'+money(p.price_ugx)+'</strong></td><td>'+esc(p.sourceId||"—")+'</td><td>'+(p._duplicate?"Duplicate":"Draft")+'</td></tr>').join("");
  const valid=previewRows.filter(p=>!p._duplicate).length;
  $("importProducts").disabled=valid===0;
  $("importMessage").textContent=previewRows.length+" rows previewed; "+valid+" new, "+(previewRows.length-valid)+" duplicate source IDs.";
 }catch(err){$("importMessage").textContent="Preview error: "+err.message;$("importProducts").disabled=true;}
});
$("importProducts").addEventListener("click",()=>{
 const existing=read(KEYS.products,[]),known=new Set(existing.map(p=>p.sourceId).filter(Boolean));
 const fresh=previewRows.filter(p=>!p._duplicate&&(!p.sourceId||!known.has(p.sourceId))).map(({_duplicate,...p})=>p);
 write(KEYS.products,[...existing,...fresh]);$("importMessage").textContent="Imported "+fresh.length+" new products to this browser's Demo Catalogue. All are Draft; duplicates were skipped.";
 $("importProducts").disabled=true;renderStaged();
});
function renderStaged(){
 const list=read(KEYS.products,[]);importedCache=list;
 if(!list.length){$("stagedProducts").innerHTML='<p class="admin-muted">No imported products yet.</p>';return;}
 $("stagedProducts").innerHTML=list.map(p=>'<div class="staged-item"><div><strong>'+esc(p.Fashion)+'</strong><small>'+esc(p.category_name||categories.find(c=>c.id===p.category_id)?.name||"Category")+' · '+money(p.price_ugx)+' · Source: '+esc(p.sourceId||"—")+'</small></div><select data-stage-id="'+esc(p["Founders Sample Products"])+'"><option value="draft" '+(p.Active!=="active"?"selected":"")+'>Draft</option><option value="active" '+(p.Active==="active"?"selected":"")+'>Active</option></select></div>').join("");
 $("stagedProducts").querySelectorAll("select").forEach(s=>s.addEventListener("change",()=>{
  const all=read(KEYS.products,[]),p=all.find(x=>x["Founders Sample Products"]===s.dataset.stageId);if(p){p.Active=s.value;write(KEYS.products,all);}
 }));
}
})();