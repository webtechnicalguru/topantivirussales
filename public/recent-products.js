/* Recently viewed products — reads tas_recent_v1 (written by product pages)
   and renders product cards into every [data-recent-products] container.
   Sections stay hidden until at least one product exists. */
(function () {
  var KEY = 'tas_recent_v1';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function visible(items) {
    return items.filter(function (it) {
      return !/bitdefender/i.test([(it && it.slug) || '', (it && it.name) || '', (it && it.url) || ''].join(' '));
    });
  }

  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function money(n) { return '$' + parseFloat(n).toFixed(2); }

  function card(it) {
    return '<article class="prod-card">' +
      '<a class="thumb" href="' + esc(it.url) + '" aria-label="' + esc(it.name) + '">' +
        (it.img ? '<img src="' + esc(it.img) + '" alt="' + esc(it.name) + '" loading="lazy" decoding="async" />' : '') +
      '</a>' +
      '<span class="card-actions">' +
        '<button class="icon-btn" data-wish-btn data-slug="' + esc(it.slug) + '" data-name="' + esc(it.name) + '" data-price="' + esc(it.price) + '" data-img="' + esc(it.img || '') + '" data-url="' + esc(it.url) + '" aria-label="Add to wishlist" title="Wishlist">♡</button>' +
        '<button class="icon-btn" data-cmp-btn data-slug="' + esc(it.slug) + '" data-name="' + esc(it.name) + '" data-price="' + esc(it.price) + '" data-img="' + esc(it.img || '') + '" data-url="' + esc(it.url) + '" aria-label="Add to compare" title="Compare">⇄</button>' +
      '</span>' +
      '<div class="body">' +
        '<a class="name" href="' + esc(it.url) + '">' + esc(it.name) + '</a>' +
        '<button class="quick-add" data-quick-add data-slug="' + esc(it.slug) + '" data-name="' + esc(it.name) + '" data-price="' + esc(it.price) + '" data-img="' + esc(it.img || '') + '" data-url="' + esc(it.url) + '">Add to Cart</button>' +
        '<div class="foot"><span class="price"><span class="cur">$</span>' + money(it.price) + '</span>' +
        '<span class="stock">In stock</span></div>' +
      '</div>' +
    '</article>';
  }

  function render() {
    var items = visible(read()).slice(0, 8);
    document.querySelectorAll('[data-recent-products]').forEach(function (el) {
      if (!items.length) return;
      el.innerHTML = items.map(card).join('');
      var sec = el.closest('section');
      if (sec) sec.style.display = '';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
