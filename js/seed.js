const Seed = {
  CATALOG_VERSION: 3,

  CATEGORIES: [
    'Daily / Simple',
    'Style based',
    'Bottom style',
    'Designer / Party',
    'Modern / Trendy',
    'Customization'
  ],

  PLACEHOLDERS: {
    'Daily / Simple': 'assets/placeholders/daily.svg',
    'Style based': 'assets/placeholders/style.svg',
    'Bottom style': 'assets/placeholders/bottom.svg',
    'Designer / Party': 'assets/placeholders/designer.svg',
    'Modern / Trendy': 'assets/placeholders/modern.svg',
    'Customization': 'assets/placeholders/custom.svg'
  },

  /* Unique open-source images (Unsplash + Pexels) & best budget prices in ₹ */
  ITEMS: [
    {
      name: 'Cotton chudithar (daily wear)',
      category: 'Daily / Simple',
      price: 499,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop'
    },
    {
      name: 'Printed chudithar',
      category: 'Daily / Simple',
      price: 549,
      image: 'https://images.unsplash.com/photo-1595777458108-f8d7e94768d4?w=500&auto=format&fit=crop'
    },
    {
      name: 'Office wear straight cut',
      category: 'Daily / Simple',
      price: 599,
      image: 'https://images.unsplash.com/photo-1583391734257-7ee817d5eb8b?w=500&auto=format&fit=crop'
    },
    {
      name: 'Linen chudithar',
      category: 'Daily / Simple',
      price: 649,
      image: 'https://images.pexels.com/photos/2677394/pexels-photo-2677394.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Rayon simple sets',
      category: 'Daily / Simple',
      price: 479,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Anarkali chudithar (umbrella style)',
      category: 'Style based',
      price: 999,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&auto=format&fit=crop'
    },
    {
      name: 'Straight cut salwar',
      category: 'Style based',
      price: 799,
      image: 'https://images.unsplash.com/photo-1583497019400-1c02a4e54738?w=500&auto=format&fit=crop'
    },
    {
      name: 'A-line chudithar',
      category: 'Style based',
      price: 849,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&auto=format&fit=crop'
    },
    {
      name: 'Floor length Anarkali',
      category: 'Style based',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1572804013307-27a9b9e53613?w=500&auto=format&fit=crop'
    },
    {
      name: 'High-low kurti set',
      category: 'Style based',
      price: 899,
      image: 'https://images.pexels.com/photos/6311653/pexels-photo-6311653.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Angrakha style',
      category: 'Style based',
      price: 949,
      image: 'https://images.pexels.com/photos/7687672/pexels-photo-7687672.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Asymmetrical kurti set',
      category: 'Style based',
      price: 899,
      image: 'https://images.pexels.com/photos/7883830/pexels-photo-7883830.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Churidar set',
      category: 'Bottom style',
      price: 699,
      image: 'https://images.unsplash.com/photo-1617624514772-125b46df4d85?w=500&auto=format&fit=crop'
    },
    {
      name: 'Palazzo set',
      category: 'Bottom style',
      price: 749,
      image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Pant style chudithar',
      category: 'Bottom style',
      price: 799,
      image: 'https://images.pexels.com/photos/9856350/pexels-photo-9856350.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Sharara set',
      category: 'Bottom style',
      price: 899,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&auto=format&fit=crop'
    },
    {
      name: 'Gharara set',
      category: 'Bottom style',
      price: 949,
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&auto=format&fit=crop'
    },
    {
      name: 'Dhoti style salwar',
      category: 'Bottom style',
      price: 849,
      image: 'https://images.pexels.com/photos/102129/pexels-photo-102129.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      name: 'Embroidery work chudithar',
      category: 'Designer / Party',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1582139329536-e62ab057dff0?w=500&auto=format&fit=crop'
    },
    {
      name: 'Stone work / sequence work',
      category: 'Designer / Party',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&auto=format&fit=crop'
    },
    {
      name: 'Zari work sets',
      category: 'Designer / Party',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1576187235859-0727acdf8f51?w=500&auto=format&fit=crop'
    },
    {
      name: 'Heavy party wear Anarkali',
      category: 'Designer / Party',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&auto=format&fit=crop'
    },
    {
      name: 'Wedding wear chudithar',
      category: 'Designer / Party',
      price: 2999,
      image: 'https://images.unsplash.com/photo-1583740389000-19a13ff0ca3b?w=500&auto=format&fit=crop'
    },
    {
      name: 'Indo-western chudithar',
      category: 'Modern / Trendy',
      price: 1099,
      image: 'https://images.unsplash.com/photo-1543294001-f7cd59a54750?w=500&auto=format&fit=crop'
    },
    {
      name: 'Jacket style chudithar',
      category: 'Modern / Trendy',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e96875907?w=500&auto=format&fit=crop'
    },
    {
      name: 'Cape style set',
      category: 'Modern / Trendy',
      price: 999,
      image: 'https://images.unsplash.com/photo-1525507119025-5474a4d4baae?w=500&auto=format&fit=crop'
    },
    {
      name: 'Layered kurti set',
      category: 'Modern / Trendy',
      price: 1049,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop'
    },
    {
      name: 'Semi-stitched chudithar',
      category: 'Customization',
      price: 599,
      image: 'https://images.unsplash.com/photo-1483986768494-7dd16344a009?w=500&auto=format&fit=crop'
    },
    {
      name: 'Readymade set',
      category: 'Customization',
      price: 899,
      image: 'https://images.unsplash.com/photo-1496747611210-28829612c63a?w=500&auto=format&fit=crop'
    },
    {
      name: 'Fully stitched (measure-ku)',
      category: 'Customization',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1551488834-00b2c4eeb835?w=500&auto=format&fit=crop'
    },
    {
      name: 'Mix & match set',
      category: 'Customization',
      price: 749,
      image: 'https://images.unsplash.com/photo-1562157873-818bc072625f?w=500&auto=format&fit=crop'
    }
  ],

  getCatalogMap() {
    const map = {};
    this.ITEMS.forEach(item => { map[item.name] = item; });
    return map;
  },

  getPlaceholder(category) {
    return this.PLACEHOLDERS[category] || this.PLACEHOLDERS['Daily / Simple'];
  },

  getWebImage(category) {
    const item = this.ITEMS.find(i => i.category === category);
    return item ? item.image : this.getPlaceholder(category);
  },

  init() {
    if (!localStorage.getItem(Storage.KEYS.SEEDED)) {
      const menu = this.ITEMS.map(item => ({
        id: Storage.generateId(),
        name: item.name,
        category: item.category,
        price: item.price,
        image: item.image
      }));
      Storage.setMenu(menu);
      Storage.setSettings(Storage.getSettings());
      localStorage.setItem(Storage.KEYS.SEEDED, 'true');
      localStorage.setItem(Storage.KEYS.CATALOG_VERSION, String(this.CATALOG_VERSION));
      return;
    }

    this.migrateCatalog();
  },

  migrateCatalog() {
    const current = parseInt(localStorage.getItem(Storage.KEYS.CATALOG_VERSION) || '0', 10);
    if (current >= this.CATALOG_VERSION) return;

    const catalog = this.getCatalogMap();
    const menu = Storage.getMenu();

    const updated = menu.map(item => {
      const seed = catalog[item.name];
      if (seed) {
        return {
          ...item,
          category: seed.category,
          price: seed.price,
          image: seed.image
        };
      }
      return item;
    });

    Storage.setMenu(updated);
    localStorage.setItem(Storage.KEYS.CATALOG_VERSION, String(this.CATALOG_VERSION));
  }
};
