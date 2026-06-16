const Menu = {
  activeCategory: 'All',

  init() {
    this.renderTabs();
    this.renderGrid();
  },

  imgHtml(src, alt) {
    const fallback = Seed.getPlaceholder('Daily / Simple');
    return `<img src="${src}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'">`;
  },

  renderTabs() {
    const tabs = document.getElementById('category-tabs');
    const categories = ['All', ...Seed.CATEGORIES];

    tabs.innerHTML = categories.map(cat => `
      <button class="cat-tab ${cat === this.activeCategory ? 'active' : ''}" data-category="${this.escape(cat)}">
        ${this.escape(cat)}
      </button>
    `).join('');

    tabs.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeCategory = btn.dataset.category;
        this.renderTabs();
        this.renderGrid();
        btn.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
      });
    });
  },

  renderGrid() {
    const grid = document.getElementById('menu-grid');
    let items = Storage.getMenu();

    if (this.activeCategory !== 'All') {
      items = items.filter(i => i.category === this.activeCategory);
    }

    if (items.length === 0) {
      grid.innerHTML = '<p class="cart-empty">No items in this category.</p>';
      return;
    }

    grid.innerHTML = items.map(item => {
      const src = Storage.getImageSrc(item);
      return `
      <div class="menu-card" data-id="${item.id}">
        ${this.imgHtml(src, this.escape(item.name))}
        <div class="menu-card-info">
          <h3>${this.escape(item.name)}</h3>
          <div class="price">${Storage.formatCurrency(item.price)}</div>
          <div class="best-price-tag">Best Price</div>
          <div class="category-tag">${this.escape(item.category)}</div>
        </div>
      </div>`;
    }).join('');

    grid.querySelectorAll('.menu-card').forEach(card => {
      card.addEventListener('click', () => {
        const item = Storage.getMenu().find(i => i.id === card.dataset.id);
        if (item) Cart.addItem(item);
      });
    });
  },

  refresh() {
    this.renderTabs();
    this.renderGrid();
  },

  escape(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};
