const products = [
  {id:1,name:"Everyday Sneakers",category:"Fashion",price:28500,icon:"👟"},
  {id:2,name:"Classic Wristwatch",category:"Accessories",price:18000,icon:"⌚"},
  {id:3,name:"Wireless Headphones",category:"Tech",price:32000,icon:"🎧"},
  {id:4,name:"Everyday Backpack",category:"Accessories",price:22000,icon:"🎒"},
  {id:5,name:"Streetwear Hoodie",category:"Fashion",price:24500,icon:"🧥"},
  {id:6,name:"Smart Desk Lamp",category:"Tech",price:15000,icon:"💡"}
];
let cart=[];
let activeCategory="All";
const grid=document.getElementById("productGrid");
const search=document.getElementById("searchInput");
const money=n=>"₦"+n.toLocaleString("en-NG");
function renderProducts(){
  const term=search.value.toLowerCase();
  const visible=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&p.name.toLowerCase().includes(term));
  grid.innerHTML=visible.length?visible.map(p=>`<article class="product-card"><div class="product-image" role="img" aria-label="${p.name}">${p.icon}</div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">Add to cart</button></div></div></article>`).join(""):'<p>No products found. Try another search.</p>';
}
function addToCart(id){const item=products.find(p=>p.id===id);const existing=cart.find(p=>p.id===id);if(existing)existing.qty++;else cart.push({...item,qty:1});renderCart();}
function renderCart(){document.getElementById("cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><span>${p.name} × ${p.qty}</span><strong>${money(p.price*p.qty)}</strong></div>`).join(""):'<p class="empty-cart">Your cart is empty.</p>';document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
search.addEventListener("input",renderProducts);
const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
