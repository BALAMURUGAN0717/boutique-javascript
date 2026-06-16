const Admin = {
  editingId: null,
  pendingImage: null,

  init() {
    this.populateCategorySelect();
    this.bindEvents();
    this.loadSettingsForm();
    this.renderTable();
  },

  bindEvents() {
    document.getElementById('btn-add-item').addEventListener('click', () => this.openForm());
    document.getElementById('item-cancel').addEventListener('click', () => this.closeForm());
    document.getElementById('item-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveItem();
    });
    document.getElementById('item-image').addEventListener('change', (e) => this.handleImageFile(e));
    document.getElementById('item-image-url').addEventListener('input', (e) => this.handleImageUrl(e));
    document.getElementById('admin-search').addEventListener('input', (e) => {
      this.renderTable(e.target.value);
    });
    document.getElementById('settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveSettings();
    });
  },

  populateCategorySelect() {
    const select = document.getElementById('item-category');
    select.innerHTML = Seed.CATEGORIES.map(cat =>
      `<option value="${cat}">${cat}</option>`
    ).join('');
  },

  loadSettingsForm() {
    const s = Storage.getSettings();
    document.getElementById('setting-shop-name').value = s.shopName || '';
    document.getElementById('setting-shop-phone').value = s.shopPhone || '';
    document.getElementById('setting-upi-id').value = s.upiId || '';
    document.getElementById('setting-admin-pin').value = s.adminPin || '';
  },

  saveSettings() {
    const settings = {
      shopName: document.getElementById('setting-shop-name').value.trim() || 'Boutique Chudithar Shop',
      shopPhone: document.getElementById('setting-shop-phone').value.trim(),
      upiId: document.getElementById('setting-upi-id').value.trim(),
      adminPin: document.getElementById('setting-admin-pin').value.trim() || '1234'
    };
    Storage.setSettings(settings);
    App.updateShopName();
    App.showToast('Settings saved');
  },

  imgHtml(src) {
    const fallback = Seed.getPlaceholder('Daily / Simple');
    return `<img src="${src}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'">`;
  },

  renderTable(search = '') {
    const tbody = document.getElementById('admin-table-body');
    let items = Storage.getMenu();

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
      );
    }

    tbody.innerHTML = items.map(item => `
      <tr>
        <td data-label="Image">${this.imgHtml(Storage.getImageSrc(item))}</td>
        <td data-label="Name">${this.escape(item.name)}</td>
        <td data-label="Category">${this.escape(item.category)}</td>
        <td data-label="Price">${Storage.formatCurrency(item.price)}</td>
        <td data-label="Actions" class="admin-actions">
          <button class="btn btn-secondary btn-edit" data-id="${item.id}">Edit</button>
          <button class="btn btn-danger btn-delete" data-id="${item.id}">Delete</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.btn-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = Storage.getMenu().find(i => i.id === btn.dataset.id);
        if (item) this.openForm(item);
      });
    });

    tbody.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', () => this.deleteItem(btn.dataset.id));
    });
  },

  openForm(item = null) {
    this.editingId = item ? item.id : null;
    this.pendingImage = null;
    document.getElementById('item-modal-title').textContent = item ? 'Edit Item' : 'Add Item';
    document.getElementById('item-id').value = item ? item.id : '';
    document.getElementById('item-name').value = item ? item.name : '';
    document.getElementById('item-category').value = item ? item.category : Seed.CATEGORIES[0];
    document.getElementById('item-price').value = item ? item.price : 0;
    document.getElementById('item-image').value = '';

    const isUrl = item && item.image && (item.image.startsWith('http://') || item.image.startsWith('https://'));
    document.getElementById('item-image-url').value = isUrl ? item.image : '';

    this.updatePreview(item ? item.image : null);
    document.getElementById('item-modal').classList.remove('hidden');
  },

  closeForm() {
    document.getElementById('item-modal').classList.add('hidden');
    this.editingId = null;
    this.pendingImage = null;
  },

  updatePreview(src) {
    const preview = document.getElementById('item-image-preview');
    if (src) {
      preview.innerHTML = this.imgHtml(src);
    } else {
      preview.innerHTML = '';
    }
  },

  handleImageUrl(e) {
    const url = e.target.value.trim();
    if (!url) {
      if (!this.pendingImage) this.updatePreview(null);
      return;
    }
    this.pendingImage = url;
    this.updatePreview(url);
    document.getElementById('item-image').value = '';
  },

  handleImageFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 500000) {
      App.showToast('Image too large. Use under 500KB.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      this.pendingImage = ev.target.result;
      document.getElementById('item-image-url').value = '';
      this.updatePreview(this.pendingImage);
    };
    reader.readAsDataURL(file);
  },

  saveItem() {
    const name = document.getElementById('item-name').value.trim();
    const category = document.getElementById('item-category').value;
    const price = parseFloat(document.getElementById('item-price').value) || 0;
    const urlInput = document.getElementById('item-image-url').value.trim();

    if (!name) {
      App.showToast('Name is required');
      return;
    }

    let image = this.pendingImage || urlInput || null;

    const menu = Storage.getMenu();

    if (this.editingId) {
      const idx = menu.findIndex(i => i.id === this.editingId);
      if (idx !== -1) {
        menu[idx].name = name;
        menu[idx].category = category;
        menu[idx].price = price;
        if (image) menu[idx].image = image;
      }
    } else {
      menu.push({
        id: Storage.generateId(),
        name,
        category,
        price,
        image: image || Seed.getWebImage(category)
      });
    }

    const wasEdit = !!this.editingId;
    Storage.setMenu(menu);
    this.closeForm();
    this.renderTable();
    Menu.refresh();
    App.showToast(wasEdit ? 'Item updated' : 'Item added');
  },

  deleteItem(id) {
    const item = Storage.getMenu().find(i => i.id === id);
    if (!item) return;
    if (!confirm(`Delete "${item.name}"?`)) return;

    const menu = Storage.getMenu().filter(i => i.id !== id);
    Storage.setMenu(menu);
    this.renderTable(document.getElementById('admin-search').value);
    Menu.refresh();
    App.showToast('Item deleted');
  },

  escape(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};
