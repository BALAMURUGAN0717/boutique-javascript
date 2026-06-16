const Cart = {
  items: [],

  init() {
    this.items = Storage.getCart();
    this.bindEvents();
    this.render();
  },

  bindEvents() {
    ['', '-sidebar'].forEach(suffix => {
      const pay = document.getElementById('btn-pay' + suffix);
      const print = document.getElementById('btn-print' + suffix);
      const clear = document.getElementById('btn-clear' + suffix);
      if (pay) pay.addEventListener('click', () => this.openPayment());
      if (print) print.addEventListener('click', () => this.printBill());
      if (clear) clear.addEventListener('click', () => this.clearCart());
    });

    document.getElementById('qr-cancel').addEventListener('click', () => this.closePayment());
    document.getElementById('qr-confirm').addEventListener('click', () => this.completePayment());
  },

  addItem(menuItem) {
    const existing = this.items.find(i => i.id === menuItem.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        qty: 1
      });
    }
    this.save();
    this.render();
    App.showToast('Added to cart: ' + menuItem.name);
  },

  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      this.items = this.items.filter(i => i.id !== id);
    }
    this.save();
    this.render();
  },

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  getCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  save() {
    Storage.setCart(this.items);
  },

  clearCart() {
    if (this.items.length === 0) return;
    if (!confirm('Clear all items from cart?')) return;
    this.items = [];
    this.save();
    this.render();
    App.showToast('Cart cleared');
  },

  render() {
    const html = this.items.length === 0
      ? '<p class="cart-empty">Cart is empty.<br>Click menu items to add.</p>'
      : this.items.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-info">
            <div class="name">${this.escape(item.name)}</div>
            <div class="unit-price">${Storage.formatCurrency(item.price)} each</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-action="minus" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
          </div>
          <div class="line-total">${Storage.formatCurrency(item.price * item.qty)}</div>
        </div>
      `).join('');

    const containers = [
      document.getElementById('cart-items'),
      document.getElementById('cart-items-sidebar')
    ];
    containers.forEach(el => {
      if (el) el.innerHTML = html;
    });

    const total = Storage.formatCurrency(this.getTotal());
    document.getElementById('cart-total').textContent = total;
    document.getElementById('cart-total-sidebar').textContent = total;
    const count = this.getCount();
    document.getElementById('cart-badge').textContent = count;
    const bottomBadge = document.getElementById('bottom-cart-badge');
    if (bottomBadge) bottomBadge.textContent = count;

    const mobileBar = document.getElementById('mobile-cart-bar');
    const mobileCount = document.getElementById('mobile-cart-count');
    const mobileTotal = document.getElementById('mobile-cart-total');
    if (mobileBar) {
      if (count > 0 && App.currentView === 'shop') {
        mobileBar.classList.remove('hidden');
        mobileCount.textContent = count + (count === 1 ? ' item' : ' items');
        mobileTotal.textContent = total;
      } else {
        mobileBar.classList.add('hidden');
      }
    }

    containers.forEach(el => {
      if (!el) return;
      el.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.id;
          const delta = btn.dataset.action === 'plus' ? 1 : -1;
          this.updateQty(id, delta);
        });
      });
    });
  },

  openPayment() {
    if (this.items.length === 0) {
      App.showToast('Cart is empty');
      return;
    }
    const settings = Storage.getSettings();
    if (!settings.upiId) {
      App.showToast('Set UPI ID in Admin settings first');
      return;
    }

    const total = this.getTotal();
    document.getElementById('qr-amount').textContent = Storage.formatCurrency(total);

    const qrContainer = document.getElementById('qr-code');
    qrContainer.innerHTML = '';

    const upiUrl = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(settings.shopName)}&am=${total.toFixed(2)}&cu=INR`;

    new QRCode(qrContainer, {
      text: upiUrl,
      width: 200,
      height: 200,
      colorDark: '#2c1810',
      colorLight: '#ffffff'
    });

    document.getElementById('qr-modal').classList.remove('hidden');
  },

  closePayment() {
    document.getElementById('qr-modal').classList.add('hidden');
    document.getElementById('qr-code').innerHTML = '';
  },

  completePayment() {
    const sale = {
      id: Storage.generateId(),
      timestamp: new Date().toISOString(),
      date: Storage.formatDate(new Date()),
      items: this.items.map(i => ({ ...i })),
      total: this.getTotal()
    };
    Storage.addSale(sale);
    this.items = [];
    this.save();
    this.render();
    this.closePayment();
    App.showToast('Payment recorded! Bill saved.');
    if (typeof Reports !== 'undefined') Reports.refresh();
  },

  printBill() {
    if (this.items.length === 0) {
      App.showToast('Cart is empty');
      return;
    }
    const settings = Storage.getSettings();
    document.getElementById('print-shop-name').textContent = settings.shopName;
    document.getElementById('print-shop-phone').textContent = settings.shopPhone || '';
    document.getElementById('print-date').textContent = new Date().toLocaleString('en-IN');

    const tbody = document.getElementById('print-items');
    tbody.innerHTML = this.items.map(item => `
      <tr>
        <td>${this.escape(item.name)}</td>
        <td>${item.qty}</td>
        <td>${Storage.formatCurrency(item.price)}</td>
        <td>${Storage.formatCurrency(item.price * item.qty)}</td>
      </tr>
    `).join('');

    document.getElementById('print-total').textContent = Storage.formatCurrency(this.getTotal());
    window.print();
  },

  escape(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};
