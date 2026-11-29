// 1. Blank Products (For Customization)
const blankProducts = [
  { id: 0, name: "Basic Cotton T-Shirt", category: "Basic T-Shirts", type: "tshirt", price: 499 },
  { id: 1, name: "Oversized Street Tee", category: "Oversized T-Shirts", type: "tshirt", price: 799 },
  { id: 2, name: "Everyday Fleece Hoodie", category: "Basic Hoodies", type: "hoodie", price: 1199 },
  { id: 3, name: "Heavyweight Premium Hoodie", category: "Premium Hoodies", type: "hoodie", price: 1599 }
];

// 2. Ready-Made Products (With Your 4 Product Images)
// 2. Ready-Made Products (With Your 4 PNG Product Images)
const readyMadeProducts = [
  { id: 101, name: "Velour Urban Street Back-Print Tee", type: "T-Shirt", color: "Orange", price: 799, image: "urban-orange-tee.png" },
  { id: 102, name: "Velour Minimalist Floral Stripe Tee", type: "T-Shirt", color: "White", price: 699, image: "minimal-white-tee.png" },
  { id: 103, name: "Velour Cyber Sigil Oversized Hoodie", type: "Hoodie", color: "Black", price: 1499, image: "cyber-black-hoodie.png" },
  { id: 104, name: "Velour Sunset Orange Varsity Hoodie", type: "Hoodie", color: "Orange & White", price: 1799, image: "sunset-varsity-jacket.png" }
];


let selectedProduct = blankProducts[0];
let selectedColorName = "White";
let selectedSide = "Front";

let cart = JSON.parse(localStorage.getItem("velour_cart")) || [];
let orders = JSON.parse(localStorage.getItem("velour_orders")) || [];
const ADMIN_PASSWORD = "velour2026"; // Change this to any universal password you want
let isAdminUnlocked = sessionStorage.getItem("velour_admin_unlocked") === "true";


// 3. Page Navigation
function openPage(pageId) {
  document.querySelectorAll(".page").forEach(sec => sec.classList.add("hidden"));
  const target = document.getElementById(pageId);
  if (target) target.classList.remove("hidden");

  if (pageId === "cart") showCart();

  if (pageId === "admin") {
    if (isAdminUnlocked) {
      document.getElementById("admin-login-box").classList.add("hidden");
      document.getElementById("admin-content").classList.remove("hidden");
      showAdminOrders();
    } else {
      document.getElementById("admin-login-box").classList.remove("hidden");
      document.getElementById("admin-content").classList.add("hidden");
    }
  }
}

function unlockAdmin() {
  const entered = document.getElementById("admin-pass-input").value;
  if (entered === ADMIN_PASSWORD) {
    isAdminUnlocked = true;
    sessionStorage.setItem("velour_admin_unlocked", "true");
    document.getElementById("admin-pass-input").value = "";
    document.getElementById("admin-login-box").classList.add("hidden");
    document.getElementById("admin-content").classList.remove("hidden");
    showAdminOrders();
  } else {
    alert("Incorrect Admin Password!");
  }
}

function lockAdmin() {
  isAdminUnlocked = false;
  sessionStorage.removeItem("velour_admin_unlocked");
  openPage("admin");
}


