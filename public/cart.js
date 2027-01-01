/* Top Antivirus Sales — client-side cart, wishlist, compare, orders (localStorage) */
(function () {
  var CART = 'tas_cart_v1', WISH = 'tas_wishlist_v1', CMP = 'tas_compare_v1', ORDERS = 'tas_orders_v1';

  function read(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function write(k, v) {
    localStorage.setItem(k, JSON.stringify(v));
    document.dispatchEvent(new CustomEvent('tas:changed'));
    document.dispatchEvent(new CustomEvent('cart:changed'));
  }

  function hiddenProduct(item) {
    var s = [(item && item.slug) || '', (item && item.name) || '', (item && item.url) || ''].join(' ');
    return /bitdefender/i.test(s);
  }
  function pruneStore(key) {
    var v = read(key), changed = false;
    Object.keys(v).forEach(function (k) {
      if (/bitdefender/i.test(k) || hiddenProduct(v[k])) { delete v[k]; changed = true; }
    });
    if (changed) localStorage.setItem(key, JSON.stringify(v));
  }
  [CART, WISH, CMP].forEach(pruneStore);

  function snapshot(item) {
    return {
      slug: item.slug, name: item.name, price: item.price,
      img: item.img || '', url: item.url || ('/product/' + item.slug + '/'),
    };
  }

  var store = {
    // cart: {slug: {...item, qty}}
    cartGet: function () { return read(CART); },
    cartSet: function (c) { write(CART, c); },
    cartAdd: function (item) {
      if (hiddenProduct(item)) return 0;
      var c = read(CART);
      var s = snapshot(item);
      if (c[item.slug]) c[item.slug].qty += item.qty || 1;
      else c[item.slug] = { slug: s.slug, name: s.name, price: s.price, img: s.img, url: s.url, qty: item.qty || 1 };
      write(CART, c);
      return c[item.slug].qty;
    },
    cartUpdate: function (slug, qty) {
      var c = read(CART);
      if (!c[slug]) return;
      if (qty <= 0) delete c[slug]; else c[slug].qty = qty;
      write(CART, c);
    },
    cartRemove: function (slug) { var c = read(CART); delete c[slug]; write(CART, c); },
    cartClear: function () { localStorage.removeItem(CART); document.dispatchEvent(new CustomEvent('tas:changed')); document.dispatchEvent(new CustomEvent('cart:changed')); },
    cartTotal: function () {
      var c = read(CART), t = 0;
      Object.keys(c).forEach(function (k) { t += parseFloat(c[k].price) * c[k].qty; });
      return t;
    },
    cartItems: function () { return Object.keys(read(CART)).map(function (k) { return read(CART)[k]; }); },

    // wishlist / compare: {slug: item}
    wishGet: function () { return read(WISH); },
    wishToggle: function (item) {
      if (hiddenProduct(item)) return false;
      var w = read(WISH), s = snapshot(item);
      if (w[item.slug]) { delete w[item.slug]; write(WISH, w); return false; }
      w[item.slug] = s; write(WISH, w); return true;
    },
    wishHas: function (slug) { return !!read(WISH)[slug]; },
    wishRemove: function (slug) { var w = read(WISH); delete w[slug]; write(WISH, w); },
    wishItems: function () { return Object.keys(read(WISH)).map(function (k) { return read(WISH)[k]; }); },

    cmpGet: function () { return read(CMP); },
    cmpToggle: function (item) {
      if (hiddenProduct(item)) return false;
      var c = read(CMP), s = snapshot(item);
      if (c[item.slug]) { delete c[item.slug]; write(CMP, c); return false; }
      if (Object.keys(c).length >= 4) return 'max';
      c[item.slug] = s; write(CMP, c); return true;
    },
    cmpHas: function (slug) { return !!read(CMP)[slug]; },
    cmpRemove: function (slug) { var c = read(CMP); delete c[slug]; write(CMP, c); },
    cmpItems: function () { return Object.keys(read(CMP)).map(function (k) { return read(CMP)[k]; }); },

    // orders: array of {id, date, amount, email}
    ordersGet: function () { var o = read(ORDERS); return Array.isArray(o) ? o : []; },
    ordersAdd: function (o) {
      var list = this.ordersGet();
      list.unshift(o);
      write(ORDERS, list.slice(0, 50));
    }
  };
  window.TAS = store;

  // backwards compat
  window.TASCart = {
    get: store.cartGet, set: store.cartSet, add: store.cartAdd,
    update: store.cartUpdate, remove: store.cartRemove, clear: store.cartClear,
    total: store.cartTotal, items: store.cartItems,
  };

  function counts() {
    var c = store.cartGet(), n = 0;
    Object.keys(c).forEach(function (k) { n += c[k].qty; });
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n; el.style.display = n > 0 ? '' : 'none';
    });
    var w = store.wishGet();
    document.querySelectorAll('[data-wish-count]').forEach(function (el) {
      var wn = Object.keys(w).length;
      el.textContent = wn; el.style.display = wn > 0 ? '' : 'none';
    });
    // toggle states on cards/buttons
    document.querySelectorAll('[data-wish-btn]').forEach(function (b) {
      var on = store.wishHas(b.dataset.slug);
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-cmp-btn]').forEach(function (b) {
      var on = store.cmpHas(b.dataset.slug);
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  window.TASCounts = counts;

  // ---------- mini cart drawer ----------
  function drawerEls() {
    return {
      overlay: document.getElementById('drawer-overlay'),
      drawer: document.getElementById('cart-drawer'),
      items: document.getElementById('drawer-items'),
      total: document.getElementById('drawer-total'),
      discount: document.getElementById('drawer-discount'),
      discAmt: document.getElementById('drawer-disc-amt'),
      close: document.getElementById('drawer-close'),
      continue: document.getElementById('drawer-continue'),
    };
  }
  function money(n) { return '$' + n.toFixed(2); }
  function renderDrawer() {
    var el = drawerEls();
    if (!el.drawer) return;
    var items = store.cartItems();
    if (!items.length) {
      el.items.innerHTML = '<p class="drawer-empty">Your cart is empty.</p>';
      el.total.textContent = '$0.00';
      if (el.discount) el.discount.style.display = 'none';
      return;
    }
    el.items.innerHTML = items.map(function (it) {
      return '<div class="drawer-item">' +
        '<a href="' + it.url + '"><img src="' + it.img + '" alt="" loading="lazy" /></a>' +
        '<div class="di-info"><a href="' + it.url + '">' + it.name + '</a>' +
        '<span>' + money(parseFloat(it.price)) + ' × ' + it.qty + '</span></div>' +
        '<b>' + money(parseFloat(it.price) * it.qty) + '</b>' +
      '</div>';
    }).join('');
    var sub = store.cartTotal();
    var coupon = '';
    try { coupon = (localStorage.getItem('tas_coupon') || '').toUpperCase(); } catch (e) {}
    var disc = coupon === 'SAVE5' ? Math.round(sub * 5) / 100 : 0;
    if (el.discount) {
      el.discount.style.display = disc > 0 ? 'flex' : 'none';
      if (el.discAmt) el.discAmt.textContent = '−' + money(disc);
    }
    el.total.textContent = money(sub - disc);
  }
  window.TASDrawer = {
    open: function () {
      var el = drawerEls();
      if (!el.drawer) return;
      renderDrawer();
      el.drawer.classList.add('open');
      el.overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    },
    close: function () {
      var el = drawerEls();
      if (!el.drawer) return;
      el.drawer.classList.remove('open');
      el.overlay.classList.remove('open');
      document.body.style.overflow = '';
    },
  };

  document.addEventListener('DOMContentLoaded', function () {
    var el = drawerEls();
    if (!el.drawer) return;
    if (el.close) el.close.addEventListener('click', window.TASDrawer.close);
    if (el.overlay) el.overlay.addEventListener('click', window.TASDrawer.close);
    if (el.continue) el.continue.addEventListener('click', function (e) {
      e.preventDefault();
      window.TASDrawer.close();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') window.TASDrawer.close();
    });
    // open drawer automatically when an item is added to cart
    document.addEventListener('tas:item-added', function () { window.TASDrawer.open(); });
  });

  document.addEventListener('DOMContentLoaded', counts);
  document.addEventListener('tas:changed', counts);

  // delegated quick-add on product cards
  document.addEventListener('click', function (e) {
    var qa = e.target.closest('[data-quick-add]');
    if (!qa) return;
    e.preventDefault(); e.stopPropagation();
    var item = {
      slug: qa.dataset.slug, name: qa.dataset.name, price: qa.dataset.price,
      img: qa.dataset.img || '', url: qa.dataset.url || ('/product/' + qa.dataset.slug + '/'),
    };
    store.cartAdd(item);
    qa.classList.add('added');
    var old = qa.textContent;
    qa.textContent = '✓ Added';
    setTimeout(function () { qa.classList.remove('added'); qa.textContent = old; }, 1600);
    document.dispatchEvent(new CustomEvent('tas:item-added'));
  });

  // delegated wishlist/compare toggles
  document.addEventListener('click', function (e) {
    var wb = e.target.closest('[data-wish-btn]');
    if (wb) {
      e.preventDefault(); e.stopPropagation();
      var item = {
        slug: wb.dataset.slug, name: wb.dataset.name, price: wb.dataset.price,
        img: wb.dataset.img || '', url: wb.dataset.url || ('/product/' + wb.dataset.slug + '/'),
      };
      store.wishToggle(item);
      return;
    }
    var cb = e.target.closest('[data-cmp-btn]');
    if (cb) {
      e.preventDefault(); e.stopPropagation();
      var item2 = {
        slug: cb.dataset.slug, name: cb.dataset.name, price: cb.dataset.price,
        img: cb.dataset.img || '', url: cb.dataset.url || ('/product/' + cb.dataset.slug + '/'),
      };
      var r = store.cmpToggle(item2);
      if (r === 'max') alert('Compare list is full (max 4 items).');
    }
  });
})();
