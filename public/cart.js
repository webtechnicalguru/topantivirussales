/* Top Antivirus Sales — client-side cart (localStorage) */
(function () {
  var KEY = 'tas_cart_v1';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function write(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    updateCount();
    document.dispatchEvent(new CustomEvent('cart:changed'));
  }
  function count(cart) {
    return Object.keys(cart || read()).reduce(function (n, k) { return n + read()[k].qty; }, 0);
  }
  window.TASCart = {
    get: read,
    set: write,
    add: function (item) {
      var cart = read();
      if (cart[item.slug]) cart[item.slug].qty += item.qty || 1;
      else cart[item.slug] = { slug: item.slug, name: item.name, price: item.price, img: item.img || '', url: item.url || ('/product/' + item.slug + '/'), qty: item.qty || 1 };
      write(cart);
      return cart[item.slug].qty;
    },
    update: function (slug, qty) {
      var cart = read();
      if (!cart[slug]) return;
      if (qty <= 0) delete cart[slug]; else cart[slug].qty = qty;
      write(cart);
    },
    remove: function (slug) { var cart = read(); delete cart[slug]; write(cart); },
    clear: function () { localStorage.removeItem(KEY); updateCount(); document.dispatchEvent(new CustomEvent('cart:changed')); },
    total: function () {
      var cart = read(), t = 0;
      Object.keys(cart).forEach(function (k) { t += parseFloat(cart[k].price) * cart[k].qty; });
      return t;
    },
    items: function () { return Object.keys(read()).map(function (k) { return read()[k]; }); }
  };

  function updateCount() {
    var n = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      el.style.display = n > 0 ? '' : 'none';
    });
  }
  window.TASCartCount = updateCount;

  document.addEventListener('DOMContentLoaded', updateCount);
  document.addEventListener('cart:changed', updateCount);
})();
