// ════════════════════════════════════════════════════════════
//   ANDHRA FOOD — COMPLETE APP LOGIC
//   Fully working: Browse → Add → Cart → Checkout → Confirm
// ════════════════════════════════════════════════════════════

// ─── 1. DATA ───────────────────────────────────────────────
const RESTAURANTS = [
  {
    key: "nagarjuna",
    name: "Nagarjuna",
    plate: "Plate No. 01",
    tagline: "The gold standard for traditional Andhra Bhojanam since 1984 — banana leaf, ghee, and gongura.",
    image: "images/nagarjuna_bhojanam.png",
    quote: ""To eat on a banana leaf is to participate in an ancient ritual where ghee is the final blessing."",
    menu: [
      { id: "nj-1", name: "Andhra Vegetarian Bhojanam", price: 280, desc: "Unlimited meal — rice, pappu, gongura pickle, rasam, sambar, papadum & buttermilk.", image: "images/nagarjuna_bhojanam.png" },
      { id: "nj-2", name: "Chicken Sholay Kebab", price: 340, desc: "Boneless chicken tossed in a fiery green spice blend with fresh curry leaves.", image: "images/nandhini_chilli.png" },
      { id: "nj-3", name: "Ghee Chilli Chicken", price: 360, desc: "Tender chicken sautéed in pure cow ghee with slit green chillies — a signature Andhra comfort dish.", image: "images/nandhini_chilli.png" },
      { id: "nj-4", name: "Pappu Ghee Bowl", price: 160, desc: "Creamy mashed yellow lentils with a generous ladle of golden ghee.", image: "images/nagarjuna_bhojanam.png" },
      { id: "nj-5", name: "Andhra Mutton Pepper Fry", price: 420, desc: "Slow-cooked dry mutton with freshly crushed black pepper, garlic, and curry leaves.", image: "images/bheemas_guntur.png" },
      { id: "nj-6", name: "Vanjaram Fish Fry", price: 380, desc: "Seer fish marinated in Andhra red chilli paste and pan-fried to crispy perfection.", image: "images/bheemas_guntur.png" }
    ]
  },
  {
    key: "meghana",
    name: "Meghana Foods",
    plate: "Plate No. 02",
    tagline: "Bangalore's cult biryani destination — fiery, layered, and always worth the wait.",
    image: "images/meghana_biryani.png",
    quote: ""The steam from a dum pot carries the spirit of a city that sleeps, but always eats."",
    menu: [
      { id: "mf-1", name: "Meghana Special Chicken Biryani (Boneless)", price: 350, desc: "Secret-spiced basmati rice with a thick layer of spicy boneless chicken in rich gravy.", image: "images/meghana_biryani.png" },
      { id: "mf-2", name: "Classic Chicken Dum Biryani", price: 330, desc: "Bone-in chicken slow-cooked in aromatic long-grain rice — authentic Andhra dum style.", image: "images/meghana_biryani.png" },
      { id: "mf-3", name: "Meghana Chicken 65", price: 320, desc: "Crispy deep-fried spicy chicken starter, a classic crowd favourite.", image: "images/nandhini_chilli.png" },
      { id: "mf-4", name: "Mutton Pepper Fry", price: 380, desc: "Dry mutton in a black pepper-heavy spice paste with roasted coriander.", image: "images/bheemas_guntur.png" },
      { id: "mf-5", name: "Veg Paneer Biryani", price: 290, desc: "Fragrant layered rice with paneer cubes in a fiery spiced yogurt marinade.", image: "images/meghana_biryani.png" }
    ]
  },
  {
    key: "bheemas",
    name: "Bheema's",
    plate: "Plate No. 03",
    tagline: "Church Street's iconic spice house — Nellore recipes, pure-ground masalas, zero compromise.",
    image: "images/bheemas_guntur.png",
    quote: ""We do not temper our Guntur chillies. If your brow does not sweat, we have failed our ancestors."",
    menu: [
      { id: "bh-1", name: "Guntur Chicken Fry", price: 330, desc: "Dry-roasted chicken with crushed Guntur red chillies, caramelised onions, and curry leaves.", image: "images/bheemas_guntur.png" },
      { id: "bh-2", name: "Nellore Style Mutton Biryani", price: 390, desc: "Short-grain aromatic rice with marinated mutton and a coarse green chilli paste.", image: "images/meghana_biryani.png" },
      { id: "bh-3", name: "Classic Andhra Pappu & Rice Pack", price: 220, desc: "Steamed rice with spicy tomato pappu, avakaya pickle, and pure ghee — separately packed.", image: "images/nagarjuna_bhojanam.png" },
      { id: "bh-4", name: "Mutton Pepper Fry", price: 400, desc: "Mutton chunks fried dry with black pepper, cumin, and roasted cashews.", image: "images/bheemas_guntur.png" },
      { id: "bh-5", name: "Chilli Paneer Andhra Style", price: 270, desc: "Cottage cheese sautéed with green chillies, curry leaves, and a sour yogurt finish.", image: "images/kafe_pesarattu.png" }
    ]
  },
  {
    key: "nandhini",
    name: "Nandhini Deluxe",
    plate: "Plate No. 04",
    tagline: "A Bangalore household name since the 1980s — green chilli chicken, banana leaf lunches, pot biryani.",
    image: "images/nandhini_chilli.png",
    quote: ""A true green chilli chicken must strike like lightning, leaving only the fragrance of roasted garlic."",
    menu: [
      { id: "nd-1", name: "Nandhini Andhra Chilli Chicken", price: 310, desc: "Juicy chicken nuggets in a fiery green chilli, garlic, and curry leaf blend.", image: "images/nandhini_chilli.png" },
      { id: "nd-2", name: "Special Mutton Dum Biryani", price: 370, desc: "Richly spiced rice layered with tender mutton, slow-cooked in clay pots.", image: "images/meghana_biryani.png" },
      { id: "nd-3", name: "Tomato Pappu Bowl", price: 190, desc: "Tangy split yellow lentils with fresh tomatoes, red chillies, and mustard seeds.", image: "images/kafe_pesarattu.png" },
      { id: "nd-4", name: "Andhra Style Fish Fry", price: 350, desc: "Fish fillets in a traditional dry rub of Guntur red chilli and turmeric.", image: "images/nandhini_chilli.png" },
      { id: "nd-5", name: "Banana Leaf Chicken Thali", price: 290, desc: "Full banana leaf service — chicken curry, rice, dal, rasam, pickle and papadum.", image: "images/nagarjuna_bhojanam.png" }
    ]
  },
  {
    key: "kafe",
    name: "Andhra Kafe",
    plate: "Plate No. 05",
    tagline: "The Rayalaseema breakfast specialist — mung dal Pesarattu, grain-milled batters, ginger pachadi.",
    image: "images/kafe_pesarattu.png",
    quote: ""The Pesarattu is not a simple crepe; it is a canvas for ginger pachadi and hot semolina upma."",
    menu: [
      { id: "ak-1", name: "MLA Pesarattu Upma", price: 180, desc: "Green mung dal crepe stuffed with semolina upma, served with allam pachadi and coconut chutney.", image: "images/kafe_pesarattu.png" },
      { id: "ak-2", name: "Guntur Podi Idli", price: 130, desc: "Mini idlis tossed in generous Guntur lentil gunpowder and hot ghee.", image: "images/kafe_pesarattu.png" },
      { id: "ak-3", name: "Rayalaseema Ragi Sangati", price: 220, desc: "Finger millet and rice balls with spicy tomato sherva and fresh ghee.", image: "images/kafe_pesarattu.png" },
      { id: "ak-4", name: "Plain Pesarattu", price: 140, desc: "Crisp thin green gram crepe with coconut chutney and sambar.", image: "images/kafe_pesarattu.png" },
      { id: "ak-5", name: "Andhra Breakfast Combo", price: 260, desc: "Pesarattu + Podi Idli + Ginger Chutney + Sambar — the complete Andhra morning spread.", image: "images/kafe_pesarattu.png" }
    ]
  }
];