// 4. Render Ready-Made Shop Products
function displayReadyMade(list, elementId) {
  const container = document.getElementById(elementId);
  container.innerHTML = list.map(item => `
    <div class="card">
      <div class="ready-photo-box">
        <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<strong>${item.name}</strong>';" />
      </div>
      <small>Ready-Made ${item.type} • ${item.color}</small>
      <h3>${item.name}</h3>
      <p style="font-weight:bold; margin:8px 0;">₹${item.price}</p>
      <div class="row">
        <select id="ready-size-${item.id}-${elementId}" style="padding:8px; border-radius:8px; border:1px solid #ccc; width:auto;">
          <option>S</option><option selected>M</option><option>L</option><option>XL</option>
        </select>
        <button class="btn-orange" style="flex:1;" onclick="buyReadyMade(${item.id}, '${elementId}')">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function filterReadyMade(type) {
  if (type === "All") {
    displayReadyMade(readyMadeProducts, "readymade-grid");
  } else {
    displayReadyMade(readyMadeProducts.filter(p => p.type === type), "readymade-grid");
  }
}

function buyReadyMade(id, elementId) {
  const item = readyMadeProducts.find(p => p.id === id);
  const sizeDropdown = document.getElementById(`ready-size-${id}-${elementId}`);
  const chosenSize = sizeDropdown ? sizeDropdown.value : "M";

  cart.push({
    name: item.name,
    price: Number(item.price),
    color: item.color,
    size: chosenSize,
    details: "Ready-Made Official Edition"
  });

  saveCartAndOpen();
}

// 5. Render Blank Products for Customization
function displayProducts(list, elementId) {
  const container = document.getElementById(elementId);
  container.innerHTML = list.map(item => `
    <div class="card">
      <div>
        <small>${item.category}</small>
        <h3>${item.name}</h3>
        <p style="font-size:13px; color:#555;">Sizes: XS, S, M, L, XL, XXL</p>
        <p style="font-weight:bold; margin:10px 0;">₹${item.price}</p>
      </div>
      <button class="btn-black" onclick="startCustomizing(${item.id})">Customize Now</button>
    </div>
  `).join("");
}

function filterCategory(cat) {
  if (cat === "All") {
    displayProducts(blankProducts, "catalog-products");
  } else {
    displayProducts(blankProducts.filter(p => p.category === cat), "catalog-products");
  }
}

// Load initial products on startup
displayReadyMade(readyMadeProducts, "home-readymade");
displayReadyMade(readyMadeProducts, "readymade-grid");
displayProducts(blankProducts, "home-products");
displayProducts(blankProducts, "catalog-products");
document.getElementById("cart-count").innerText = cart.length;

// 6. Interactive Design Studio Functions
function startCustomizing(id) {
  selectedProduct = blankProducts.find(p => p.id === id) || blankProducts[0];
  document.getElementById("selected-name").innerText = selectedProduct.name;
  document.getElementById("selected-price").innerText = selectedProduct.price;

  const box = document.getElementById("garment-box");
  if (selectedProduct.type === "hoodie") {
    box.classList.add("hoodie-shape");
  } else {
    box.classList.remove("hoodie-shape");
  }

  openPage("studio");
}


function updatePreview() {
  const text = document.getElementById("text-input").value;
  const font = document.getElementById("font-select").value;
  const color = document.getElementById("text-color").value;
  const textSize = document.getElementById("text-size").value;
  const rotate = document.getElementById("rotate-range").value;
  const logoSize = document.getElementById("logo-size").value;
  const posY = document.getElementById("pos-y").value;

  document.getElementById("text-size-val").innerText = textSize;
  document.getElementById("rotate-val").innerText = rotate;
  document.getElementById("logo-size-val").innerText = logoSize;

  const previewText = document.getElementById("preview-text");
  previewText.innerText = text || "VELOUR";
  previewText.style.fontFamily = font;
  previewText.style.color = color;
  previewText.style.fontSize = textSize + "px";

  document.getElementById("preview-logo").style.width = logoSize + "px";
  document.getElementById("movable-design").style.transform = `translateY(${posY}px) rotate(${rotate}deg)`;
}

function applyBadge(badgeText) {
  document.getElementById("text-input").value = badgeText;
  updatePreview();
}

function uploadLogo(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = document.getElementById("preview-logo");
    img.src = e.target.result;
    img.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}


function changeShirtColor(hex, name) {
  selectedColorName = name;
  document.getElementById("garment-box").style.backgroundColor = hex;
}

function setSide(side) {
  selectedSide = side;
  document.getElementById("side-badge").innerText = side.toUpperCase();
  document.getElementById("front-btn").classList.toggle("active", side === "Front");
  document.getElementById("back-btn").classList.toggle("active", side === "Back");
}

function resetDesign() {
  document.getElementById("text-input").value = "";
  document.getElementById("logo-upload").value = "";
  document.getElementById("text-size").value = 22;
  document.getElementById("rotate-range").value = 0;
  document.getElementById("logo-size").value = 80;
  document.getElementById("pos-y").value = 0;
  document.getElementById("preview-logo").src = "";
  document.getElementById("preview-logo").classList.add("hidden");
  updatePreview();
}


// 7. Shopping Cart & Checkout
function addCustomToCart() {
  const customText = document.getElementById("text-input").value || "Custom Logo/Design";
  const textSize = document.getElementById("text-size").value;

  cart.push({
    name: selectedProduct.name + " (Custom)",
    price: Number(selectedProduct.price),
    color: selectedColorName,
    size: document.getElementById("size-input").value,
    details: `${selectedSide} Print: "${customText}" (${textSize}px)`
  });

  saveCartAndOpen();
}

function saveCartAndOpen() {
  localStorage.setItem("velour_cart", JSON.stringify(cart));
  document.getElementById("cart-count").innerText = cart.length;
  alert("Added to Cart!");
  openPage("cart");
}

function showCart() {
  const list = document.getElementById("cart-list");
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("total-price").innerText = "0";
    return;
  }

  list.innerHTML = cart.map((item, index) => {
    total += Number(item.price);
    return `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong> — Size: ${item.size}, Color: ${item.color}
          <p style="font-size:13px; color:#555;">Design: ${item.details}</p>
        </div>
        <div>
          <strong>₹${item.price}</strong>
          <button class="btn-black" style="margin-left:10px;" onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("total-price").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("velour_cart", JSON.stringify(cart));
  document.getElementById("cart-count").innerText = cart.length;
  showCart();
}

function placeOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const orderTotal = cart.reduce((sum, item) => sum + (Number(item.price) || 499), 0);

  const newOrder = {
    id: "VLR-" + Math.floor(1000 + Math.random() * 9000),
    customer: document.getElementById("buyer-name").value,
    phone: document.getElementById("buyer-phone").value,
    address: document.getElementById("buyer-address").value,
    items: [...cart],
    total: orderTotal,
    status: "Processing"
  };

  orders.unshift(newOrder);
  localStorage.setItem("velour_orders", JSON.stringify(orders));

  cart = [];
  localStorage.setItem("velour_cart", JSON.stringify(cart));
  document.getElementById("cart-count").innerText = "0";

  alert("Order Placed Successfully! Order ID: " + newOrder.id);
  openPage("home");
}

