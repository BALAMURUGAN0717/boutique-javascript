const Reports = {
  init() {
    const today = Storage.formatDate(new Date());
    document.getElementById('report-date').value = today;
    document.getElementById('report-month').value = today.slice(0, 7);

    document.querySelectorAll('.report-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.report-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.report-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('report-' + tab.dataset.report).classList.add('active');
      });
    });

    document.getElementById('report-date').addEventListener('change', () => this.renderDaily());
    document.getElementById('report-month').addEventListener('change', () => this.renderMonthly());
    document.getElementById('btn-export-daily').addEventListener('click', () => this.exportDaily());
    document.getElementById('btn-export-monthly').addEventListener('click', () => this.exportMonthly());

    this.refresh();
  },

  refresh() {
    this.renderDaily();
    this.renderMonthly();
  },

  getSalesForDate(dateStr) {
    return Storage.getSales().filter(s => s.date === dateStr);
  },

  getSalesForMonth(monthStr) {
    return Storage.getSales().filter(s => s.date.startsWith(monthStr));
  },

  summarize(sales) {
    const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
    const billCount = sales.length;
    const itemCounts = {};

    sales.forEach(sale => {
      sale.items.forEach(item => {
        const key = item.name;
        itemCounts[key] = (itemCounts[key] || 0) + item.qty;
      });
    });

    const topItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return { totalRevenue, billCount, topItems, sales };
  },

  renderDaily() {
    const date = document.getElementById('report-date').value;
    const sales = this.getSalesForDate(date);
    const summary = this.summarize(sales);

    document.getElementById('daily-summary').innerHTML = this.summaryCards(summary);
    document.getElementById('daily-details').innerHTML = this.salesDetails(summary);
  },

  renderMonthly() {
    const month = document.getElementById('report-month').value;
    const sales = this.getSalesForMonth(month);
    const summary = this.summarize(sales);

    document.getElementById('monthly-summary').innerHTML = this.summaryCards(summary);
    document.getElementById('monthly-details').innerHTML = this.salesDetails(summary);
  },

  summaryCards({ totalRevenue, billCount, topItems }) {
    let topHtml = '';
    if (topItems.length > 0) {
      topHtml = `<div class="top-items"><h4>Top Items</h4>${topItems.map(([name, qty]) =>
        `<div class="sale-row">${this.escape(name)} — ${qty} sold</div>`
      ).join('')}</div>`;
    }

    return `
      <div class="summary-card">
        <div class="value">${Storage.formatCurrency(totalRevenue)}</div>
        <div class="label">Total Revenue</div>
      </div>
      <div class="summary-card">
        <div class="value">${billCount}</div>
        <div class="label">Bills</div>
      </div>
      ${topHtml}
    `;
  },

  salesDetails({ sales }) {
    if (sales.length === 0) {
      return '<p class="cart-empty">No sales for this period.</p>';
    }

    return sales.map(sale => `
      <div class="sale-row">
        <strong>${new Date(sale.timestamp).toLocaleString('en-IN')}</strong> —
        ${Storage.formatCurrency(sale.total)}
        (${sale.items.length} item${sale.items.length !== 1 ? 's' : ''})
        <br>
        <small>${sale.items.map(i => `${i.name} x${i.qty}`).join(', ')}</small>
      </div>
    `).join('');
  },

  exportDaily() {
    const date = document.getElementById('report-date').value;
    const sales = this.getSalesForDate(date);
    this.downloadCSV(sales, `sales-daily-${date}.csv`);
  },

  exportMonthly() {
    const month = document.getElementById('report-month').value;
    const sales = this.getSalesForMonth(month);
    this.downloadCSV(sales, `sales-monthly-${month}.csv`);
  },

  downloadCSV(sales, filename) {
    if (sales.length === 0) {
      App.showToast('No sales to export');
      return;
    }

    const rows = [['Date', 'Time', 'Items', 'Total']];
    sales.forEach(sale => {
      const items = sale.items.map(i => `${i.name} x${i.qty}`).join('; ');
      rows.push([
        sale.date,
        new Date(sale.timestamp).toLocaleTimeString('en-IN'),
        items,
        sale.total
      ]);
    });

    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    App.showToast('CSV exported');
  },

  escape(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};
