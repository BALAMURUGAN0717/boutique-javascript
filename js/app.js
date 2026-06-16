const App = {
  pendingView: null,
  toastTimer: null,
  currentView: 'shop',

  init() {
    Seed.init();
    this.updateShopName();
    this.bindNavigation();
    this.bindBottomNav();
    this.bindMobileCartBar();
    this.bindPinModal();
    Cart.init();
    Menu.init();
    Admin.init();
    Reports.init();
    this.showView('shop');
  },

  updateShopName() {
    const settings = Storage.getSettings();
    document.getElementById('shop-name-display').textContent = settings.shopName;
  },

  bindNavigation() {
    document.querySelectorAll('.header-nav .nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.navigateTo(btn.dataset.view));
    });
  },

  bindBottomNav() {
    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.navigateTo(btn.dataset.view));
    });
  },

  bindMobileCartBar() {
    const btn = document.getElementById('mobile-cart-btn');
    if (btn) btn.addEventListener('click', () => this.navigateTo('cart'));
  },

  navigateTo(view) {
    if (view === 'admin' || view === 'reports') {
      if (!this.isAuthenticated()) {
        this.pendingView = view;
        this.openPinModal();
        return;
      }
    }
    this.showView(view);
  },

  bindPinModal() {
    document.getElementById('pin-submit').addEventListener('click', () => this.submitPin());
    document.getElementById('pin-cancel').addEventListener('click', () => this.closePinModal());
    document.getElementById('pin-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.submitPin();
    });
  },

  isAuthenticated() {
    return sessionStorage.getItem('boutique_auth') === 'true';
  },

  openPinModal() {
    document.getElementById('pin-input').value = '';
    document.getElementById('pin-error').textContent = '';
    document.getElementById('pin-modal').classList.remove('hidden');
    document.getElementById('pin-input').focus();
  },

  closePinModal() {
    document.getElementById('pin-modal').classList.add('hidden');
    this.pendingView = null;
  },

  submitPin() {
    const pin = document.getElementById('pin-input').value;
    const settings = Storage.getSettings();

    if (pin === settings.adminPin) {
      sessionStorage.setItem('boutique_auth', 'true');
      const target = this.pendingView;
      document.getElementById('pin-modal').classList.add('hidden');
      this.pendingView = null;
      if (target) this.showView(target);
    } else {
      document.getElementById('pin-error').textContent = 'Incorrect PIN';
    }
  },

  showView(viewName) {
    this.currentView = viewName;

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn, .bottom-nav-btn').forEach(b => b.classList.remove('active'));

    const view = document.getElementById('view-' + viewName);
    if (view) view.classList.add('active');

    document.querySelectorAll(`[data-view="${viewName}"]`).forEach(btn => {
      btn.classList.add('active');
    });

    if (viewName === 'admin') {
      Admin.loadSettingsForm();
      Admin.renderTable();
    }
    if (viewName === 'reports') {
      Reports.refresh();
    }

    Cart.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
