function dessertPhoto(query, seed) {
  const tags = query.trim().split(/\s+/).join(',');
  return `https://loremflickr.com/1200/900/${encodeURIComponent(tags)}?lock=${seed}`;
}

const desserts = [
  {
    id: 'cake-berry',
    name: 'Berry Velvet Cake',
    price: 380,
    category: 'Eggless',
    type: 'veg',
    image: dessertPhoto('dessert berry cake', 1),
    description: 'Soft berry sponge with cream layers and fruit glaze.',
    prep: '25 min',
    rating: 4.8,
    featured: true
  },
  {
    id: 'cupcake-choco',
    name: 'Choco Cloud Cupcake',
    price: 160,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert chocolate cupcake', 2),
    description: 'Chocolate cupcake topped with whipped swirl.',
    prep: '18 min',
    rating: 4.6,
    featured: true
  },
  {
    id: 'brownie-fudge',
    name: 'Fudge Brownie Slice',
    price: 220,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert brownie slice', 3),
    description: 'Dense brownie with glossy fudge layers.',
    prep: '20 min',
    rating: 4.9,
    featured: true
  },
  {
    id: 'waffle-honey',
    name: 'Honey Waffle Stack',
    price: 240,
    category: 'Eggless',
    type: 'eggless',
    image: dessertPhoto('dessert waffle honey', 4),
    description: 'Golden waffles with honey drizzle and cream.',
    prep: '22 min',
    rating: 4.7,
    featured: false
  },
  {
    id: 'tart-mango',
    name: 'Mango Cream Tart',
    price: 280,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert mango tart', 5),
    description: 'Buttery tart shell with fresh mango topping.',
    prep: '28 min',
    rating: 4.5,
    featured: false
  },
  {
    id: 'cookie-sundae',
    name: 'Cookie Sundae Jar',
    price: 190,
    category: 'Eggless',
    type: 'eggless',
    image: dessertPhoto('dessert cookie jar sundae', 6),
    description: 'Layered cookies, cream, and caramel swirls.',
    prep: '15 min',
    rating: 4.4,
    featured: false
  },
  {
    id: 'cheesecake-biscoff',
    name: 'Biscoff Cheesecake',
    price: 420,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert cheesecake slice', 7),
    description: 'Creamy cheesecake with caramelized cookie crust.',
    prep: '30 min',
    rating: 4.9,
    featured: true
  },
  {
    id: 'pudding-mocha',
    name: 'Mocha Pudding Cup',
    price: 170,
    category: 'Eggless',
    type: 'eggless',
    image: dessertPhoto('dessert mocha pudding', 8),
    description: 'Silky mocha pudding with a biscuit crunch.',
    prep: '14 min',
    rating: 4.3,
    featured: false
  },
  {
    id: 'roll-redvelvet',
    name: 'Red Velvet Swiss Roll',
    price: 350,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert red velvet swiss roll', 9),
    description: 'Light sponge roll filled with cream cheese frosting.',
    prep: '26 min',
    rating: 4.7,
    featured: false
  },
  {
    id: 'forest-black',
    name: 'Black Forest Slice',
    price: 330,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert black forest cake', 10),
    description: 'Chocolate sponge, whipped cream, and cherry topping.',
    prep: '24 min',
    rating: 4.8,
    featured: true
  },
  {
    id: 'rasmalai-cup',
    name: 'Rasmalai Cup',
    price: 210,
    category: 'Eggless',
    type: 'eggless',
    image: dessertPhoto('dessert rasmalai cup', 11),
    description: 'Soft rasmalai pieces with saffron milk and pistachio.',
    prep: '16 min',
    rating: 4.6,
    featured: false
  },
  {
    id: 'tiramisu-jar',
    name: 'Tiramisu Jar',
    price: 290,
    category: 'Veg',
    type: 'veg',
    image: dessertPhoto('dessert tiramisu jar', 12),
    description: 'Espresso-soaked layers with mascarpone cream.',
    prep: '20 min',
    rating: 4.7,
    featured: false
  }
];