// ─── 2. CART STATE ──────────────────────────────────────────
let cart = [];

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}
function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}
function cartFind(id) {
  return cart.find(i => i.id === id);
}

// ─── 3. DOM HELPERS ─────────────────────────────────────────
const $ = id => document.getElementById(id);

const cartBadge       = $('cart-badge');
const cartBackdrop    = $('cart-backdrop');
const cartEmptyState  = $('cart-empty-state');
const cartItemsWrapper = $('cart-items-wrapper');
const cartItemsList   = $('cart-items-list');
const cartSubtotalEl  = $('cart-subtotal');
const cartGrandEl     = $('cart-grand-total');
const formError       = $('form-error');
const successScreen   = $('success-screen');
const restaurantList  = $('restaurants-list');

const DELIVERY_FEE = 60;

// ─── 4. RENDER RESTAURANTS ──────────────────────────────────
function renderRestaurants() {
  restaurantList.innerHTML = '';
  RESTAURANTS.forEach(r => {
    const block = document.createElement('div');
    block.className = 'restaurant-block';
    block.id = `r-block-${r.key}`;
    block.innerHTML = `
      <div class="restaurant-header" id="r-header-${r.key}" role="button" tabindex="0" aria-expanded="false">
        <div class="r-left">
          <img src="${r.image}" alt="${r.name}" class="r-thumb">
          <div class="r-info">
            <div class="r-plate">${r.plate}</div>
            <h2 class="r-name">${r.name}</h2>
            <p class="r-tagline">${r.tagline}</p>
          </div>
        </div>
        <button class="r-toggle" id="r-btn-${r.key}" aria-controls="menu-${r.key}">
          Explore Menu <span class="chevron">▾</span>
        </button>
      </div>
      <div class="menu-panel" id="menu-${r.key}" aria-hidden="true">
        <div class="menu-panel-head">
          <h4>${r.name} — Full Menu</h4>
          <span>${r.menu.length} dishes available</span>
        </div>
        <blockquote style="font-family:'Cormorant Garamond',serif; font-style:italic; font-size:17px; border-left:2px solid #810c00; padding-left:16px; margin-bottom:24px; opacity:0.8;">${r.quote}</blockquote>
        <div class="menu-grid" id="menu-grid-${r.key}"></div>
      </div>
    `;
    restaurantList.appendChild(block);

    // Fill menu grid
    const grid = $(`menu-grid-${r.key}`);
    r.menu.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.id = `card-${item.id}`;
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="menu-card-img" onerror="this.style.display='none';">
        <div class="menu-card-body">
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-desc">${item.desc}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">₹${item.price}</span>
            <button class="add-btn" id="add-${item.id}" data-id="${item.id}" data-rkey="${r.key}">
              + Add to Cart
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Toggle menu panel on header click
    const header = $(`r-header-${r.key}`);
    const btn    = $(`r-btn-${r.key}`);
    const panel  = $(`menu-${r.key}`);
    header.addEventListener('click', () => toggleMenu(r.key));
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggleMenu(r.key); });
    btn.addEventListener('click', e => { e.stopPropagation(); toggleMenu(r.key); });
  });

  // Delegate add-to-cart clicks on the restaurant list
  restaurantList.addEventListener('click', e => {
    const btn = e.target.closest('.add-btn');
    if (!btn) return;
    const { id, rkey } = btn.dataset;
    const restaurant = RESTAURANTS.find(r => r.key === rkey);
    if (!restaurant) return;
    const item = restaurant.menu.find(m => m.id === id);
    if (!item) return;
    addToCart(item, restaurant.name);
    flashAddBtn(btn);
  });
}

