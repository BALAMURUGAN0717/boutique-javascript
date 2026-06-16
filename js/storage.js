const Storage = {
  KEYS: {
    MENU: 'boutique_menu',
    SALES: 'boutique_sales',
    CART: 'boutique_cart',
    SETTINGS: 'boutique_settings',
    SEEDED: 'boutique_seeded',
    IMAGE_VERSION: 'boutique_image_version',
    CATALOG_VERSION: 'boutique_catalog_version'
  },

  getImageSrc(item) {
    return item.image || Seed.getPlaceholder(item.category);
  },

  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  getMenu() {
    return this.get(this.KEYS.MENU) || [];
  },

  setMenu(menu) {
    this.set(this.KEYS.MENU, menu);
  },

  getSales() {
    return this.get(this.KEYS.SALES) || [];
  },

  addSale(sale) {
    const sales = this.getSales();
    sales.push(sale);
    this.set(this.KEYS.SALES, sales);
  },

  getCart() {
    return this.get(this.KEYS.CART) || [];
  },

  setCart(cart) {
    this.set(this.KEYS.CART, cart);
  },

  getSettings() {
    return this.get(this.KEYS.SETTINGS) || {
      shopName: 'Boutique Chudithar Shop',
      shopPhone: '',
      upiId: '',
      adminPin: '1234'
    };
  },

  setSettings(settings) {
    this.set(this.KEYS.SETTINGS, settings);
  },

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  },

  formatDate(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.toISOString().slice(0, 10);
  },

  formatCurrency(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }
};
