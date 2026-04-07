// ============================================
// MAIN MODULE - Navigation, Init, Shared Logic
// ============================================
import Cart from './cart.js';
import { initAnimations, initParticles, animateGrid } from './animations.js';
import PRODUCTS from './products.js';

// Make cart globally accessible
window.cart = new Cart();
window.PRODUCTS = PRODUCTS;

// --- Navbar scroll effect ---
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  const toggle = document.querySelector('.mobile-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      if (links.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
    // Close on link click
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }));
  }
}

// --- Active nav link ---
function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active');
    const href = a.getAttribute('href');
    if (path.endsWith(href) || (path === '/' && href === 'index.html') || (path.endsWith('/') && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// --- Product card rendering ---
window.renderProductCards = function(container, products, limit) {
  const list = limit ? products.slice(0, limit) : products;
  container.innerHTML = list.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-card-img-wrapper">
        ${p.badge ? `<span class="product-card-badge">${p.badge}</span>` : ''}
        <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 600 340%22><defs><linearGradient id=%22bg%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22><stop offset=%220%25%22 style=%22stop-color:%230d0d0d%22/><stop offset=%22100%25%22 style=%22stop-color:%231a1a1a%22/></linearGradient></defs><rect fill=%22url(%23bg)%22 width=%22600%22 height=%22340%22/><text x=%22300%22 y=%22160%22 fill=%22%23C9A54E%22 font-size=%2220%22 font-family=%22Georgia,serif%22 font-weight=%22700%22 text-anchor=%22middle%22>${encodeURIComponent(p.name)}</text><text x=%22300%22 y=%22190%22 fill=%22%23888%22 font-size=%2211%22 font-family=%22sans-serif%22 text-anchor=%22middle%22 letter-spacing=%223%22>ASTA LAKSHMI TRADING</text></svg>'">
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${p.categoryLabel}</div>
        <h3 class="product-card-title">${p.name}</h3>
        <div class="product-card-specs">
          <span class="spec-tag">Size: ${p.size}</span>
          <span class="spec-tag">HSN: ${p.hsn}</span>
          <span class="spec-tag">MOQ: ${p.moq}</span>
        </div>
        <div class="product-card-price">₹${p.price.toLocaleString('en-IN')} <span>/ ${p.priceUnit}</span></div>
        <div class="product-card-footer">
          <button class="btn btn-primary btn-sm" onclick="window.cart.addItem(window.PRODUCTS.find(x=>x.id==='${p.id}'))">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add to Cart
          </button>
          <button class="btn btn-outline btn-sm" onclick="window.openProductModal('${p.id}')">Details</button>
        </div>
      </div>
    </div>
  `).join('');
};

// --- Product modal ---
window.openProductModal = function(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const overlay = document.getElementById('product-modal');
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="modal">
      <button class="modal-close" onclick="document.getElementById('product-modal').classList.remove('active')">✕</button>
      <img class="modal-img" src="${p.image}" alt="${p.name}"
        onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 600 340%22><defs><linearGradient id=%22bg%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22><stop offset=%220%25%22 style=%22stop-color:%230d0d0d%22/><stop offset=%22100%25%22 style=%22stop-color:%231a1a1a%22/></linearGradient></defs><rect fill=%22url(%23bg)%22 width=%22600%22 height=%22340%22/><text x=%22300%22 y=%22160%22 fill=%22%23C9A54E%22 font-size=%2224%22 font-family=%22Georgia,serif%22 font-weight=%22700%22 text-anchor=%22middle%22>${encodeURIComponent(p.name)}</text><text x=%22300%22 y=%22195%22 fill=%22%23888%22 font-size=%2212%22 font-family=%22sans-serif%22 text-anchor=%22middle%22 letter-spacing=%223%22>ASTA LAKSHMI TRADING</text></svg>'">
      <div class="modal-body">
        <div class="modal-category">${p.categoryLabel}</div>
        <h2 class="modal-title">${p.name}</h2>
        <div class="modal-price">₹${p.price.toLocaleString('en-IN')} <span style="font-size:0.9rem;color:#888">/ ${p.priceUnit}</span></div>
        <div class="modal-specs">
          <div class="modal-spec"><div class="modal-spec-label">Size</div><div class="modal-spec-value">${p.size}</div></div>
          <div class="modal-spec"><div class="modal-spec-label">HSN Code</div><div class="modal-spec-value">${p.hsn}</div></div>
          <div class="modal-spec"><div class="modal-spec-label">Min Order</div><div class="modal-spec-value">${p.moq}</div></div>
          <div class="modal-spec"><div class="modal-spec-label">Category</div><div class="modal-spec-value">${p.categoryLabel}</div></div>
        </div>
        <p class="modal-desc">${p.description}</p>
        <div class="qty-selector">
          <label>Quantity:</label>
          <input type="number" class="qty-input" id="modal-qty" value="1" min="1">
          <span style="color:#888;font-size:0.85rem">${p.priceUnit}(s)</span>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" onclick="window.cart.addItem(window.PRODUCTS.find(x=>x.id==='${p.id}'), parseInt(document.getElementById('modal-qty').value)||1); document.getElementById('product-modal').classList.remove('active');">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add to Cart
          </button>
          <button class="btn btn-whatsapp" onclick="window.cart.quickQuote(window.PRODUCTS.find(x=>x.id==='${p.id}'), 'whatsapp')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.615-1.46A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.16 0-4.16-.684-5.8-1.846l-.416-.296-2.735.866.72-2.633-.325-.432A9.723 9.723 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z"/></svg>
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  `;
  overlay.classList.add('active');
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
};

// --- Product filter (products page) ---
window.initProductFilter = function() {
  const btns = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('products-grid');
  if (!btns.length || !grid) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      const filtered = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
      window.renderProductCards(grid, filtered);
      animateGrid(grid);
    });
  });

  // initial render
  window.renderProductCards(grid, PRODUCTS);
  animateGrid(grid);
};

