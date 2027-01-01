/* ==========================================================================
   Zero tech — Vanilla JavaScript Interactions
   Handles navigation, glass scroll state, modals, search, cart drawer,
   localStorage persistence, Telegram ordering, filters, FAQ & contact form.
   ========================================================================== */

(function () {
  var ZT = window.ZERO_TECH;
  if (!ZT) return;

  var CART_KEY = 'zerotech_cart_v1';
  var cart = loadCart();
  var drawerView = 'cart';
  var currentReceipt = null;
  var activeProduct = null;
  var activeVariantId = '';
  var activeQty = 1;
  var toastTimer = null;

  var icons = {
    close:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z"/></svg>',
    bag:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    checkCircle:
      '<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  };

  /* -------------------- Cart Persistence -------------------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      // Ignore storage quota errors
    }
    updateCartBadges();
  }

  function getCartCount() {
    return cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function getResolvedCart() {
    return cart
      .map(function (item) {
        var product = ZT.getProductById(item.productId);
        if (!product) return null;
        var variant =
          product.variants.find(function (v) {
            return v.id === item.variantId;
          }) || product.variants[0];
        return {
          productId: item.productId,
          variantId: variant.id,
          quantity: item.quantity,
          product: product,
          variant: variant,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean);
  }

  function updateCartBadges() {
    var count = getCartCount();
    document.querySelectorAll('[data-cart-badge]').forEach(function (el) {
      if (count > 0) {
        el.textContent = ZT.formatPersianNumber(count);
        el.hidden = false;
      } else {
        el.textContent = '';
        el.hidden = true;
      }
    });
  }

  function addToCart(productId, variantId, quantity, openDrawer) {
    var product = ZT.getProductById(productId);
    if (!product) return;
    var chosenVariantId = variantId || product.variants[0].id;
    var qty = Math.max(1, quantity || 1);

    var existing = cart.find(function (item) {
      return item.productId === productId && item.variantId === chosenVariantId;
    });

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ productId: productId, variantId: chosenVariantId, quantity: qty });
    }

    saveCart();
    showToast(product.name + ' به سبد خرید اضافه شد');

    if (openDrawer) {
      openCartDrawer();
    }
  }

  function updateCartQuantity(productId, variantId, delta) {
    cart = cart
      .map(function (item) {
        if (item.productId === productId && item.variantId === variantId) {
          return {
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity + delta,
          };
        }
        return item;
      })
      .filter(function (item) {
        return item.quantity > 0;
      });
    saveCart();
    renderCartDrawer();
  }

  function removeCartItem(productId, variantId) {
    cart = cart.filter(function (item) {
      return !(item.productId === productId && item.variantId === variantId);
    });
    saveCart();
    renderCartDrawer();
  }

  function clearCart() {
    cart = [];
    saveCart();
  }

  function buildCartMessage(name, phone, address) {
    var items = getResolvedCart();
    var subtotal = items.reduce(function (sum, entry) {
      return sum + entry.lineTotal;
    }, 0);
    var lines = items.map(function (entry) {
      return (
        '- ' +
        entry.product.name +
        ' (' +
        entry.variant.name +
        ') × ' +
        ZT.formatPersianNumber(entry.quantity) +
        ': ' +
        ZT.formatToman(entry.lineTotal)
      );
    });
    var parts = ['سلام، سفارش جدید Zero tech:'].concat(lines);
    parts.push('جمع کل: ' + ZT.formatToman(subtotal));
    if (name) parts.push('نام گیرنده: ' + name);
    if (phone) parts.push('شماره تماس: ' + phone);
    if (address) parts.push('آدرس تحویل: ' + address);
    return parts.join('\n');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast('متن سفارش کپی شد');
        })
        .catch(function () {
          fallbackCopy(text);
        });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('متن سفارش کپی شد');
    } catch (e) {
      showToast('امکان کپی خودکار وجود ندارد');
    }
    document.body.removeChild(ta);
  }

  /* -------------------- Toast -------------------- */
  var toastEl = null;
  function ensureToast() {
    if (toastEl) return toastEl;
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function showToast(message) {
    var el = ensureToast();
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2400);
  }

  /* -------------------- Overlay Helper -------------------- */
  function openOverlay(el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeOverlay(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.overlay.is-open')) {
      document.body.style.overflow = '';
    }
  }

  /* -------------------- Build Shared Overlays -------------------- */
  var searchOverlay, pdpOverlay, cartOverlay, privacyOverlay;

  function buildSharedOverlays() {
    // 1. Search Modal
    searchOverlay = document.createElement('div');
    searchOverlay.className = 'overlay overlay-top';
    searchOverlay.setAttribute('aria-hidden', 'true');
    searchOverlay.setAttribute('role', 'dialog');
    searchOverlay.setAttribute('aria-modal', 'true');
    searchOverlay.setAttribute('aria-label', 'جستجوی محصولات');
    searchOverlay.innerHTML =
      '<div class="modal-panel">' +
      '  <div class="search-bar">' +
      '    ' + icons.search +
      '    <input type="text" id="global-search-input" placeholder="جستجو در هدفون، هندزفری، شارژر، پاوربانک یا ساعت..." autocomplete="off" />' +
      '    <button type="button" class="icon-btn" id="close-search-btn" aria-label="بستن جستجو">' + icons.close + '</button>' +
      '  </div>' +
      '  <div class="modal-body" id="global-search-body"></div>' +
      '</div>';
    document.body.appendChild(searchOverlay);

    searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) closeOverlay(searchOverlay);
    });
    document.getElementById('close-search-btn').addEventListener('click', function () {
      closeOverlay(searchOverlay);
    });
    document.getElementById('global-search-input').addEventListener('input', function (e) {
      renderSearchResults(e.target.value);
    });

    // 2. Product Detail Modal
    pdpOverlay = document.createElement('div');
    pdpOverlay.className = 'overlay';
    pdpOverlay.setAttribute('aria-hidden', 'true');
    pdpOverlay.setAttribute('role', 'dialog');
    pdpOverlay.setAttribute('aria-modal', 'true');
    pdpOverlay.setAttribute('aria-label', 'جزئیات محصول');
    pdpOverlay.innerHTML = '<div class="modal-panel modal-panel-wide" id="pdp-panel"></div>';
    document.body.appendChild(pdpOverlay);

    pdpOverlay.addEventListener('click', function (e) {
      if (e.target === pdpOverlay) closeOverlay(pdpOverlay);
    });

    // 3. Cart Drawer
    cartOverlay = document.createElement('div');
    cartOverlay.className = 'overlay overlay-drawer';
    cartOverlay.setAttribute('aria-hidden', 'true');
    cartOverlay.setAttribute('role', 'dialog');
    cartOverlay.setAttribute('aria-modal', 'true');
    cartOverlay.setAttribute('aria-label', 'سبد خرید');
    cartOverlay.innerHTML = '<aside class="drawer-panel" id="cart-drawer-panel"></aside>';
    document.body.appendChild(cartOverlay);

    cartOverlay.addEventListener('click', function (e) {
      if (e.target === cartOverlay) closeOverlay(cartOverlay);
    });

    // 4. Privacy Modal
    privacyOverlay = document.createElement('div');
    privacyOverlay.className = 'overlay';
    privacyOverlay.setAttribute('aria-hidden', 'true');
    privacyOverlay.setAttribute('role', 'dialog');
    privacyOverlay.setAttribute('aria-modal', 'true');
    privacyOverlay.setAttribute('aria-label', 'حریم خصوصی');
    privacyOverlay.innerHTML =
      '<div class="modal-panel modal-panel-narrow">' +
      '  <div class="modal-header">' +
      '    <h2>حریم خصوصی</h2>' +
      '    <button type="button" class="icon-btn" id="close-privacy-btn" aria-label="بستن">' + icons.close + '</button>' +
      '  </div>' +
      '  <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;font-size:0.92rem;line-height:1.75;color:var(--on-surface-variant);">' +
      '    <p>در <strong style="color:var(--on-surface);">Zero tech</strong>، اطلاعات تماس و نشانی تحویل شما صرفاً برای پردازش، هماهنگی ارسال و پشتیبانی پس از خرید استفاده می‌شود.</p>' +
      '    <p>سبد خرید شما به‌صورت محلی در مرورگر خودتان ذخیره می‌گردد و هیچ اطلاعاتی بدون هماهنگی و رضایت شما با سرویس‌های ثالث به اشتراک گذاشته نمی‌شود.</p>' +
      '    <p>در صورت نیاز به حذف یا اصلاح اطلاعات سفارش خود، می‌توانید از طریق تلگرام یا پشتیبانی با تیم ما در تماس باشید.</p>' +
      '    <div style="display:flex;justify-content:flex-end;margin-top:8px;">' +
      '      <button type="button" class="btn btn-primary" id="ok-privacy-btn">متوجه شدم</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(privacyOverlay);

    privacyOverlay.addEventListener('click', function (e) {
      if (e.target === privacyOverlay) closeOverlay(privacyOverlay);
    });
    document.getElementById('close-privacy-btn').addEventListener('click', function () {
      closeOverlay(privacyOverlay);
    });
    document.getElementById('ok-privacy-btn').addEventListener('click', function () {
      closeOverlay(privacyOverlay);
    });

    // Global Escape & / shortcut
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.overlay.is-open').forEach(closeOverlay);
      } else if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA' &&
        document.activeElement.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        openSearchModal();
      }
    });
  }

  /* -------------------- Search Modal Logic -------------------- */
  function openSearchModal() {
    var input = document.getElementById('global-search-input');
    input.value = '';
    renderSearchResults('');
    openOverlay(searchOverlay);
    setTimeout(function () {
      input.focus();
    }, 60);
  }

  function renderSearchResults(rawQuery) {
    var body = document.getElementById('global-search-body');
    var query = (rawQuery || '').trim().toLowerCase();
    var matches = query
      ? ZT.products.filter(function (product) {
          var haystack = [
            product.name,
            product.shortDescription,
            product.fullDescription,
            product.categoryLabel,
            product.specs
              .map(function (s) {
                return s.label + ' ' + s.value;
              })
              .join(' '),
          ]
            .join(' ')
            .toLowerCase();
          return haystack.indexOf(query) !== -1;
        })
      : ZT.products.slice(0, 4);

    var html = '';
    if (!query) {
      html +=
        '<p class="body-sm" style="margin-bottom:10px;font-weight:500;">دسته‌بندی‌های سریع</p>' +
        '<div class="search-shortcuts">';
      ZT.categories.forEach(function (cat) {
        html +=
          '<a href="./products.html?category=' +
          cat.id +
          '" class="search-shortcut-btn">' +
          cat.label +
          '</a>';
      });
      html += '</div>';
      html +=
        '<p class="body-sm" style="margin-bottom:10px;font-weight:500;">پیشنهادهای Zero tech</p>';
    } else {
      html +=
        '<p class="body-sm" style="margin-bottom:10px;font-weight:500;">نتایج جستجو (' +
        ZT.formatPersianNumber(matches.length) +
        ')</p>';
    }

    if (matches.length === 0) {
      html +=
        '<div style="text-align:center;padding:36px 16px;">' +
        '  <p style="font-weight:600;color:var(--on-surface);">محصولی با این عبارت پیدا نشد</p>' +
        '  <p class="body-sm" style="margin-top:6px;">نام محصول یا دسته‌بندی دیگری را امتحان کنید.</p>' +
        '</div>';
    } else {
      matches.forEach(function (product) {
        html +=
          '<button type="button" class="search-result-item" data-open-product="' +
          product.id +
          '">' +
          '  <div class="search-result-thumb"><img src="' +
          product.image +
          '" alt="' +
          product.imageAlt +
          '" /></div>' +
          '  <div class="search-result-info">' +
          '    <strong>' +
          product.name +
          '</strong>' +
          '    <span>' +
          product.shortDescription +
          '</span>' +
          '  </div>' +
          '  <span class="search-result-price">' +
          ZT.formatToman(product.price) +
          '</span>' +
          '</button>';
      });
    }

    body.innerHTML = html;
    body.querySelectorAll('[data-open-product]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-open-product');
        closeOverlay(searchOverlay);
        openProductModal(pid);
      });
    });
  }

  /* -------------------- Product Detail Modal Logic -------------------- */
  function openProductModal(productId) {
    var product = ZT.getProductById(productId);
    if (!product) return;
    activeProduct = product;
    activeVariantId = product.variants[0].id;
    activeQty = 1;
    renderProductModal();
    openOverlay(pdpOverlay);
  }

  function renderProductModal() {
    if (!activeProduct) return;
    var panel = document.getElementById('pdp-panel');
    var variant =
      activeProduct.variants.find(function (v) {
        return v.id === activeVariantId;
      }) || activeProduct.variants[0];

    var tgMessage =
      'سلام، مایل به ثبت سفارش ' +
      activeProduct.name +
      ' (' +
      variant.name +
      ') به تعداد ' +
      ZT.formatPersianNumber(activeQty) +
      ' عدد هستم.';

    var swatchesHtml = activeProduct.variants
      .map(function (v) {
        return (
          '<button type="button" class="swatch-btn ' +
          (v.id === variant.id ? 'is-active' : '') +
          '" data-variant-id="' +
          v.id +
          '" aria-label="' +
          v.name +
          '"><span style="background-color:' +
          v.swatchHex +
          ';"></span></button>'
        );
      })
      .join('');

    var specsHtml = activeProduct.specs
      .map(function (s) {
        return (
          '<div class="specs-row"><dt>' +
          s.label +
          '</dt><dd>' +
          s.value +
          '</dd></div>'
        );
      })
      .join('');

    panel.innerHTML =
      '<div class="pdp-grid">' +
      '  <div class="pdp-media">' +
      '    <button type="button" class="icon-btn pdp-close-mobile" data-close-pdp aria-label="بستن">' +
      icons.close +
      '</button>' +
      '    <img src="' +
      activeProduct.image +
      '" alt="' +
      activeProduct.imageAlt +
      '" />' +
      '  </div>' +
      '  <div class="pdp-details">' +
      '    <div>' +
      '      <div class="pdp-meta-row">' +
      '        <span>' +
      activeProduct.categoryLabel +
      ' · موجود</span>' +
      '        <button type="button" class="icon-btn pdp-close-desktop" data-close-pdp aria-label="بستن">' +
      icons.close +
      '</button>' +
      '      </div>' +
      '      <h2 class="pdp-title">' +
      activeProduct.name +
      '</h2>' +
      '      <p class="pdp-price">' +
      ZT.formatToman(activeProduct.price) +
      '</p>' +
      '      <p class="pdp-desc">' +
      activeProduct.fullDescription +
      '</p>' +
      '      <div class="variant-section">' +
      '        <p class="variant-label">رنگ انتخابی: <span>' +
      variant.name +
      '</span></p>' +
      '        <div class="swatch-row">' +
      swatchesHtml +
      '</div>' +
      '      </div>' +
      '      <div class="specs-section">' +
      '        <h3>مشخصات کلیدی</h3>' +
      '        <dl>' +
      specsHtml +
      '</dl>' +
      '      </div>' +
      '    </div>' +
      '    <div class="pdp-actions">' +
      '      <div class="pdp-actions-row">' +
      '        <div class="qty-stepper">' +
      '          <button type="button" class="qty-btn" id="pdp-minus" aria-label="کاهش تعداد">' +
      icons.minus +
      '</button>' +
      '          <span class="qty-value">' +
      ZT.formatPersianNumber(activeQty) +
      '</span>' +
      '          <button type="button" class="qty-btn" id="pdp-plus" aria-label="افزایش تعداد">' +
      icons.plus +
      '</button>' +
      '        </div>' +
      '        <button type="button" class="btn btn-primary" id="pdp-add-cart">افزودن به سبد خرید</button>' +
      '      </div>' +
      '      <a class="btn btn-outline" href="' +
      ZT.buildTelegramOrderUrl(tgMessage) +
      '" target="_blank" rel="noopener noreferrer">' +
      icons.telegram +
      '<span>سفارش سریع در تلگرام</span>' +
      '      </a>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    panel.querySelectorAll('[data-close-pdp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeOverlay(pdpOverlay);
      });
    });

    panel.querySelectorAll('[data-variant-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeVariantId = btn.getAttribute('data-variant-id');
        renderProductModal();
      });
    });

    document.getElementById('pdp-minus').addEventListener('click', function () {
      if (activeQty > 1) {
        activeQty -= 1;
        renderProductModal();
      }
    });

    document.getElementById('pdp-plus').addEventListener('click', function () {
      if (activeQty < 10) {
        activeQty += 1;
        renderProductModal();
      }
    });

    document.getElementById('pdp-add-cart').addEventListener('click', function () {
      addToCart(activeProduct.id, activeVariantId, activeQty, false);
      closeOverlay(pdpOverlay);
    });
  }

  /* -------------------- Cart Drawer Logic -------------------- */
  function openCartDrawer() {
    if (drawerView === 'confirmed' && getCartCount() > 0) {
      drawerView = 'cart';
    }
    renderCartDrawer();
    openOverlay(cartOverlay);
  }

  function renderCartDrawer() {
    var panel = document.getElementById('cart-drawer-panel');
    var items = getResolvedCart();
    var subtotal = items.reduce(function (sum, entry) {
      return sum + entry.lineTotal;
    }, 0);
    var totalCount = getCartCount();

    var titleText = 'سبد خرید';
    if (drawerView === 'checkout') titleText = 'تکمیل اطلاعات سفارش';
    if (drawerView === 'confirmed') titleText = 'سفارش شما ثبت شد';

    var headerHtml =
      '<div class="drawer-header">' +
      '  <div class="drawer-header-title">' +
      (drawerView === 'checkout'
        ? '<button type="button" class="icon-btn" id="drawer-back-btn" aria-label="بازگشت به سبد خرید">' +
          icons.arrowRight +
          '</button>'
        : '') +
      '    <h2>' +
      titleText +
      '</h2>' +
      (drawerView === 'cart' && totalCount > 0
        ? '<span class="body-sm tabular-nums">(' +
          ZT.formatPersianNumber(totalCount) +
          ')</span>'
        : '') +
      '  </div>' +
      '  <button type="button" class="icon-btn" id="close-cart-btn" aria-label="بستن سبد خرید">' +
      icons.close +
      '</button>' +
      '</div>';

    var bodyHtml = '';
    var footerHtml = '';

    if (drawerView === 'confirmed' && currentReceipt) {
      bodyHtml =
        '<div class="drawer-body" style="text-align:center;padding-top:28px;">' +
        '  <div style="width:58px;height:58px;border-radius:50%;background:var(--primary-fixed);color:var(--primary);display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;">' +
        icons.checkCircle +
        '</div>' +
        '  <h3 class="title-lg">ممنون از خرید شما، ' +
        currentReceipt.fullName +
        '</h3>' +
        '  <p class="body-sm" style="margin-top:8px;">کد پیگیری سفارش: <strong style="color:var(--on-surface);" class="tabular-nums">' +
        currentReceipt.orderCode +
        '</strong></p>' +
        '  <div class="receipt-box">' +
        '    <div class="receipt-row"><span>شماره تماس</span><span dir="ltr" class="tabular-nums">' +
        currentReceipt.phone +
        '</span></div>' +
        '    <div class="receipt-row"><span>آدرس تحویل</span><span style="text-align:end;">' +
        currentReceipt.address +
        '</span></div>' +
        '    <div class="receipt-row total"><span>جمع کل</span><span class="tabular-nums">' +
        ZT.formatToman(currentReceipt.total) +
        '</span></div>' +
        '  </div>' +
        '  <div class="drawer-actions">' +
        '    <a class="btn btn-primary" href="' +
        ZT.buildTelegramOrderUrl(currentReceipt.summaryText) +
        '" target="_blank" rel="noopener noreferrer">' +
        icons.telegram +
        '<span>ارسال سفارش در تلگرام</span></a>' +
        '    <button type="button" class="btn btn-secondary" id="copy-receipt-btn">' +
        icons.copy +
        '<span>کپی متن سفارش</span></button>' +
        '    <button type="button" class="btn" id="finish-receipt-btn" style="color:var(--on-surface-variant);">بازگشت به فروشگاه</button>' +
        '  </div>' +
        '</div>';
    } else if (drawerView === 'checkout') {
      var summaryRows = items
        .map(function (entry) {
          return (
            '<div class="receipt-row"><span>' +
            entry.product.name +
            ' × ' +
            ZT.formatPersianNumber(entry.quantity) +
            '</span><span class="tabular-nums">' +
            ZT.formatToman(entry.lineTotal) +
            '</span></div>'
          );
        })
        .join('');

      bodyHtml =
        '<div class="drawer-body">' +
        '  <form id="drawer-checkout-form">' +
        '    <div class="form-field">' +
        '      <label class="form-label" for="co-name">نام و نام خانوادگی</label>' +
        '      <input class="form-input" id="co-name" type="text" placeholder="مثلاً: علی محمدی" />' +
        '    </div>' +
        '    <div class="form-field">' +
        '      <label class="form-label" for="co-phone">شماره موبایل یا آیدی تلگرام</label>' +
        '      <input class="form-input" id="co-phone" type="text" dir="ltr" style="text-align:end;" placeholder="09123456789 / @username" />' +
        '    </div>' +
        '    <div class="form-field">' +
        '      <label class="form-label" for="co-address">شهر و آدرس کامل</label>' +
        '      <textarea class="form-textarea" id="co-address" rows="3" placeholder="تهران، خیابان..."></textarea>' +
        '    </div>' +
        '    <p class="form-error" id="co-error" hidden></p>' +
        '    <div class="receipt-box">' +
        '      <p style="font-weight:600;margin-bottom:8px;">خلاصه سفارش</p>' +
        summaryRows +
        '    </div>' +
        '  </form>' +
        '</div>';

      footerHtml =
        '<div class="drawer-footer">' +
        '  <div class="drawer-subtotal"><span>جمع کل</span><strong>' +
        ZT.formatToman(subtotal) +
        '</strong></div>' +
        '  <div class="drawer-actions">' +
        '    <button type="submit" form="drawer-checkout-form" class="btn btn-primary">تأیید و ادامه به تلگرام</button>' +
        '  </div>' +
        '</div>';
    } else if (items.length === 0) {
      bodyHtml =
        '<div class="drawer-body">' +
        '  <div class="cart-empty">' +
        '    <div class="cart-empty-icon">' +
        icons.bag +
        '</div>' +
        '    <p style="font-weight:600;color:var(--on-surface);">سبد خرید شما خالی است</p>' +
        '    <p class="body-sm" style="max-width:240px;">محصول مورد نظرتان را انتخاب کنید تا سفارش خود را در تلگرام ثبت کنید.</p>' +
        '    <a href="./products.html" class="btn btn-primary" style="margin-top:8px;">مشاهده محصولات</a>' +
        '  </div>' +
        '</div>';
    } else {
      bodyHtml =
        '<div class="drawer-body">' +
        items
          .map(function (entry) {
            return (
              '<div class="cart-item">' +
              '  <div class="cart-item-thumb"><img src="' +
              entry.product.image +
              '" alt="' +
              entry.product.imageAlt +
              '" /></div>' +
              '  <div class="cart-item-body">' +
              '    <div class="cart-item-head">' +
              '      <div>' +
              '        <p class="cart-item-title">' +
              entry.product.name +
              '</p>' +
              '        <p class="cart-item-variant">' +
              entry.variant.name +
              '</p>' +
              '      </div>' +
              '      <button type="button" class="cart-item-remove" data-remove="' +
              entry.productId +
              '|' +
              entry.variantId +
              '" aria-label="حذف ' +
              entry.product.name +
              '">' +
              icons.trash +
              '</button>' +
              '    </div>' +
              '    <div class="cart-item-foot">' +
              '      <div class="qty-stepper">' +
              '        <button type="button" class="qty-btn" data-qty="' +
              entry.productId +
              '|' +
              entry.variantId +
              '|-1" aria-label="کاهش تعداد">' +
              icons.minus +
              '</button>' +
              '        <span class="qty-value">' +
              ZT.formatPersianNumber(entry.quantity) +
              '</span>' +
              '        <button type="button" class="qty-btn" data-qty="' +
              entry.productId +
              '|' +
              entry.variantId +
              '|1" aria-label="افزایش تعداد">' +
              icons.plus +
              '</button>' +
              '      </div>' +
              '      <span class="cart-item-price">' +
              ZT.formatToman(entry.lineTotal) +
              '</span>' +
              '    </div>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('') +
        '</div>';

      var directMessage = buildCartMessage();
      footerHtml =
        '<div class="drawer-footer">' +
        '  <div class="drawer-subtotal"><span>جمع کل</span><strong>' +
        ZT.formatToman(subtotal) +
        '</strong></div>' +
        '  <p class="drawer-note">' +
        ZT.config.shippingNote +
        ' · ثبت نهایی از طریق تلگرام</p>' +
        '  <div class="drawer-actions">' +
        '    <button type="button" class="btn btn-primary" id="drawer-checkout-btn">تکمیل اطلاعات و ثبت سفارش</button>' +
        '    <a class="btn btn-secondary" href="' +
        ZT.buildTelegramOrderUrl(directMessage) +
        '" target="_blank" rel="noopener noreferrer">' +
        icons.telegram +
        '<span>ارسال سریع سبد به تلگرام</span></a>' +
        '  </div>' +
        '</div>';
    }

    panel.innerHTML = headerHtml + bodyHtml + footerHtml;

    document.getElementById('close-cart-btn').addEventListener('click', function () {
      closeOverlay(cartOverlay);
      if (drawerView === 'confirmed') drawerView = 'cart';
    });

    var backBtn = document.getElementById('drawer-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        drawerView = 'cart';
        renderCartDrawer();
      });
    }

    var checkoutBtn = document.getElementById('drawer-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        drawerView = 'checkout';
        renderCartDrawer();
      });
    }

    var checkoutForm = document.getElementById('drawer-checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('co-name').value.trim();
        var phone = document.getElementById('co-phone').value.trim();
        var address = document.getElementById('co-address').value.trim();
        var err = document.getElementById('co-error');

        if (!name || !phone || !address) {
          err.textContent = 'لطفاً نام، شماره تماس و آدرس تحویل را کامل وارد کنید.';
          err.hidden = false;
          return;
        }

        err.hidden = true;
        var rand = Math.floor(1000 + Math.random() * 8999);
        var orderCode = 'ZT-' + ZT.formatPersianNumber(rand).replace(/٬/g, '');
        var summaryText = buildCartMessage(name, phone, address);
        currentReceipt = {
          orderCode: orderCode,
          fullName: name,
          phone: phone,
          address: address,
          total: subtotal,
          summaryText: summaryText,
        };
        clearCart();
        drawerView = 'confirmed';
        renderCartDrawer();
      });
    }

    var copyBtn = document.getElementById('copy-receipt-btn');
    if (copyBtn && currentReceipt) {
      copyBtn.addEventListener('click', function () {
        copyText(currentReceipt.summaryText);
      });
    }

    var finishBtn = document.getElementById('finish-receipt-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', function () {
        drawerView = 'cart';
        currentReceipt = null;
        closeOverlay(cartOverlay);
      });
    }

    panel.querySelectorAll('[data-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-qty').split('|');
        updateCartQuantity(parts[0], parts[1], parseInt(parts[2], 10));
      });
    });

    panel.querySelectorAll('[data-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-remove').split('|');
        removeCartItem(parts[0], parts[1]);
      });
    });
  }

  /* -------------------- Product Card Renderer -------------------- */
  function buildProductCardHtml(product) {
    return (
      '<article class="product-card reveal is-visible">' +
      '  <div class="product-card-media" data-open-product="' +
      product.id +
      '" role="button" tabindex="0" aria-label="مشاهده جزئیات ' +
      product.name +
      '">' +
      '    <img src="' +
      product.image +
      '" alt="' +
      product.imageAlt +
      '" loading="lazy" />' +
      '  </div>' +
      '  <p class="product-card-category">' +
      product.categoryLabel +
      '</p>' +
      '  <h3 class="product-card-title" data-open-product="' +
      product.id +
      '" role="button" tabindex="0">' +
      product.name +
      '</h3>' +
      '  <p class="product-card-desc">' +
      product.shortDescription +
      '</p>' +
      '  <p class="product-card-price">' +
      ZT.formatToman(product.price) +
      '</p>' +
      '  <div class="product-card-actions">' +
      '    <button type="button" class="btn btn-primary" data-add-cart="' +
      product.id +
      '">سفارش محصول</button>' +
      '    <button type="button" class="btn btn-secondary" data-open-product="' +
      product.id +
      '">جزئیات</button>' +
      '  </div>' +
      '</article>'
    );
  }

  function bindProductCardEvents(root) {
    root.querySelectorAll('[data-open-product]').forEach(function (el) {
      el.addEventListener('click', function () {
        openProductModal(el.getAttribute('data-open-product'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProductModal(el.getAttribute('data-open-product'));
        }
      });
    });

    root.querySelectorAll('[data-add-cart]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        addToCart(btn.getAttribute('data-add-cart'), '', 1, true);
      });
    });
  }

  /* -------------------- Products Page Catalog -------------------- */
  function initCatalogPage() {
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;

    var params = new URLSearchParams(window.location.search);
    var activeCategory = params.get('category') || 'all';
    var searchInput = document.getElementById('catalog-search');
    var sortSelect = document.getElementById('catalog-sort');
    var tabs = document.querySelectorAll('[data-filter-category]');

    function render() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var sortBy = sortSelect ? sortSelect.value : 'featured';

      var list = ZT.products.filter(function (product) {
        var catMatch =
          activeCategory === 'all' || product.category === activeCategory;
        if (!catMatch) return false;
        if (!query) return true;
        var hay = (
          product.name +
          ' ' +
          product.shortDescription +
          ' ' +
          product.categoryLabel
        ).toLowerCase();
        return hay.indexOf(query) !== -1;
      });

      if (sortBy === 'price-asc') {
        list = list.slice().sort(function (a, b) {
          return a.price - b.price;
        });
      } else if (sortBy === 'price-desc') {
        list = list.slice().sort(function (a, b) {
          return b.price - a.price;
        });
      }

      tabs.forEach(function (tab) {
        tab.classList.toggle(
          'is-active',
          tab.getAttribute('data-filter-category') === activeCategory
        );
      });

      if (list.length === 0) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1 / -1;">' +
          '  <h3 class="title-lg">محصولی یافت نشد</h3>' +
          '  <p class="body-md">فیلتر یا عبارت جستجو را تغییر دهید.</p>' +
          '  <button type="button" class="btn btn-primary" id="reset-catalog-btn">نمایش همه محصولات</button>' +
          '</div>';
        document
          .getElementById('reset-catalog-btn')
          .addEventListener('click', function () {
            activeCategory = 'all';
            if (searchInput) searchInput.value = '';
            if (sortSelect) sortSelect.value = 'featured';
            render();
          });
      } else {
        grid.innerHTML = list.map(buildProductCardHtml).join('');
        bindProductCardEvents(grid);
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCategory = tab.getAttribute('data-filter-category');
        var newUrl =
          activeCategory === 'all'
            ? './products.html'
            : './products.html?category=' + activeCategory;
        window.history.replaceState({}, '', newUrl);
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', render);
    if (sortSelect) sortSelect.addEventListener('change', render);

    render();
  }

  /* -------------------- Contact Page Form & FAQ -------------------- */
  function initContactPage() {
    var form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('contact-name').value.trim();
        var contactInfo = document.getElementById('contact-info').value.trim();
        var topic = document.getElementById('contact-topic').value;
        var message = document.getElementById('contact-message').value.trim();
        var err = document.getElementById('contact-error');
        var success = document.getElementById('contact-success');

        if (!name || !contactInfo || !message) {
          err.textContent = 'لطفاً نام، راه ارتباطی و متن پیام را کامل وارد کنید.';
          err.hidden = false;
          return;
        }

        err.hidden = true;
        var formatted =
          'سلام، پیام جدید از سایت Zero tech:\n' +
          'نام: ' +
          name +
          '\n' +
          'موضوع: ' +
          topic +
          '\n' +
          'راه ارتباطی: ' +
          contactInfo +
          '\n' +
          'پیام: ' +
          message;

        form.hidden = true;
        success.hidden = false;
        document
          .getElementById('contact-tg-link')
          .setAttribute('href', ZT.buildTelegramOrderUrl(formatted));
        document.getElementById('contact-copy-btn').onclick = function () {
          copyText(formatted);
        };
      });

      var resetBtn = document.getElementById('contact-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          form.reset();
          form.hidden = false;
          document.getElementById('contact-success').hidden = true;
        });
      }
    }

    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var isOpen = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item.is-open').forEach(function (el) {
          el.classList.remove('is-open');
          el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* -------------------- Header, Mobile Menu & Scroll Reveal -------------------- */
  function initChrome() {
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var menuBtn = document.querySelector('[data-menu-toggle]');
    var mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    document.querySelectorAll('[data-open-search]').forEach(function (btn) {
      btn.addEventListener('click', openSearchModal);
    });

    document.querySelectorAll('[data-open-cart]').forEach(function (btn) {
      btn.addEventListener('click', openCartDrawer);
    });

    document.querySelectorAll('[data-open-privacy]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openOverlay(privacyOverlay);
      });
    });

    // Bind any static product cards on index.html
    bindProductCardEvents(document);

    // Scroll Reveal
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  /* -------------------- Boot -------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    buildSharedOverlays();
    updateCartBadges();
    initChrome();
    initCatalogPage();
    initContactPage();
  });
})();
