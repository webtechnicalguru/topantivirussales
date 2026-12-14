/* PayPal standard checkout — renders official PayPal buttons via the JS SDK.
   Usage: TASPayPal.mount(el, { items: [{slug, qty}], coupon?, label? })
   Creates the order via /api/create-order, captures via /api/capture-order,
   then redirects to /order-success/. */
(function () {
  var sdkPromise = null;

  function loadSdk(clientId) {
    if (window.paypal) return Promise.resolve(window.paypal);
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(clientId) + '&currency=USD&intent=capture&components=buttons';
      s.onload = function () { resolve(window.paypal); };
      s.onerror = function () { reject(new Error('PayPal SDK failed to load')); };
      document.head.appendChild(s);
    });
    return sdkPromise;
  }

  window.TASPayPal = {
    mount: function (el, opts) {
      if (!el) return;
      fetch('/api/paypal-config').then(function (r) { return r.json(); }).then(function (cfg) {
        if (!cfg.clientId) throw new Error('no client id');
        return loadSdk(cfg.clientId);
      }).then(function (paypal) {
        paypal.Buttons({
          style: {
            layout: 'vertical',
            color: 'gold',
            shape: 'pill',
            height: 48,
            label: opts.label === 'buynow' ? 'buynow' : 'paypal',
          },
          createOrder: function () {
            if (typeof opts.validate === 'function') {
              var v = opts.validate();
              if (v) { alert(v); throw new Error(v); }
            }
            var items = typeof opts.getItems === 'function' ? opts.getItems() : opts.items;
            if (!items || !items.length) { alert('Your cart is empty.'); throw new Error('empty cart'); }
            return fetch('/api/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                items: items,
                coupon: (typeof opts.getCoupon === 'function' ? opts.getCoupon() : opts.coupon) || undefined,
                customer: typeof opts.getCustomer === 'function' ? opts.getCustomer() : undefined,
              }),
            }).then(function (r) { return r.json(); })
              .then(function (o) {
                if (!o.id) throw new Error(o.error ? JSON.stringify(o.error) : 'Could not create order');
                return o.id;
              });
          },
          onApprove: function (data) {
            return fetch('/api/capture-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderID: data.orderID,
                customer: typeof opts.getCustomer === 'function' ? opts.getCustomer() : undefined,
              }),
            }).then(function (r) { return r.json(); })
              .then(function (o) {
                if (o.status === 'completed' || o.captureId) {
                  window.location.href = '/order-success/?token=' + encodeURIComponent(data.orderID);
                } else {
                  window.location.href = '/order-success/?token=' + encodeURIComponent(data.orderID);
                }
              });
          },
          onError: function (err) {
            console.error('PayPal checkout error', err);
            alert('PayPal checkout failed. Please try again or use a different payment method.');
          },
        }).render(el);
        if (opts.onReady) opts.onReady();
      }).catch(function (e) {
        console.error('PayPal mount failed', e);
        if (opts.onError) opts.onError(e);
      });
    },
  };
})();
