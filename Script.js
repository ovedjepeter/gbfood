// GB'S FOOD & SURPRISE HUB
// Replace with your real WhatsApp number
const WHATSAPP_NUMBER = '2349031427469';

const money = (value) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value);

const products = [
  { id: 1, name: 'Premium Rice 50kg', price: 80000, category: 'Staples' },
  { id: 2, name: 'Palm Oil 1 Litre', price: 3200, category: 'Staples' },
  { id: 3, name: 'Spaghetti', price: 1200, category: 'Staples' },
  { id: 4, name: 'Groundnut Oil 3L', price: 11000, category: 'Fresh' },
  { id: 5, name: 'Groundnut Oil 5L', price: 17000, category: 'Staples' },
  { id: 13, name: 'Salt', price: 1300, category: 'Staples' },
  { id: 6, name: 'Frozen Chicken', price: 6500, category: 'Proteins' },
  { id: 7, name: 'Eggs Crate', price: 5200, category: 'Proteins' },
  { id: 8, name: 'Milo', price: 7500, category: 'Proteins' },
  { id: 9, name: 'Orange Juice', price: 2200, category: 'Drinks' },
  { id: 10, name: 'Peak Milk', price: 7000, category: 'Proteins' },
  { id: 11, name: 'Plantain Chips', price: 1800, category: 'Snacks' },
  { id: 12, name: 'Mixed Nuts', price: 3500, category: 'Snacks' },
  { id: 13, name: 'Coca Cola', price: 2200, category: 'Drinks' },
  { id: 14, name: 'Fanta', price: 2200, category: 'Drinks' },
];

let cart = [];
let activeCategory = 'All';

const $ = (selector) => document.querySelector(selector);

function renderProducts() {
  const grid = $('#productGrid');
  if (!grid) return;

  const search = ($('#searchInput')?.value || '').toLowerCase();

  const filtered = products.filter(
    (product) =>
      (activeCategory === 'All' || product.category === activeCategory) &&
      product.name.toLowerCase().includes(search),
  );

  grid.innerHTML = filtered
    .map(
      (product) => `
    <article class="product-card">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <strong>${money(product.price)}</strong>
        <button class="add-btn" data-add="${product.id}">
          Add to Cart
        </button>
      </div>
    </article>
  `,
    )
    .join('');
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if ($('#cartCount')) $('#cartCount').textContent = count;
  if ($('#drawerCount')) $('#drawerCount').textContent = `(${count})`;
  if ($('#cartTotal')) $('#cartTotal').textContent = money(total);

  if ($('#cartItems')) {
    $('#cartItems').innerHTML = cart.length
      ? cart
          .map(
            (item) => `
        <div class="cart-row">
          <div>
            <h4>${item.name}</h4>
            <p>${money(item.price)} each</p>
            <button data-qty="${item.id}" data-change="-1">−</button>
            ${item.qty}
            <button data-qty="${item.id}" data-change="1">+</button>
          </div>
          <strong>${money(item.price * item.qty)}</strong>
        </div>
      `,
          )
          .join('')
      : '<p>Your shopping cart is empty.</p>';
  }
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 2500);
}

function openCart() {
  $('#cartDrawer')?.classList.add('open');
  $('#cartOverlay')?.classList.add('show');
}

function closeCart() {
  $('#cartDrawer')?.classList.remove('open');
  $('#cartOverlay')?.classList.remove('show');
}

function whatsapp(message) {
  if (WHATSAPP_NUMBER === '2349031427469') {
    showToast('Please add your WhatsApp number in script.js.');
    return;
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank',
  );
}

// Add products to cart
$('#productGrid')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;

  const product = products.find((p) => p.id === Number(button.dataset.add));

  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  showToast(product.name + ' added to cart!');
});

// Product categories
$('#categoryList')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll('.category').forEach((category) => {
    category.classList.toggle('active', category === button);
  });

  renderProducts();
});

// Search
$('#searchInput')?.addEventListener('input', renderProducts);

// Shopping cart controls
$('#openCart')?.addEventListener('click', openCart);
$('#closeCart')?.addEventListener('click', closeCart);
$('#cartOverlay')?.addEventListener('click', closeCart);

// Increase and decrease quantity
$('#cartItems')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-qty]');
  if (!button) return;

  const item = cart.find(
    (product) => product.id === Number(button.dataset.qty),
  );

  item.qty += Number(button.dataset.change);

  if (item.qty <= 0) {
    cart = cart.filter((product) => product.id !== item.id);
  }

  renderCart();
});

// WhatsApp checkout
$('#checkoutBtn')?.addEventListener('click', () => {
  if (!cart.length) {
    showToast('Your cart is empty!');
    return;
  }

  const order = cart
    .map(
      (item) => `${item.name} x ${item.qty} = ${money(item.price * item.qty)}`,
    )
    .join('\n');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  whatsapp(
    `Hello GB'S FOOD & SURPRISE HUB!\n\n` +
      `I want to place an order:\n\n${order}\n\n` +
      `Total: ${money(total)}\n\nPlease confirm delivery details.`,
  );
});

// Surprise hamper
$('#surpriseOrder')?.addEventListener('click', () => {
  whatsapp(
    "Hello GB'S FOOD & SURPRISE HUB! I want to order a surprise hamper. Please send me your available packages and prices.",
  );
});

// Contact buttons
['#contactWhatsapp', '#floatingWhatsapp'].forEach((selector) => {
  $(selector)?.addEventListener('click', (event) => {
    event.preventDefault();

    whatsapp(
      "Hello GB'S FOOD & SURPRISE HUB! I would like to make an enquiry.",
    );
  });
});

// Mobile navigation
$('#menuToggle')?.addEventListener('click', () => {
  const nav = $('#mainNav');
  nav?.classList.toggle('open');
});

// Footer year
if ($('#year')) {
  $('#year').textContent = new Date().getFullYear();
}

// Start website
renderProducts();
renderCart();
