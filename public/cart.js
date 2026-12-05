/* Top Antivirus Sales — client-side cart, wishlist, compare, orders (localStorage) */
(function () {
  var CART = 'tas_cart_v1', WISH = 'tas_wishlist_v1', CMP = 'tas_compare_v1', ORDERS = 'tas_orders_v1';

  function read(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function write(k, v) {
    localStorage.setItem(k, JSON.stringify(v));
    document.dispatchEvent(new CustomEvent('tas:changed'));
    document.dispatchEvent(new CustomEvent('cart:changed'));
  }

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
      var w = read(WISH), s = snapshot(item);
      if (w[item.slug]) { delete w[item.slug]; write(WISH, w); return false; }
      w[item.slug] = s; write(WISH, w); return true;
    },
    wishHas: function (slug) { return !!read(WISH)[slug]; },
    wishRemove: function (slug) { var w = read(WISH); delete w[slug]; write(WISH, w); },
    wishItems: function () { return Object.keys(read(WISH)).map(function (k) { return read(WISH)[k]; }); },

    cmpGet: function () { return read(CMP); },
    cmpToggle: function (item) {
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

  document.addEventListener('DOMContentLoaded', counts);
  document.addEventListener('tas:changed', counts);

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