// --- Contact form handler ---
window.initContactForm = function() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  let channel = 'whatsapp';
  document.querySelectorAll('.channel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      channel = btn.dataset.channel;
      document.querySelectorAll('.channel-btn').forEach(b => b.classList.remove('active-whatsapp', 'active-email'));
      btn.classList.add(channel === 'whatsapp' ? 'active-whatsapp' : 'active-email');
    });
  });

  // --- Multi-product row logic ---
  const productList = document.getElementById('multi-product-list');
  const addBtn = document.getElementById('btn-add-product');

  function createProductRow() {
    const row = document.createElement('div');
    row.className = 'multi-product-row';
    row.innerHTML = `
      <select class="form-select multi-product-select" required>
        <option value="">Select a product</option>
        <option value="Anthracite Coal">Anthracite Coal</option>
        <option value="Imported Coal">Imported Coal (SA/USA/AUS)</option>
        <option value="Met Coke">Metallurgical Coke</option>
        <option value="Coking Coal">Coking Coal</option>
        <option value="Anthracite Filter Media">Anthracite Filter Media</option>
        <option value="Carbon Filter Media">Carbon Filter Media</option>
        <option value="Quartz Minerals">Quartz & Minerals</option>
        <option value="Other">Other / Custom Requirement</option>
      </select>
      <input class="form-input multi-product-qty" type="text" placeholder="Qty (e.g. 50 Tonnes)">
      <button type="button" class="multi-product-remove" title="Remove">✕</button>
    `;
    row.querySelector('.multi-product-remove').addEventListener('click', () => {
      row.style.animation = 'fadeSlideOut 0.25s ease forwards';
      setTimeout(() => {
        row.remove();
        updateRemoveButtons();
      }, 250);
    });
    return row;
  }

  function updateRemoveButtons() {
    const rows = productList.querySelectorAll('.multi-product-row');
    rows.forEach((row, i) => {
      const removeBtn = row.querySelector('.multi-product-remove');
      removeBtn.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
    });
  }

  if (addBtn && productList) {
    // Bind remove for the first row's button
    const firstRemove = productList.querySelector('.multi-product-remove');
    if (firstRemove) {
      firstRemove.addEventListener('click', () => {
        const rows = productList.querySelectorAll('.multi-product-row');
        if (rows.length > 1) {
          firstRemove.closest('.multi-product-row').style.animation = 'fadeSlideOut 0.25s ease forwards';
          setTimeout(() => {
            firstRemove.closest('.multi-product-row')?.remove();
            updateRemoveButtons();
          }, 250);
        }
      });
    }

    addBtn.addEventListener('click', () => {
      const newRow = createProductRow();
      productList.appendChild(newRow);
      newRow.style.animation = 'fadeSlideIn 0.3s ease forwards';
      updateRemoveButtons();
      newRow.querySelector('.multi-product-select').focus();
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contact-name').value;
    const email = form.querySelector('#contact-email')?.value || '';
    const phone = form.querySelector('#contact-phone')?.value || '';
    const message = form.querySelector('#contact-message')?.value || '';

    // Gather all product rows
    const rows = form.querySelectorAll('.multi-product-row');
    let productsText = '';
    let productsPlain = '';
    let count = 0;
    rows.forEach(row => {
      const select = row.querySelector('.multi-product-select');
      const qtyInput = row.querySelector('.multi-product-qty');
      const product = select?.value || '';
      const qty = qtyInput?.value || '';
      if (product) {
        count++;
        productsText += `${count}. ${product}${qty ? ' - Qty: ' + qty : ''}%0A`;
        productsPlain += `${count}. ${product}${qty ? ' - Qty: ' + qty : ''}\n`;
      }
    });

    if (count === 0) {
      alert('Please select at least one product.');
      return;
    }

    if (channel === 'whatsapp') {
      const text = `Hello Asta Lakshmi Trading,%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0AProducts Interested:%0A${productsText}%0AMessage: ${message}%0A%0APlease respond at your earliest.`;
      window.open(`https://wa.me/917942868565?text=${text}`, '_blank');
    } else {
      const subject = encodeURIComponent(`Inquiry from ${name} - Asta Lakshmi Trading`);
      const body = encodeURIComponent(`Hello Asta Lakshmi Trading,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nProducts Interested:\n${productsPlain}\nMessage: ${message}\n\nPlease respond at your earliest.`);
      window.open(`mailto:srithichatterjee@gmail.com?subject=${subject}&body=${body}`, '_blank');
    }
  });
};

// --- Init everything on DOM ready ---
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  setActiveNav();
  initAnimations();
  initParticles();

  // Home page featured products
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    window.renderProductCards(featuredGrid, PRODUCTS, 8);
    animateGrid(featuredGrid);
  }

  // Products page
  if (document.getElementById('products-grid')) window.initProductFilter();

  // Contact page
  if (document.getElementById('contact-form')) window.initContactForm();
});
