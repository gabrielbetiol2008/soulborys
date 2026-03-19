/* =========================================
   SOUL BODYS — Main JavaScript
   ========================================= */

/* ── CUSTOM CURSOR ── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';
  }, 60);
});

function bindCursorHovers() {
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform    = 'translate(-50%, -50%) scale(1.5)';
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursorRing.style.borderColor = 'var(--accent)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform    = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.borderColor = 'var(--black)';
    });
  });
}

/* ── NAV SCROLL ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ── MOBILE MENU ── */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = menuToggle.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('#mobileMenu a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

function observeRevealElements() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ── PRODUCTS DATA ── */
const products = [
  { id: 1, name: 'Body Alcinha Clássico', category: 'alca',     price: 89.90,  original: null,   badge: 'Mais Vendido', sizes: ['P','M','G','GG'] },
  { id: 2, name: 'Body Alcinha Rendado',  category: 'alca',     price: 109.90, original: 129.90, badge: 'Sale',         sizes: ['P','M','G'] },
  { id: 3, name: 'Body Ombro a Ombro',    category: 'sem-alca', price: 99.90,  original: null,   badge: null,           sizes: ['P','M','G','GG'] },
  { id: 4, name: 'Body Manga Longa',      category: 'manga',    price: 119.90, original: null,   badge: 'Novo',         sizes: ['P','M','G'] },
  { id: 5, name: 'Body Basic Alcinha',    category: 'alca',     price: 79.90,  original: null,   badge: null,           sizes: ['P','M','G','GG'] },
  { id: 6, name: 'Body Cropped Sem Alça', category: 'sem-alca', price: 95.90,  original: 110.00, badge: 'Sale',         sizes: ['P','M','G'] },
  { id: 7, name: 'Body Tricot Manga',     category: 'manga',    price: 139.90, original: null,   badge: 'Novo',         sizes: ['P','M','G'] },
  { id: 8, name: 'Body Alcinha Cavado',   category: 'alca',     price: 89.90,  original: null,   badge: null,           sizes: ['P','M','G','GG'] },
];

/* ── SVG PATTERN THUMBNAILS ── */
const patterns = [
  `<svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 30 C65 30 40 75 40 130 C40 190 65 260 100 300 C135 260 160 190 160 130 C160 75 135 30 100 30Z" stroke="#333" stroke-width="1.5" fill="none"/>
    <path d="M75 70 L75 195 C75 215 87 235 100 235 C113 235 125 215 125 195 L125 70" stroke="#555" stroke-width="1" fill="none"/>
  </svg>`,
  `<svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="60" width="100" height="200" rx="8" stroke="#333" stroke-width="1.5" fill="none"/>
    <path d="M50 90 C70 78 130 78 150 90" stroke="#555" stroke-width="1" fill="none"/>
  </svg>`,
  `<svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 80 L55 120 L35 220 L60 220 L72 160 L72 280 L128 280 L128 160 L140 220 L165 220 L145 120 L120 80Z" stroke="#333" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="55" r="24" stroke="#333" stroke-width="1.5" fill="none"/>
  </svg>`,
  `<svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 30 C65 30 40 75 40 130 C40 190 65 260 100 300 C135 260 160 190 160 130 C160 75 135 30 100 30Z" stroke="#444" stroke-width="1" fill="none"/>
    <circle cx="100" cy="130" r="30" stroke="#555" stroke-width="0.8" fill="none" stroke-dasharray="4 4"/>
  </svg>`,
];

/* ── FILTER ── */
let currentFilter = 'todos';

window.setFilter = function(btn, filter) {
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  renderProducts();
};

window.filterProducts = function(cat) {
  currentFilter = cat;
  document.querySelectorAll('.filter-tab').forEach(b => {
    const label = b.textContent.toLowerCase();
    const match = cat === 'todos'
      ? b.textContent === 'Todos'
      : label.includes(cat.replace('-', ' '));
    b.classList.toggle('active', match);
  });
  renderProducts();
  document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
};

/* ── RENDER PRODUCTS ── */
function fmt(n) { return n.toFixed(2).replace('.', ','); }

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list = currentFilter === 'todos'
    ? products
    : products.filter(p => p.category === currentFilter);

  grid.innerHTML = list.map((p, i) => `
    <div class="product-card reveal" style="transition-delay:${i * 0.08}s">
      <div class="product-img">
        <div class="product-img-bg">${patterns[i % patterns.length]}</div>
        ${p.badge ? `<div class="product-tag-badge">${p.badge}</div>` : ''}
        <div class="product-actions">
          <button class="add-cart-btn" onclick="addToCart(${p.id})">Adicionar ao Carrinho</button>
          <button class="wish-btn">♡</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <div class="product-price">
            ${p.original ? `<span class="original">R$ ${fmt(p.original)}</span>` : ''}
            R$ ${fmt(p.price)}
          </div>
          <div class="product-sizes">
            ${p.sizes.map(s => `<div class="size-dot">${s}</div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe newly added elements
  grid.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
    setTimeout(() => el.classList.add('visible'), 50);
  });

  bindCursorHovers();
}

/* ── CART STATE ── */
let cart = [];

window.addToCart = function(id) {
  const product  = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  openCart();
};

window.removeFromCart = function(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
};

function updateCartUI() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = `R$ ${fmt(total)}`;

  const body = document.getElementById('cartBody');

  if (cart.length === 0) {
    body.classList.remove('has-items');
    body.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="1.5"/>
          <path d="M30 40 L40 60 L60 60 L70 40" stroke="currentColor" stroke-width="1.5" fill="none"/>
          <path d="M35 40 L65 40" stroke="currentColor" stroke-width="1.5"/>
        </svg>
        <p class="cart-empty-title">Seu carrinho está vazio</p>
        <p class="cart-empty-sub">Adicione produtos para continuar</p>
      </div>`;
    return;
  }

  body.classList.add('has-items');
  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-thumb">
        ${patterns[item.id % patterns.length]}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-qty">Qtd: ${item.qty}</div>
        <div class="cart-item-price">R$ ${fmt(item.price * item.qty)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  bindCursorHovers();
}

/* ── CART DRAWER ── */
window.openCart = function() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
};

window.closeCart = function() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
};

/* ── CHECKOUT via WhatsApp ── */
window.checkout = function() {
  if (cart.length === 0) { alert('Seu carrinho está vazio!'); return; }
  const lines = cart.map(i => `${i.name} (x${i.qty}) - R$ ${fmt(i.price * i.qty)}`).join('%0A');
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const msg   = `Olá! Finalizei meu pedido no site e gostaria de finalizar meu pedido:%0A%0A${lines}%0A%0ATotal: R$ ${fmt(total)}`;
  window.open(`https://wa.me/5516997516125?text=${msg}`, '_blank');
};

/* ── NEWSLETTER ── */
window.subscribeNewsletter = function() {
  const input = document.getElementById('emailInput');
  const email = input.value.trim();
  if (!email || !email.includes('@')) {
    alert('Digite um e-mail válido!');
    return;
  }
  alert(`Obrigada! ${email} foi cadastrado com sucesso. 🖤`);
  input.value = '';
};

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  observeRevealElements();
  bindCursorHovers();
});
