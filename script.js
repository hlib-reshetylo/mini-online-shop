const products = [
  {
    id: 1,
    name: "Schreibtisch Basic",
    category: "Möbel",
    price: 149,
    description: "Ein schlichter Schreibtisch für Studium, Homeoffice und Alltag.",
  },
  {
    id: 2,
    name: "Höhenverstellbarer Schreibtisch",
    category: "Möbel",
    price: 399,
    description: "Flexibler Schreibtisch für Arbeiten im Sitzen und Stehen.",
  },
  {
    id: 3,
    name: "Ergonomischer Bürostuhl",
    category: "Möbel",
    price: 229,
    description: "Bequemer Stuhl mit verstellbarer Rückenlehne und Armlehnen.",
  },
  {
    id: 4,
    name: "Regalmodul Oak",
    category: "Möbel",
    price: 119,
    description: "Kompaktes Regal für Bücher, Ordner und Arbeitsmaterialien.",
  },
  {
    id: 5,
    name: "Monitor 27 Zoll",
    category: "Technik",
    price: 199,
    description: "Großer Bildschirm für Arbeit, Programmierung und Design.",
  },
  {
    id: 6,
    name: "Webcam HD",
    category: "Technik",
    price: 59,
    description: "Kompakte Webcam für Online-Meetings und Videokonferenzen.",
  },
  {
    id: 7,
    name: "USB-C Hub",
    category: "Technik",
    price: 45,
    description: "Praktischer Adapter mit mehreren Anschlüssen für Laptop und PC.",
  },
  {
    id: 8,
    name: "Noise-Cancelling Kopfhörer",
    category: "Technik",
    price: 129,
    description: "Kopfhörer für konzentriertes Arbeiten und ruhige Lernphasen.",
  },
  {
    id: 9,
    name: "Mechanische Tastatur",
    category: "Technik",
    price: 89,
    description: "Kompakte Tastatur mit angenehmem Schreibgefühl.",
  },
  {
    id: 10,
    name: "Kabellose Maus",
    category: "Technik",
    price: 34,
    description: "Leichte Maus für den täglichen Einsatz am Arbeitsplatz.",
  },
  {
    id: 11,
    name: "Laptopständer",
    category: "Zubehör",
    price: 39,
    description: "Ständer für eine bessere Haltung beim Arbeiten am Laptop.",
  },
  {
    id: 12,
    name: "Monitorhalterung",
    category: "Zubehör",
    price: 79,
    description: "Flexible Halterung für mehr Platz auf dem Schreibtisch.",
  },
  {
    id: 13,
    name: "Mauspad XXL",
    category: "Zubehör",
    price: 24,
    description: "Großes Mauspad für Tastatur, Maus und komfortables Arbeiten.",
  },
  {
    id: 14,
    name: "Laptop Sleeve",
    category: "Zubehör",
    price: 29,
    description: "Schützende Hülle für Laptop, Uni und Büro.",
  },
  {
    id: 15,
    name: "Tablet-Ständer",
    category: "Zubehör",
    price: 27,
    description: "Praktischer Ständer für Tablet, Notizen und Video-Calls.",
  },
  {
    id: 16,
    name: "LED Schreibtischlampe",
    category: "Beleuchtung",
    price: 49,
    description: "Moderne Lampe mit mehreren Helligkeitsstufen.",
  },
  {
    id: 17,
    name: "Minimalistische Tischlampe",
    category: "Beleuchtung",
    price: 69,
    description: "Elegante Lampe für eine ruhige und moderne Arbeitsumgebung.",
  },
  {
    id: 18,
    name: "Stehlampe Studio",
    category: "Beleuchtung",
    price: 139,
    description: "Große Lampe für Büro, Homeoffice und Leseecke.",
  },
  {
    id: 19,
    name: "Monitor Light Bar",
    category: "Beleuchtung",
    price: 55,
    description: "Platzsparende Beleuchtung direkt über dem Monitor.",
  },
  {
    id: 20,
    name: "Kabel Organizer",
    category: "Organisation",
    price: 15,
    description: "Kleine Lösung für saubere Kabel und mehr Ordnung.",
  },
  {
    id: 21,
    name: "Schreibtisch Organizer",
    category: "Organisation",
    price: 32,
    description: "Organizer für Stifte, Notizen und kleine Arbeitsmaterialien.",
  },
  {
    id: 22,
    name: "Dokumentenablage",
    category: "Organisation",
    price: 26,
    description: "Ablage für Dokumente, Briefe und wichtige Unterlagen.",
  },
  {
    id: 23,
    name: "Notizbuch Set",
    category: "Organisation",
    price: 18,
    description: "Set aus Notizbüchern für Planung, Studium und Projekte.",
  },
  {
    id: 24,
    name: "Whiteboard Kompakt",
    category: "Organisation",
    price: 44,
    description: "Kleines Whiteboard für Ideen, To-dos und Projektplanung.",
  },
  {
    id: 25,
    name: "Aufbewahrungsbox",
    category: "Organisation",
    price: 22,
    description: "Box für Zubehör, Kabel und kleine Gegenstände.",
  },
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const headerSearchInput = document.getElementById("headerSearchInput");
const headerSearchForm = document.getElementById("headerSearchForm");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const cartCount = document.getElementById("cartCount");
const categoryLinks = document.querySelectorAll(".category-strip a");

const openCartButton = document.getElementById("openCartButton");
const closeCartButton = document.getElementById("closeCartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cartItems = [];

function getProductSvg(category) {
  if (category === "Möbel") {
    return `
      <svg class="product-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="22" width="84" height="76" rx="18" fill="#ffffff"/>
        <path d="M28 63 H92" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M38 63 V92" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M82 63 V92" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M45 44 H75" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `;
  }

  if (category === "Technik") {
    return `
      <svg class="product-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="22" width="84" height="76" rx="18" fill="#ffffff"/>
        <rect x="34" y="36" width="52" height="34" rx="5" fill="#eff6ff" stroke="#111827" stroke-width="5"/>
        <path d="M51 84 H69" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 70 V84" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <circle cx="82" cy="34" r="5" fill="#f97316"/>
      </svg>
    `;
  }

  if (category === "Zubehör") {
    return `
      <svg class="product-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="22" width="84" height="76" rx="18" fill="#ffffff"/>
        <path d="M38 42 H82" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M38 58 H82" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M38 74 H68" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <circle cx="30" cy="42" r="3" fill="#f97316"/>
        <circle cx="30" cy="58" r="3" fill="#f97316"/>
        <circle cx="30" cy="74" r="3" fill="#f97316"/>
      </svg>
    `;
  }

  if (category === "Beleuchtung") {
    return `
      <svg class="product-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="22" width="84" height="76" rx="18" fill="#ffffff"/>
        <path d="M60 30 L42 58 H78 L60 30 Z" fill="#fff7ed" stroke="#111827" stroke-width="5" stroke-linejoin="round"/>
        <path d="M60 58 V88" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <path d="M45 88 H75" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
        <circle cx="79" cy="35" r="5" fill="#f97316"/>
      </svg>
    `;
  }

  return `
    <svg class="product-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="18" y="22" width="84" height="76" rx="18" fill="#ffffff"/>
      <rect x="38" y="36" width="44" height="50" rx="7" fill="#fff7ed" stroke="#111827" stroke-width="5"/>
      <path d="M48 52 H72" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 68 H72" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
      <circle cx="82" cy="36" r="5" fill="#f97316"/>
    </svg>
  `;
}

function updateCart() {
  cartCount.textContent = cartItems.length;

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty">Ihr Warenkorb ist leer.</p>';
    cartTotal.textContent = "0 €";
    return;
  }

  cartItemsContainer.innerHTML = "";

  cartItems.forEach(function (item, index) {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <div>
        <h3>${item.name}</h3>
        <p>${item.category}</p>
      </div>

      <div class="cart-item-side">
        <strong>${item.price} €</strong>
        <button type="button" class="remove-cart-item" data-index="${index}">
          Entfernen
        </button>
      </div>
    `;

    cartItemsContainer.appendChild(cartItem);
  });

  const removeButtons = document.querySelectorAll(".remove-cart-item");

  removeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const index = Number(button.dataset.index);
      cartItems.splice(index, 1);
      updateCart();
    });
  });

  const total = cartItems.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  cartTotal.textContent = total + " €";
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortSelect.value;

  let filteredProducts = products.filter(function (product) {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "Alle" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (selectedSort === "priceLow") {
    filteredProducts.sort(function (a, b) {
      return a.price - b.price;
    });
  }

  if (selectedSort === "priceHigh") {
    filteredProducts.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  productList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productList.innerHTML =
      '<p class="empty-message">Keine Produkte gefunden.</p>';
    return;
  }

  filteredProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        ${getProductSvg(product.category)}
      </div>

      <div class="product-info">
        <p class="category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="description">${product.description}</p>
        <p class="price">${product.price} €</p>
        <button type="button" data-id="${product.id}">
          In den Warenkorb
        </button>
      </div>
    `;

    productList.appendChild(card);
  });

  const buttons = document.querySelectorAll(".product-card button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const productId = Number(button.dataset.id);
      const selectedProduct = products.find(function (product) {
        return product.id === productId;
      });

      if (!selectedProduct) {
        return;
      }

      cartItems.push(selectedProduct);
      updateCart();
      openCart();
    });
  });
}

searchInput.addEventListener("input", function () {
  headerSearchInput.value = searchInput.value;
  renderProducts();
});

headerSearchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  searchInput.value = headerSearchInput.value;
  renderProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
});

headerSearchInput.addEventListener("input", function () {
  searchInput.value = headerSearchInput.value;
  renderProducts();
});

categoryFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

categoryLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const selectedCategory = link.dataset.category;
    categoryFilter.value = selectedCategory;
    renderProducts();
  });
});

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

renderProducts();
updateCart();