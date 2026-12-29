const products = [
  {id:1,name:"Everyday Sneakers",category:"Fashion",price:28500,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",tag:"EVERYDAY PICK"},
  {id:2,name:"Classic Wristwatch",category:"Accessories",price:18000,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",tag:"TIMELESS"},
  {id:3,name:"Wireless Headphones",category:"Tech",price:32000,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",tag:"GOOD SOUND"},
  {id:4,name:"Everyday Backpack",category:"Accessories",price:22000,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",tag:"ON THE GO"},
  {id:5,name:"Streetwear Hoodie",category:"Fashion",price:24500,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",tag:"COMFORT CLUB"},
  {id:6,name:"Smart Desk Lamp",category:"Tech",price:15000,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",tag:"DESK UPGRADE"}
];

let cart = [];
let activeCategory = "All";
const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");
const panel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
const money = amount => "₦" + amount.toLocaleString("en-NG");

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(product =>
    (activeCategory === "All" || product.category === activeCategory) &&
    (product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term))
  );
  document.getElementById("resultsCount").textContent = String(visible.length).padStart(2,"0") + " FINDS";
  if (!visible.length) {
    grid.innerHTML = '<div class="no-results"><strong>No finds just yet.</strong><p>Try a different search or category.</p></div>';
    return;
  }
  grid.innerHTML = visible.map(product =>
    '<article class="product-card">' +
      '<div class="product-image-wrap">' +
        '<img class="product-image" src="' + product.image + '" alt="' + product.name + '" loading="lazy" onerror="this.style.display=\'none\'">' +
        '<span class="product-tag">' + product.tag + '</span>' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="product-meta"><span>' + product.category + '</span><span>WONXER EDIT</span></div>' +
        '<h3>' + product.name + '</h3>' +
        '<div class="product-bottom"><span class="price">' + money(product.price) + '</span>' +
        '<button class="add-button" data-add="' + product.id + '">＋ Add to bag</button></div>' +
      '</div>' +
    '</article>'
  ).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({...product,qty:1});
  renderCart();
  showToast(product.name + " added to your bag");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === Number(id));
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(product => product.id !== Number(id));
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(product => product.id !== Number(id));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.qty,0);
  const total = cart.reduce((sum,item) => sum + item.price * item.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = "(" + count + ")";
  document.getElementById("cartTotal").textContent = money(total);
  const items = document.getElementById("cartItems");
  if (!cart.length) {
    items.innerHTML = '<div class="empty-cart"><span>✳</span><h3>Your bag is taking a nap.</h3><p>Add something lovely to get started.</p><button class="button button-dark" id="continueShopping">Explore products</button></div>';
    return;
  }
  items.innerHTML = cart.map(item =>
    '<div class="cart-line"><div><div class="cart-product-name">' + item.name + '</div>' +
      '<div class="cart-line-meta">' + money(item.price) + ' each</div>' +
      '<div class="quantity-controls"><button data-quantity="-1" data-id="' + item.id + '" aria-label="Decrease quantity">−</button>' +
      '<span>' + item.qty + '</span><button data-quantity="1" data-id="' + item.id + '" aria-label="Increase quantity">＋</button>' +
      '<button class="remove-button" data-remove="' + item.id + '">Remove</button></div></div>' +
      '<strong class="cart-product-price">' + money(item.price * item.qty) + '</strong></div>'
  ).join("");
}

function openCart() {
  panel.classList.add("open");
  overlay.classList.add("show");
  panel.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  panel.classList.remove("open");
  overlay.classList.remove("show");
  panel.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}

document.getElementById("filters").addEventListener("click",event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(filter => filter.classList.toggle("active",filter === button));
  renderProducts();
});
search.addEventListener("input",renderProducts);
grid.addEventListener("click",event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.id,Number(quantityButton.dataset.quantity));
  if (removeButton) removeFromCart(removeButton.dataset.remove);
  if (event.target.closest("#continueShopping")) closeCart();
});
document.getElementById("checkoutButton").addEventListener("click",() => {
  showToast("Demo checkout only — no orders or payments are connected.");
});
document.getElementById("menuButton").addEventListener("click",() => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  document.getElementById("menuButton").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click",() => {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuButton").setAttribute("aria-expanded","false");
}));
document.addEventListener("keydown",event => {
  if (event.key === "Escape") closeCart();
  if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