function toggleMenu(key) {
  const panel = $(`menu-${key}`);
  const btn   = $(`r-btn-${key}`);
  const isOpen = panel.classList.contains('open');

  // Close all first
  document.querySelectorAll('.menu-panel.open').forEach(p => p.classList.remove('open'));
  document.querySelectorAll('.r-toggle.open').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.restaurant-header').forEach(h => h.setAttribute('aria-expanded','false'));

  if (!isOpen) {
    panel.classList.add('open');
    btn.classList.add('open');
    $(`r-header-${key}`).setAttribute('aria-expanded', 'true');
    // Smooth scroll to menu
    setTimeout(() => {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }
}

function flashAddBtn(btn) {
  const orig = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = orig;
    btn.classList.remove('added');
    btn.disabled = false;
  }, 1200);
}

// ─── 5. CART OPERATIONS ─────────────────────────────────────
function addToCart(item, restaurantName) {
  const existing = cartFind(item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, restaurant: restaurantName, qty: 1 });
  }
  updateCartUI();

  // Bounce the cart button
  const badge = cartBadge;
  badge.style.transform = 'scale(1.6)';
  setTimeout(() => badge.style.transform = 'scale(1)', 300);
}

function changeQty(id, delta) {
  const item = cartFind(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const count = getCartCount();
  const sub   = getCartTotal();
  const grand = sub + (count > 0 ? DELIVERY_FEE : 0);

  // Badge
  cartBadge.textContent = count;
  cartBadge.style.background = count > 0 ? '#fff3cc' : '#fff3cc';

  // Empty / filled state
  if (count === 0) {
    cartEmptyState.classList.remove('hidden');
    cartItemsWrapper.classList.add('hidden');
  } else {
    cartEmptyState.classList.add('hidden');
    cartItemsWrapper.classList.remove('hidden');
  }

  // Render items
  cartItemsList.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-left">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-from">from ${item.restaurant}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <div class="cart-item-price">₹${item.price * item.qty}</div>
        <button class="remove-item-btn" data-id="${item.id}">Remove</button>
      </div>
    `;
    cartItemsList.appendChild(div);
  });

  // Delegate qty & remove
  cartItemsList.onclick = e => {
    const qtyBtn = e.target.closest('.qty-btn');
    const remBtn = e.target.closest('.remove-item-btn');
    if (qtyBtn) {
      const { action, id } = qtyBtn.dataset;
      changeQty(id, action === 'inc' ? 1 : -1);
    }
    if (remBtn) removeItem(remBtn.dataset.id);
  };

  // Totals
  if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${sub}`;
  if (cartGrandEl)    cartGrandEl.textContent    = `₹${grand}`;
}

// ─── 6. CART DRAWER ─────────────────────────────────────────
function openCart() {
  updateCartUI();
  cartBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

// ─── 7. CHECKOUT ────────────────────────────────────────────
function handleCheckout(e) {
  e.preventDefault();
  formError.classList.add('hidden');

  const name    = $('field-name').value.trim();
  const phone   = $('field-phone').value.trim();
  const address = $('field-address').value.trim();

  // Validation
  if (!name || !address) {
    formError.textContent = 'Please fill in your name and delivery address.';
    formError.classList.remove('hidden');
    return;
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    formError.textContent = 'Please enter a valid 10-digit mobile number.';
    formError.classList.remove('hidden');
    return;
  }
  if (cart.length === 0) {
    formError.textContent = 'Your cart is empty! Add some items first.';
    formError.classList.remove('hidden');
    return;
  }

  // Build invoice
  const sub    = getCartTotal();
  const total  = sub + DELIVERY_FEE;
  const date   = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  const orderId = `#AND-${Math.floor(10000 + Math.random() * 90000)}`;

  $('invoice-date').textContent  = `Date: ${date}`;
  $('invoice-id').textContent    = `Order ID: ${orderId}`;
  $('inv-name').textContent      = name;
  $('inv-phone').textContent     = `📱 +91 ${phone}`;
  $('inv-address').textContent   = `📍 ${address}`;

  const tbody = $('invoice-rows');
  tbody.innerHTML = '';
  cart.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}<br><small style="opacity:0.6">from ${item.restaurant}</small></td>
      <td>${item.qty}</td>
      <td>₹${item.price * item.qty}</td>
    `;
    tbody.appendChild(tr);
  });

  $('inv-subtotal').textContent = `₹${sub}`;
  $('inv-total').textContent    = `₹${total}`;

  // Show success
  closeCart();
  successScreen.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  window.scrollTo(0, 0);

  // Reset cart
  cart = [];
  updateCartUI();
}

// ─── 8. EVENT LISTENERS ─────────────────────────────────────
$('cart-trigger-btn').addEventListener('click', openCart);
$('footer-cart-link').addEventListener('click', e => { e.preventDefault(); openCart(); });
$('cart-close-btn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', e => { if (e.target === cartBackdrop) closeCart(); });
$('checkout-form').addEventListener('submit', handleCheckout);

$('back-home-btn').addEventListener('click', () => {
  successScreen.classList.add('hidden');
  document.body.style.overflow = '';
  // Reset form
  $('checkout-form').reset();
  formError.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

$('logo-home').addEventListener('click', e => {
  e.preventDefault();
  if (!successScreen.classList.contains('hidden')) {
    successScreen.classList.add('hidden');
    document.body.style.overflow = '';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── 9. INITIALISE ──────────────────────────────────────────
renderRestaurants();
updateCartUI();