const galleryItems = [
  { title: 'Velvet Slice', copy: 'Soft layers and cream swirl', image: dessertPhoto('dessert cake slice', 21) },
  { title: 'Berry Cupcake', copy: 'Tiny dessert with a bright finish', image: dessertPhoto('dessert berry cupcake', 22) },
  { title: 'Fudge Brownie', copy: 'Rich, dense, and glossy', image: dessertPhoto('dessert chocolate brownie', 23) },
  { title: 'Waffle Stack', copy: 'Golden and drizzled', image: dessertPhoto('dessert waffles stack', 24) },
  { title: 'Biscoff Cheesecake', copy: 'Creamy and bakery-style', image: dessertPhoto('dessert cheesecake slice', 25) },
  { title: 'Swiss Roll', copy: 'Classic roll with a modern finish', image: dessertPhoto('dessert swiss roll', 26) }
];

const builderOptions = {
  base: [
    { name: 'Cake Base', price: 180 },
    { name: 'Brownie Base', price: 160 },
    { name: 'Waffle Base', price: 150 },
    { name: 'Cookie Jar Base', price: 140 },
    { name: 'Cheesecake Base', price: 220 },
    { name: 'Swiss Roll Base', price: 190 }
  ],
  toppings: [
    { name: 'Nuts', price: 35 },
    { name: 'Choco Chips', price: 30 },
    { name: 'Fruits', price: 40 },
    { name: 'Sprinkles', price: 25 },
    { name: 'Wafers', price: 28 },
    { name: 'Cookie Crumbs', price: 32 }
  ],
  sauces: [
    { name: 'Chocolate', price: 40 },
    { name: 'Caramel', price: 35 },
    { name: 'Strawberry', price: 38 },
    { name: 'Honey', price: 32 },
    { name: 'Butterscotch', price: 36 },
    { name: 'Blueberry', price: 41 }
  ]
};

const state = {
  filter: 'all',
  maxPrice: 500,
  search: '',
  sort: 'featured',
  cart: loadCart(),
  builder: {
    base: builderOptions.base[0].name,
    sauce: builderOptions.sauces[0].name,
    toppings: new Set([builderOptions.toppings[0].name])
  }
};

