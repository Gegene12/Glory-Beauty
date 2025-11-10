// ======================
// LOADING SCREEN
// ======================
// Hide loading screen after page loads
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1500); // 1.5 second delay for effect
});

// ======================
// CUSTOM CURSOR
// ======================
const cursor = document.querySelector(".cursor");
const cursorFollower = document.querySelector(".cursor-follower");

// Track mouse movement
document.addEventListener("mousemove", (e) => {
  // Main cursor follows immediately
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  // Follower cursor has delay for smooth effect
  setTimeout(() => {
    cursorFollower.style.left = e.clientX - 10 + "px";
    cursorFollower.style.top = e.clientY - 10 + "px";
  }, 100);
});

// ======================
// MOBILE MENU TOGGLE
// ======================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// ======================
// HEADER SCROLL EFFECT
// ======================
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  const scrollTop = document.getElementById("scrollTop");

  // Add shadow to header when scrolled
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  // Show/hide scroll to top button
  if (window.scrollY > 500) {
    scrollTop.classList.add("visible");
  } else {
    scrollTop.classList.remove("visible");
  }
});

// ======================
// SHOPPING CART SYSTEM
// ======================
let cart = [];
let cartTotal = 0;

// Toggle cart sidebar
function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  cartSidebar.classList.toggle("active");
}

// Cart icon click event
document.getElementById("cartIcon").addEventListener("click", toggleCart);

// Add item to cart
function addToCart(productName, price) {
  // Check if item already exists
  const existingItem = cart.find((item) => item.name === productName);

  if (existingItem) {
    existingItem.quantity++; // Increase quantity if exists
  } else {
    // Add new item to cart
    cart.push({
      name: productName,
      price: price,
      quantity: 1,
      image: `https://picsum.photos/seed/${productName}/80/80`,
    });
  }

  updateCart();
  showNotification("Product added to cart!");
}

// Update cart display
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotalElement = document.getElementById("cartTotal");

  // Clear current cart display
  cartItems.innerHTML = "";
  cartTotal = 0;
  let totalItems = 0;

  // Display each cart item
  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity('${
                      item.name
                    }', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${
                      item.name
                    }', 1)">+</button>
                </div>
            </div>
        `;
    cartItems.appendChild(cartItem);

    // Calculate totals
    cartTotal += item.price * item.quantity;
    totalItems += item.quantity;
  });

  // Update display elements
  cartCount.textContent = totalItems;
  cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
}

// Update item quantity
function updateQuantity(productName, change) {
  const item = cart.find((item) => item.name === productName);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      // Remove item if quantity is 0
      cart = cart.filter((item) => item.name !== productName);
    }
    updateCart();
  }
}

// ======================
// QUICK VIEW MODAL
// ======================
let currentModalProduct = null;

// Open quick view modal
function openQuickView(productName, price) {
  const modal = document.getElementById("quickViewModal");

  // Set modal content
  document.getElementById("modalTitle").textContent = productName;
  document.getElementById("modalPrice").textContent = `$${price.toFixed(2)}`;
  document.getElementById(
    "modalImage"
  ).src = `https://picsum.photos/seed/${productName}/400/400`;

  // Store current product for cart
  currentModalProduct = { name: productName, price: price };

  modal.classList.add("active");
}

// Close quick view modal
function closeQuickView() {
  document.getElementById("quickViewModal").classList.remove("active");
}

// Add to cart from modal
function addToCartFromModal() {
  if (currentModalProduct) {
    addToCart(currentModalProduct.name, currentModalProduct.price);
    closeQuickView();
  }
}

// Close modal when clicking outside
document.getElementById("quickViewModal").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) {
    closeQuickView();
  }
});

// ======================
// NEWSLETTER SUBSCRIPTION
// ======================
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;

  // Show success notification
  showNotification(
    "Thank you for subscribing! Check your email for exclusive offers."
  );

  // Reset form
  e.target.reset();
}

// ======================
// NOTIFICATION SYSTEM
// ======================
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--gradient-rose);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: var(--shadow-hover);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add slide animations to page
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ======================
// SCROLL TO TOP
// ======================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================
// SMOOTH SCROLLING
// ======================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Close mobile menu if open
      navMenu.classList.remove("active");
    }
  });
});

// ======================
// INTERSECTION OBSERVER
// ======================
// For fade-in animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// ======================
// SHADE SELECTOR
// ======================
// Handle shade selection in modal
document.querySelectorAll(".shade").forEach((shade) => {
  shade.addEventListener("click", function () {
    // Remove selected class from all shades
    document
      .querySelectorAll(".shade")
      .forEach((s) => s.classList.remove("selected"));
    // Add selected class to clicked shade
    this.classList.add("selected");
  });
});

// ======================
// INITIALIZATION
// ======================
// Initialize cart on page load
updateCart();