function showAdminOrders() {
  const box = document.getElementById("admin-orders");
  if (orders.length === 0) {
    box.innerHTML = "<p>No orders placed yet.</p>";
    return;
  }

  box.innerHTML = orders.map((o, idx) => `
    <div class="order-box">
      <div>
        <strong>${o.id}</strong> — ${o.customer} • 📞 ${o.phone || "N/A"}
        <p style="font-size:13px; color:#555; margin-top:4px;">Address: ${o.address}</p>
        <p style="font-size:13px; color:#555; margin-top:4px;">
          Items (${o.items.length}): ${o.items.map(i => `${i.name} [${i.size}, ${i.color}]`).join(", ")}
        </p>
        <p style="font-size:15px; font-weight:800; color:#ff5500; margin-top:4px;">
          Total: ₹${o.total}
        </p>
      </div>
      <select onchange="changeStatus(${idx}, this.value)" style="padding:8px 12px; border-radius:8px; font-weight:bold;">
        <option ${o.status === "Processing" ? "selected" : ""}>Processing</option>
        <option ${o.status === "Printed" ? "selected" : ""}>Printed</option>
        <option ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
        <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
      </select>
    </div>
  `).join("");
}

function changeStatus(index, newStatus) {
orders[index].status = newStatus;
localStorage.setItem("velour_orders", JSON.stringify(orders));
}