const elements = {
  menuGrid: document.getElementById('menuGrid'),
  menuSearch: document.getElementById('menuSearch'),
  categoryFilters: Array.from(document.querySelectorAll('input[name="categoryFilter"]')),
  priceRange: document.getElementById('priceRange'),
  priceValue: document.getElementById('priceValue'),
  menuSort: document.getElementById('menuSort'),
  resetFilters: document.getElementById('resetFilters'),
  baseSelect: document.getElementById('baseSelect'),
  toppingsOptions: document.getElementById('toppingsOptions'),
  sauceSelect: document.getElementById('sauceSelect'),
  builderName: document.getElementById('builderName'),
  builderDetails: document.getElementById('builderDetails'),
  builderPrice: document.getElementById('builderPrice'),
  addCustomDessert: document.getElementById('addCustomDessert'),
  galleryGrid: document.getElementById('galleryGrid'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  clearCart: document.getElementById('clearCart'),
  placeOrder: document.getElementById('placeOrder'),
  orderModal: document.getElementById('orderModal'),
  modalMessage: document.getElementById('modalMessage'),
  closeModal: document.getElementById('closeModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartFee: document.getElementById('cartFee'),
  cartTax: document.getElementById('cartTax'),
  orderSubtotal: document.getElementById('orderSubtotal'),
  orderDiscount: document.getElementById('orderDiscount'),
  orderFee: document.getElementById('orderFee'),
  orderTax: document.getElementById('orderTax'),
  orderTotal: document.getElementById('orderTotal'),
  couponCode: document.getElementById('couponCode'),
  applyCoupon: document.getElementById('applyCoupon'),
  couponStatus: document.getElementById('couponStatus'),
  deliveryForm: document.getElementById('deliveryForm'),
  deliveryName: document.getElementById('deliveryName'),
  deliveryPhone: document.getElementById('deliveryPhone'),
  deliveryAddress: document.getElementById('deliveryAddress'),
  deliveryCity: document.getElementById('deliveryCity'),
  deliveryPincode: document.getElementById('deliveryPincode'),
  deliveryNote: document.getElementById('deliveryNote')
};

function loadCart() {
  try {
    const stored = localStorage.getItem('sweetHavenCart');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('sweetHavenCart', JSON.stringify(state.cart));
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(Number(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makeDessertArt(title, type, colorA, colorB) {
  const safeTitle = escapeHtml(title);
  const common = `
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorA}" />
        <stop offset="100%" stop-color="${colorB}" />
      </linearGradient>
      <radialGradient id="shine" cx="35%" cy="25%" r="70%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" rx="32" fill="url(#bg)" />
    <circle cx="30" cy="28" r="120" fill="url(#shine)" />
    <circle cx="300" cy="50" r="58" fill="rgba(255,255,255,0.18)" />
    <circle cx="55" cy="230" r="78" fill="rgba(255,255,255,0.14)" />
  `;

  const artByType = {
    cake: `
      <g transform="translate(60 50)">
        <rect x="38" y="156" width="190" height="26" rx="13" fill="#b45d49" />
        <rect x="28" y="106" width="210" height="54" rx="18" fill="#f7e2d6" />
        <rect x="20" y="58" width="226" height="50" rx="20" fill="#e6a27c" />
        <rect x="36" y="20" width="194" height="42" rx="18" fill="#fff2e9" />
        <path d="M46 30c16-16 24-16 40 0s24 16 40 0 24-16 40 0 24 16 40 0 24-16 40 0" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" />
        <circle cx="133" cy="10" r="14" fill="#fff" />
        <text x="133" y="216" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">CAKE</text>
      </g>
    `,
    cupcake: `
      <g transform="translate(68 36)">
        <path d="M92 18c34 0 60 28 60 60 0 10-2 18-6 26H38c-4-8-6-16-6-26 0-32 26-60 60-60z" fill="#fff7ef" />
        <path d="M30 86h124l-16 96H46z" fill="#b56d4c" />
        <path d="M58 18c10-16 24-24 34-24 12 0 26 8 36 24" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" />
        <circle cx="95" cy="18" r="12" fill="#f6d06e" />
        <text x="92" y="210" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">CUPCAKE</text>
      </g>
    `,
    brownie: `
      <g transform="translate(58 50)">
        <rect x="34" y="24" width="178" height="132" rx="26" fill="#6a3b28" />
        <rect x="42" y="32" width="162" height="18" rx="9" fill="#8b5a3f" />
        <circle cx="76" cy="72" r="10" fill="#f6d06e" />
        <circle cx="126" cy="88" r="10" fill="#f6d06e" />
        <circle cx="170" cy="70" r="10" fill="#f6d06e" />
        <path d="M46 116c22 18 86 24 152 6" fill="none" stroke="#fff0dd" stroke-width="10" stroke-linecap="round" />
        <text x="123" y="200" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">BROWNIE</text>
      </g>
    `,
    waffle: `
      <g transform="translate(60 42)">
        <path d="M68 38h104l36 88H32z" fill="#f7cf77" />
        <path d="M38 82h164" stroke="#d79a3d" stroke-width="12" stroke-linecap="round" />
        <path d="M48 118h144" stroke="#d79a3d" stroke-width="12" stroke-linecap="round" />
        <path d="M88 18c14 20 14 42 0 62" fill="none" stroke="#fff4de" stroke-width="12" stroke-linecap="round" />
        <path d="M126 10c14 22 14 46 0 68" fill="none" stroke="#fff4de" stroke-width="12" stroke-linecap="round" />
        <circle cx="126" cy="28" r="12" fill="#fff6e8" />
        <text x="126" y="206" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">WAFFLE</text>
      </g>
    `,
    tart: `
      <g transform="translate(60 44)">
        <path d="M48 70h158l-16 102H64z" fill="#d79842" />
        <path d="M56 70l24-36h94l24 36z" fill="#f5e27e" />
        <path d="M64 48c14 18 54 22 92 8 18-6 30-2 42 8" fill="none" stroke="#fff9dc" stroke-width="10" stroke-linecap="round" />
        <circle cx="102" cy="34" r="14" fill="#f5b75a" />
        <circle cx="152" cy="40" r="12" fill="#f2a84f" />
        <text x="126" y="206" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">TART</text>
      </g>
    `,
    jar: `
      <g transform="translate(70 34)">
        <rect x="66" y="12" width="88" height="26" rx="13" fill="#8a573d" />
        <rect x="48" y="34" width="124" height="138" rx="24" fill="#fffaf4" />
        <path d="M60 74h100v42H60z" fill="#d1a07b" />
        <path d="M60 108h100v34H60z" fill="#f2debf" />
        <circle cx="88" cy="92" r="12" fill="#7b4a2f" />
        <circle cx="128" cy="92" r="12" fill="#7b4a2f" />
        <circle cx="108" cy="122" r="12" fill="#f4b066" />
        <text x="108" y="206" font-size="18" text-anchor="middle" fill="#fff" font-family="Verdana, sans-serif" font-weight="700">JAR</text>
      </g>
    `
  };

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" role="img" aria-label="${safeTitle}">
      ${common}
      ${artByType[type] || artByType.cake}
    </svg>
  `;

  return svgToDataUri(svg);
}

function getBuilderSelection() {
  return {
    base: builderOptions.base.find((item) => item.name === state.builder.base),
    sauce: builderOptions.sauces.find((item) => item.name === state.builder.sauce),
    toppings: builderOptions.toppings.filter((item) => state.builder.toppings.has(item.name))
  };
}

function calculateBuilderPrice() {
  const selection = getBuilderSelection();
  const toppingTotal = selection.toppings.reduce((sum, item) => sum + item.price, 0);
  return selection.base.price + selection.sauce.price + toppingTotal;
}

function buildBuilderSummary() {
  const selection = getBuilderSelection();
  const toppingNames = selection.toppings.map((item) => item.name).join(', ');
  return {
    name: `${selection.base.name} Delight`,
    details: `${selection.base.name} with ${toppingNames} and ${selection.sauce.name.toLowerCase()} sauce.`
  };
}

function createBuilderKey() {
  const selection = getBuilderSelection();
  return ['custom', selection.base.name, selection.sauce.name, ...selection.toppings.map((item) => item.name)].join('|');
}

function createCartKey(item) {
  return item.key || item.id;
}

function addToCart(item, quantity = 1) {
  const key = createCartKey(item);
  const existingItem = state.cart.find((cartItem) => cartItem.key === key);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    state.cart.push({
      key,
      name: item.name,
      price: item.price,
      quantity,
      type: item.type || 'custom',
      description: item.description || '',
      image: item.image || ''
    });
  }

  saveCart();
  renderCart();
}

function renderMenu() {
  const template = document.getElementById('menuCardTemplate');
  const filteredDesserts = desserts.filter((item) => {
    const matchesCategory = state.filter === 'all' || item.type === state.filter;
    const matchesPrice = item.price <= state.maxPrice;
    const matchesSearch = !state.search || [item.name, item.description, item.category].join(' ').toLowerCase().includes(state.search);
    return matchesCategory && matchesPrice && matchesSearch;
  }).sort((left, right) => {
    if (state.sort === 'price-asc') return left.price - right.price;
    if (state.sort === 'price-desc') return right.price - left.price;
    if (state.sort === 'name') return left.name.localeCompare(right.name);
    if (left.featured !== right.featured) return Number(right.featured) - Number(left.featured);
    return right.rating - left.rating;
  });

  elements.menuGrid.innerHTML = '';

  if (!filteredDesserts.length) {
    elements.menuGrid.innerHTML = '<div class="empty-state">No desserts match the current search and filters.</div>';
    return;
  }

  filteredDesserts.forEach((dessert) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const image = card.querySelector('.menu-image');
    image.src = dessert.image;
    image.alt = dessert.name;
    card.querySelector('.menu-name').textContent = dessert.name;
    card.querySelector('.menu-tag').textContent = dessert.category;
    card.querySelector('.menu-facts .rating').textContent = `Rating ${dessert.rating.toFixed(1)} / 5`;
    card.querySelector('.menu-facts .prep').textContent = `${dessert.prep} prep`;
    card.querySelector('.menu-category').textContent = dessert.description;
    card.querySelector('.menu-price').textContent = formatPrice(dessert.price);
    card.querySelector('.add-to-cart-btn').addEventListener('click', () => addToCart({ ...dessert, image: dessert.image }));
    elements.menuGrid.appendChild(card);
  });
}

function renderBuilderControls() {
  elements.baseSelect.innerHTML = builderOptions.base
    .map((item) => `<option value="${item.name}">${item.name} - ${formatPrice(item.price)}</option>`)
    .join('');
  elements.sauceSelect.innerHTML = builderOptions.sauces
    .map((item) => `<option value="${item.name}">${item.name} - ${formatPrice(item.price)}</option>`)
    .join('');

  elements.baseSelect.value = state.builder.base;
  elements.sauceSelect.value = state.builder.sauce;

  elements.toppingsOptions.innerHTML = builderOptions.toppings
    .map((item) => `
      <label>
        <input type="checkbox" value="${item.name}" ${state.builder.toppings.has(item.name) ? 'checked' : ''} />
        <span>${item.name} (+${formatPrice(item.price)})</span>
      </label>
    `)
    .join('');
}

function renderBuilderPreview() {
  const summary = buildBuilderSummary();
  elements.builderName.textContent = summary.name;
  elements.builderDetails.textContent = summary.details;
  elements.builderPrice.textContent = calculateBuilderPrice().toFixed(2);
}

function renderGallery() {
  const template = document.getElementById('galleryCardTemplate');

  elements.galleryGrid.innerHTML = '';
  galleryItems.forEach((item) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const image = card.querySelector('.gallery-image');
    image.src = item.image;
    image.alt = item.title;
    card.querySelector('.gallery-title').textContent = item.title;
    card.querySelector('.gallery-copy').textContent = item.copy;
    elements.galleryGrid.appendChild(card);
  });
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartFee(subtotal) {
  return subtotal ? 25 : 0;
}

function getCartTax(subtotal) {
  return subtotal * 0.08;
}

function renderCartTotals() {
  const subtotal = getCartSubtotal();
  const discount = getCouponDiscount(subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount.amount);
  const fee = getCartFee(discountedSubtotal);
  const tax = getCartTax(discountedSubtotal);
  const total = discountedSubtotal + fee + tax;

  elements.cartSubtotal.textContent = formatPrice(discountedSubtotal);
  elements.cartFee.textContent = formatPrice(fee);
  elements.cartTax.textContent = formatPrice(tax);
  elements.cartTotal.textContent = formatPrice(total);
  if (elements.orderSubtotal) {
    elements.orderSubtotal.textContent = formatPrice(discountedSubtotal);
    elements.orderDiscount.textContent = `- ${formatPrice(discount.amount)}`;
    elements.orderFee.textContent = formatPrice(fee);
    elements.orderTax.textContent = formatPrice(tax);
    elements.orderTotal.textContent = formatPrice(total);
  }
  if (elements.couponStatus) {
    elements.couponStatus.textContent = discount.label;
  }
}

function getCouponDiscount(subtotal) {
  const coupon = (elements.couponCode?.value || '').trim().toUpperCase();
  if (!coupon) return { amount: 0, label: '' };
  if (coupon === 'SWEET10') return { amount: subtotal * 0.1, label: 'SWEET10 applied: 10% off' };
  if (coupon === 'CHOCO25') return { amount: Math.min(25, subtotal), label: 'CHOCO25 applied: ₹25 off' };
  if (coupon === 'FESTIVE50' && subtotal >= 500) return { amount: Math.min(50, subtotal), label: 'FESTIVE50 applied: ₹50 off' };
  return { amount: 0, label: 'Coupon not valid for this order' };
}

function calculateOrderTotals() {
  const subtotal = getCartSubtotal();
  const discount = getCouponDiscount(subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount.amount);
  const fee = getCartFee(discountedSubtotal);
  const tax = getCartTax(discountedSubtotal);
  const total = discountedSubtotal + fee + tax;

  return { subtotal, discount: discount.amount, fee, tax, total, label: discount.label };
}

function renderCart() {
  if (!state.cart.length) {
    elements.cartItems.innerHTML = '<div class="empty-state">Your cart is empty. Add something sweet to get started.</div>';
    renderCartTotals();
    return;
  }

  elements.cartItems.innerHTML = '';
  state.cart.forEach((item, index) => {
    const cartItem = document.createElement('article');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-header">
        <img class="cart-item-image" src="${item.image || desserts.find((dessert) => dessert.id === item.key)?.image || ''}" alt="${item.name}" />
        <div>
          <h3>${item.name}</h3>
          <p class="cart-item-meta">${item.type === 'custom' ? 'Custom dessert' : item.description || 'Menu item'}</p>
          <p class="cart-item-meta">Qty ${item.quantity} · ${formatPrice(item.price)} each</p>
        </div>
        <strong>${formatPrice(item.price)}</strong>
      </div>
      <div class="cart-item-controls">
        <div class="quantity-controls">
          <button type="button" data-action="decrease" data-index="${index}">-</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" data-index="${index}">+</button>
        </div>
        <div class="cart-item-row">
          <strong>${formatPrice(item.price * item.quantity)}</strong>
          <button type="button" class="ghost-btn" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
    `;
    elements.cartItems.appendChild(cartItem);
  });

  renderCartTotals();
}

function syncCategoryFilterUi() {
  document.querySelectorAll('.toggle-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.querySelector('input')?.value === state.filter);
  });
}

function updateBuilderState() {
  state.builder.base = elements.baseSelect.value;
  state.builder.sauce = elements.sauceSelect.value;
  state.builder.toppings = new Set(
    Array.from(elements.toppingsOptions.querySelectorAll('input[type="checkbox"]'))
      .filter((input) => input.checked)
      .map((input) => input.value)
  );

  renderBuilderPreview();
}

function attachEventListeners() {
  elements.menuSearch.addEventListener('input', (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderMenu();
  });

  elements.categoryFilters.forEach((radio) => {
    radio.addEventListener('change', (event) => {
      state.filter = event.target.value;
      renderMenu();
      syncCategoryFilterUi();
    });
  });

  elements.priceRange.addEventListener('input', (event) => {
    state.maxPrice = Number(event.target.value);
    elements.priceValue.textContent = state.maxPrice;
    renderMenu();
  });

  elements.menuSort.addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderMenu();
  });

  elements.couponCode?.addEventListener('input', renderCartTotals);

  elements.applyCoupon?.addEventListener('click', () => {
    renderCartTotals();
  });

  elements.resetFilters.addEventListener('click', () => {
    state.filter = 'all';
    state.maxPrice = 500;
    state.search = '';
    state.sort = 'featured';
    elements.menuSearch.value = '';
    elements.priceRange.value = 500;
    elements.priceValue.textContent = '500';
    elements.menuSort.value = 'featured';
    elements.categoryFilters[0].checked = true;
    syncCategoryFilterUi();
    renderMenu();
  });

  elements.baseSelect.addEventListener('change', updateBuilderState);
  elements.sauceSelect.addEventListener('change', updateBuilderState);
  elements.toppingsOptions.addEventListener('change', updateBuilderState);

  elements.addCustomDessert.addEventListener('click', () => {
    updateBuilderState();
    const selection = getBuilderSelection();
    const summary = buildBuilderSummary();
    const customDessert = {
      key: createBuilderKey(),
      id: `custom-${Date.now()}`,
      name: summary.name,
      price: calculateBuilderPrice(),
      type: 'custom',
      description: summary.details,
      image: dessertPhoto('dessert custom jar', 30)
    };
    addToCart(customDessert);
  });

  elements.cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;
    const item = state.cart[index];
    if (!item) return;

    if (action === 'increase') {
      item.quantity += 1;
    } else if (action === 'decrease') {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        state.cart.splice(index, 1);
      }
    } else if (action === 'remove') {
      state.cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  });

  elements.clearCart.addEventListener('click', () => {
    state.cart = [];
    saveCart();
    renderCart();
  });

  elements.deliveryForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!state.cart.length) {
      showModal('Your cart is empty. Add a dessert before placing an order.');
      return;
    }

    if (!elements.deliveryForm.checkValidity()) {
      elements.deliveryForm.reportValidity();
      return;
    }

    const totals = calculateOrderTotals();
    const orderId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    const customerName = elements.deliveryName?.value.trim() || 'Customer';
    const deliveryCity = elements.deliveryCity?.value.trim() || 'your city';
    showModal(`Order ${orderId} confirmed for ${formatPrice(totals.total)}. Delivery scheduled for ${customerName} in ${deliveryCity}. ${getCartCount()} item(s) in the order.`);
    state.cart = [];
    saveCart();
    elements.deliveryForm.reset();
    if (elements.couponCode) {
      elements.couponCode.value = '';
    }
    renderCart();
  });

  [elements.closeModal, elements.modalCloseBtn].forEach((control) => {
    control.addEventListener('click', hideModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      hideModal();
    }
  });
}

function showModal(message) {
  elements.modalMessage.textContent = message;
  elements.orderModal.classList.remove('hidden');
  elements.orderModal.setAttribute('aria-hidden', 'false');
}

function hideModal() {
  elements.orderModal.classList.add('hidden');
  elements.orderModal.setAttribute('aria-hidden', 'true');
}

function init() {
  syncCategoryFilterUi();
  renderMenu();
  renderBuilderControls();
  renderBuilderPreview();
  renderGallery();
  renderCart();
  renderCartTotals();
  attachEventListeners();
}

init();
