const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Audio",
    price: 79.99,
    icon: "🎧",
    description: "Active noise cancellation with 30-hour battery life.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Workspace",
    price: 94.50,
    icon: "⌨️",
    description: "Compact tactile switches with warm white backlight.",
  },
  {
    id: 3,
    name: "Ergonomic Mouse",
    category: "Accessories",
    price: 39.00,
    icon: "🖱️",
    description: "Multi-device Bluetooth mouse for all-day comfort.",
  },
  {
    id: 4,
    name: "USB-C Multiport Hub",
    category: "Accessories",
    price: 44.99,
    icon: "🔌",
    description: "4K HDMI, 3× USB 3.0, and 100W pass-through charging.",
  },
  {
    id: 5,
    name: "Desk Lamp Pro",
    category: "Workspace",
    price: 52.00,
    icon: "💡",
    description: "Adjustable color temperature LED bar with dimmer.",
  },
  {
    id: 6,
    name: "Portable Speaker",
    category: "Audio",
    price: 59.99,
    icon: "🔊",
    description: "Rich stereo sound in a water-resistant compact body.",
  },
];

let activeCategory = "All";
let cart = [];

const productGrid = document.getElementById("product-grid");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const summaryCountEl = document.getElementById("summary-count");
const summaryTotalEl = document.getElementById("summary-total");
const checkoutBtn = document.getElementById("checkout-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const openCartBtn = document.getElementById("open-cart-btn");
const catButtons = document.querySelectorAll(".cat-btn");

const checkoutModal = document.getElementById("checkout-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const confirmOrderBtn = document.getElementById("confirm-order-btn");

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderProducts() {
  productGrid.textContent = "";

  const visibleProducts =
    activeCategory === "All"
      ? products
      : products.filter((item) => item.category === activeCategory);

  visibleProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const emoji = document.createElement("div");
    emoji.className = "product-emoji";
    emoji.textContent = product.icon;

    const cat = document.createElement("span");
    cat.className = "product-cat";
    cat.textContent = product.category;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const desc = document.createElement("p");
    desc.className = "product-desc";
    desc.textContent = product.description;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatCurrency(product.price);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-to-cart-btn";
    addBtn.dataset.id = String(product.id);
    addBtn.textContent = "Add to Cart";

    bottom.appendChild(price);
    bottom.appendChild(addBtn);

    card.appendChild(emoji);
    card.appendChild(cat);
    card.appendChild(name);
    card.appendChild(desc);
    card.appendChild(bottom);
    productGrid.appendChild(card);
  });
}

function renderCart() {
  cartItemsEl.textContent = "";

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "cart-empty";
    empty.textContent = "Your cart is empty.";
    cartItemsEl.appendChild(empty);
  } else {
    cart.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "cart-item";

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const name = document.createElement("div");
      name.className = "cart-item-name";
      name.textContent = entry.name;

      const price = document.createElement("div");
      price.className = "cart-item-price";
      price.textContent = `${formatCurrency(entry.price)} × ${entry.qty}`;

      info.appendChild(name);
      info.appendChild(price);

      const qtyControls = document.createElement("div");
      qtyControls.className = "qty-controls";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn";
      decBtn.dataset.action = "dec";
      decBtn.dataset.id = String(entry.id);
      decBtn.textContent = "-";

      const qtyLabel = document.createElement("span");
      qtyLabel.textContent = String(entry.qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn";
      incBtn.dataset.action = "inc";
      incBtn.dataset.id = String(entry.id);
      incBtn.textContent = "+";

      qtyControls.appendChild(decBtn);
      qtyControls.appendChild(qtyLabel);
      qtyControls.appendChild(incBtn);

      li.appendChild(info);
      li.appendChild(qtyControls);
      cartItemsEl.appendChild(li);
    });
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = String(totalItems);
  summaryCountEl.textContent = String(totalItems);
  summaryTotalEl.textContent = formatCurrency(totalPrice);
  checkoutBtn.disabled = cart.length === 0;
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
    });
  }
  renderCart();
}

function openCheckoutModal() {
  modalBody.textContent = "";
  confirmOrderBtn.classList.remove("hidden");

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "modal-item-row";

    const label = document.createElement("span");
    label.textContent = `${item.name} (×${item.qty})`;

    const subtotal = document.createElement("span");
    subtotal.textContent = formatCurrency(item.price * item.qty);

    row.appendChild(label);
    row.appendChild(subtotal);
    modalBody.appendChild(row);
  });

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalRow = document.createElement("div");
  totalRow.className = "modal-total-row";

  const totalLabel = document.createElement("span");
  totalLabel.textContent = "Order Total";

  const totalVal = document.createElement("span");
  totalVal.textContent = formatCurrency(totalPrice);

  totalRow.appendChild(totalLabel);
  totalRow.appendChild(totalVal);
  modalBody.appendChild(totalRow);

  checkoutModal.classList.remove("hidden");
}

function closeCheckoutModal() {
  checkoutModal.classList.add("hidden");
}

// Event Listeners
productGrid.addEventListener("click", (event) => {
  const btn = event.target.closest(".add-to-cart-btn");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
});

cartItemsEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".qty-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  if (action === "inc") {
    item.qty += 1;
  } else if (action === "dec") {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart = cart.filter((entry) => entry.id !== id);
    }
  }
  renderCart();
});

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    catButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderProducts();
  });
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  renderCart();
});

openCartBtn.addEventListener("click", () => {
  document.querySelector(".cart-panel").scrollIntoView({ behavior: "smooth" });
});

checkoutBtn.addEventListener("click", openCheckoutModal);
closeModalBtn.addEventListener("click", closeCheckoutModal);
cancelModalBtn.addEventListener("click", closeCheckoutModal);

confirmOrderBtn.addEventListener("click", () => {
  modalBody.textContent = "";
  const msg = document.createElement("div");
  msg.className = "order-success";
  msg.textContent = "Demo order confirmed! Thank you for shopping with TechNest.";
  modalBody.appendChild(msg);
  confirmOrderBtn.classList.add("hidden");
  cart = [];
  renderCart();
});

checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) {
    closeCheckoutModal();
  }
});

// Initial Render
renderProducts();
renderCart();
