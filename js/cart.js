// ============================================
// CART MODULE - WhatsApp & Email Smart Cart
// ============================================

const WHATSAPP_NUMBER = '917942868565';
const EMAIL_ADDRESS = 'srithichatterjee@gmail.com';

class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('altc-cart') || '[]');
    this.channel = 'whatsapp'; // 'whatsapp' or 'email'
    this.init();
  }

  init() {
    this.updateBadge();
    this.renderCart();
    this.bindEvents();
  }

  bindEvents() {
    // Nav cart button toggle
    const navCartBtn = document.getElementById('nav-cart-btn');
    if (navCartBtn) navCartBtn.addEventListener('click', () => this.toggleSidebar());

    // Legacy cart float toggle (if present)
    const cartFloat = document.getElementById('cart-float');
    if (cartFloat) cartFloat.addEventListener('click', () => this.toggleSidebar());

    // Cart overlay close
    const overlay = document.getElementById('cart-overlay');
    if (overlay) overlay.addEventListener('click', () => this.closeSidebar());

    // Cart close button
    const closeBtn = document.getElementById('cart-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeSidebar());

    // Channel toggle in cart
    document.querySelectorAll('.cart-channel-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.channel = e.currentTarget.dataset.channel;
        this.updateChannelUI();
      });
    });

    // Checkout button
    const checkoutBtn = document.getElementById('cart-checkout');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => this.checkout());
  }

  addItem(product, qty = 1) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        category: product.categoryLabel || product.category,
        size: product.size,
        moq: product.moq,
        image: product.image,
        qty: qty
      });
    }
    this.save();
    this.updateBadge();
    this.renderCart();
    this.showToast(`${product.name} added to inquiry`);
  }

  removeItem(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
    this.updateBadge();
    this.renderCart();
  }

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
      this.save();
      this.renderCart();
    }
  }

  save() {
    localStorage.setItem('altc-cart', JSON.stringify(this.items));
  }

  updateBadge() {
    const count = this.items.reduce((sum, i) => sum + i.qty, 0);
    // Update nav cart badge
    const navBadge = document.querySelector('.nav-cart-badge');
    if (navBadge) {
      navBadge.textContent = count;
      navBadge.classList.toggle('visible', count > 0);
    }
    // Update legacy floating cart badge
    const badge = document.querySelector('.cart-badge');
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('visible', count > 0);
    }
  }

  toggleSidebar() {
    document.getElementById('cart-sidebar')?.classList.toggle('open');
    document.getElementById('cart-overlay')?.classList.toggle('open');
    document.body.style.overflow = document.getElementById('cart-sidebar')?.classList.contains('open') ? 'hidden' : '';
  }

  closeSidebar() {
    document.getElementById('cart-sidebar')?.classList.remove('open');
    document.getElementById('cart-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  updateChannelUI() {
    document.querySelectorAll('.cart-channel-btn').forEach(btn => {
      btn.classList.remove('active-whatsapp', 'active-email');
      if (btn.dataset.channel === this.channel) {
        btn.classList.add(this.channel === 'whatsapp' ? 'active-whatsapp' : 'active-email');
      }
    });
  }

  renderCart() {
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <p>Your cart is empty</p>
          <p style="font-size: 0.8rem; margin-top: 8px;">Add products to get a quote</p>
        </div>`;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    container.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%231a1a1a%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 fill=%22%23C9A54E%22 font-size=%2214%22 font-family=%22Georgia,serif%22 font-weight=%22700%22 text-anchor=%22middle%22 dy=%22.35em%22>AL</text></svg>'">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price" style="font-size:0.72rem;color:var(--gold);font-style:italic;">Price on Request · ${item.category || ''}</div>
        </div>
        <div class="cart-item-qty">
          <button onclick="window.cart.updateQty('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="window.cart.updateQty('${item.id}', 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="window.cart.removeItem('${item.id}')">✕</button>
      </div>
    `).join('');
  }

  generateMessage() {
    if (this.items.length === 0) return '';
    let msg = 'Hello Asta Lakshmi Trading Company,%0A%0AI am interested in the following products (please share your best rates):%0A%0A';
    this.items.forEach((item, i) => {
      msg += `${i + 1}. ${item.name} - Qty: ${item.qty}%0A`;
    });
    msg += '%0APlease provide the best quote at your earliest convenience.%0A%0AThank you.';
    return msg;
  }

  checkout() {
    if (this.items.length === 0) return;

    if (this.channel === 'whatsapp') {
      const msg = this.generateMessage();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    } else {
      const subject = encodeURIComponent('Product Inquiry - Asta Lakshmi Trading Company');
      let body = 'Hello Asta Lakshmi Trading Company,\n\nI am interested in the following products (please share your best rates):\n\n';
      this.items.forEach((item, i) => {
        body += `${i + 1}. ${item.name} - Qty: ${item.qty}\n`;
      });
      body += '\nPlease provide the best quote at your earliest convenience.\n\nThank you.';
      window.open(`mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(body)}`, '_blank');
    }
  }

  // Single product quick quote
  quickQuote(product, channel = 'whatsapp') {
    const msg = `Hello Asta Lakshmi Trading,%0A%0AI am interested in ${product.name}.%0ASize: ${product.size}%0AMOQ: ${product.moq}%0A%0APlease provide your best price and availability.`;
    
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    } else {
      const subject = encodeURIComponent(`Inquiry: ${product.name} - Asta Lakshmi Trading`);
      let body = `Hello Asta Lakshmi Trading Company,\n\nI am interested in ${product.name}.\nSize: ${product.size}\nMOQ: ${product.moq}\n\nPlease provide your best price and availability.\n\nThank you.`;
      window.open(`mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(body)}`, '_blank');
    }
  }

  showToast(text) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✓</span> ${text}`;
    toast.style.cssText = `
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
      background: #25D366; color: #fff; padding: 12px 28px; border-radius: 50px;
      font-size: 0.9rem; font-weight: 600; z-index: 9999; box-shadow: 0 8px 30px rgba(0,0,0,0.3);
      animation: toastSlide 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }
}

// Toast animation
const style = document.createElement('style');
style.textContent = `@keyframes toastSlide { from { transform: translateX(-50%) translateY(20px); opacity: 0; } to { transform: translateX(-50%) translateY(0); opacity: 1; } }`;
document.head.appendChild(style);

export default Cart;
export { WHATSAPP_NUMBER, EMAIL_ADDRESS };
