/* ==========================================================================
   ASH & BEANS — Storefront Ordering Logic
   Split Hero Switcher, Sticky Names-Only Category Bar, Live Search,
   Customization Modal, Inline Card Steppers & Cart Drawer
   ========================================================================== */

(function () {
  'use strict';

  const CATEGORIES = window.ASH_CATEGORIES || [];
  const MENU = window.ASH_MENU_DATA || [];
  const ADDONS = window.ASH_ADDONS || {};
  const UPSELL_IDS = window.ASH_UPSELL_IDS || [];

  /* Minimal line-art doodles shown in resting category tabs (hidden when sticky!) */
  const CAT_ICONS = {
    combos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    burgers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 7 0 0 1 16 0Z"/><path d="M3 14c1.5 1 3-1 4.5 0s3-1 4.5 0 3-1 4.5 0 3-1 4.5 0"/><rect x="4" y="15.5" width="16" height="2.5" rx="1.2"/><path d="M5 18.5h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/></svg>',
    shawarmas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4.5 19.5 15.5a2.8 2.8 0 0 1-4 4L4.5 8.5a2.8 2.8 0 0 1 4-4Z"/><path d="m9.5 13.5 4-4"/><path d="m12.5 16.5 4-4"/></svg>',
    pastas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13h16a8 8 0 0 1-16 0Z"/><path d="M6 13c1.5-2.5 4-2.5 5.5 0"/><path d="M12.5 13c1.5-2.5 4-2.5 5.5 0"/><path d="M8 21h8"/></svg>',
    crispy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23Z"/><path d="m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10h1.5a3 3 0 0 1 0 6H17"/><path d="M5 10h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5v-6Z"/><path d="M9 6.5c0-1.2 1-1.8 1-3"/><path d="M13 6.5c0-1.2 1-1.8 1-3"/></svg>'
  };

  /* -------------------- State -------------------- */
  let cart = [];
  let searchQuery = '';
  let appliedDiscount = 0;
  let orderMode = 'Delivery';
  let orderArea = 'Lalazar, Rawalpindi';
  let activeHero = 0;
  let heroTimer = null;
  let toastTimer = null;

  let modalItem = null;
  let modalVariantIdx = 0;
  let modalAddons = new Set();
  let modalQty = 1;

  /* -------------------- DOM Refs -------------------- */
  const menuNavSentinel = document.getElementById('menuNavSentinel');
  const menuCommandBar = document.getElementById('menuCommandBar');
  const menuCatRail = document.getElementById('menuCatRail');
  const menuSectionsWrap = document.getElementById('menuSectionsWrap');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const menuSearchClear = document.getElementById('menuSearchClear');
  const fabTopBtn = document.getElementById('fabTopBtn');

  const headerOrderModeLabel = document.getElementById('headerOrderModeLabel');
  const headerLocationLabel = document.getElementById('headerLocationLabel');
  const headerCartBadge = document.getElementById('headerCartBadge');
  const floatingCartBar = document.getElementById('floatingCartBar');
  const fcbCount = document.getElementById('fcbCount');
  const fcbTotal = document.getElementById('fcbTotal');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cdCount = document.getElementById('cdCount');
  const cdModeStrip = document.getElementById('cdModeStrip');
  const cartItemsBody = document.getElementById('cartItemsBody');
  const cartUpsellRail = document.getElementById('cartUpsellRail');
  const cdSubtotal = document.getElementById('cdSubtotal');
  const cdDiscountRow = document.getElementById('cdDiscountRow');
  const cdDiscount = document.getElementById('cdDiscount');
  const cdDelivery = document.getElementById('cdDelivery');
  const cdTotal = document.getElementById('cdTotal');
  const couponInput = document.getElementById('couponInput');
  const couponMsg = document.getElementById('couponMsg');

  const locationModal = document.getElementById('locationModal');
  const locModeTabs = document.querySelectorAll('.loc-mode-tab');
  const locDeliveryFields = document.getElementById('locDeliveryFields');
  const locBranchInfo = document.getElementById('locBranchInfo');
  const locAreaSelect = document.getElementById('locAreaSelect');

  const productModal = document.getElementById('productModal');
  const pdMediaWrap = document.getElementById('pdMediaWrap');
  const pdImg = document.getElementById('pdImg');
  const pdTitle = document.getElementById('pdTitle');
  const pdBasePrice = document.getElementById('pdBasePrice');
  const pdOldPrice = document.getElementById('pdOldPrice');
  const pdDesc = document.getElementById('pdDesc');
  const pdVariantGroup = document.getElementById('pdVariantGroup');
  const pdVariantHeading = document.getElementById('pdVariantHeading');
  const pdVariantsList = document.getElementById('pdVariantsList');
  const pdAddonGroup = document.getElementById('pdAddonGroup');
  const pdAddonsList = document.getElementById('pdAddonsList');
  const pdNotes = document.getElementById('pdNotes');
  const pdCharCount = document.getElementById('pdCharCount');
  const pdQtyVal = document.getElementById('pdQtyVal');
  const pdAddBtnPrice = document.getElementById('pdAddBtnPrice');

  const siteToast = document.getElementById('siteToast');

  /* -------------------- Helpers -------------------- */
  function formatRs(n) {
    return 'Rs. ' + Number(n).toLocaleString('en-PK');
  }

  function showToast(msg) {
    siteToast.textContent = msg;
    siteToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => siteToast.classList.remove('show'), 2300);
  }

  function lockBody(lock) {
    document.body.style.overflow = lock ? 'hidden' : '';
  }

  function getItemById(id) {
    return MENU.find((m) => m.id === id);
  }

  function getMinPrice(item) {
    return Math.min(...item.variants.map((v) => v.price));
  }

  function hasPriceRange(item) {
    if (item.variants.length <= 1) return false;
    return Math.max(...item.variants.map((v) => v.price)) > getMinPrice(item);
  }

  function getSimpleCartQty(itemId) {
    return cart.filter((c) => c.id === itemId).reduce((s, c) => s + c.qty, 0);
  }

  /* -------------------- Editorial Hero Switcher -------------------- */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('[data-hero-dot]');

  function goHero(idx) {
    activeHero = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === activeHero));
    heroDots.forEach((d, i) => d.classList.toggle('active', i === activeHero));
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goHero(activeHero + 1), 6500);
  }

  heroDots.forEach((dot) =>
    dot.addEventListener('click', () => {
      goHero(Number(dot.dataset.heroDot));
      restartHeroTimer();
    })
  );
  restartHeroTimer();

  document.querySelectorAll('[data-quick-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getItemById(btn.dataset.quickOpen);
      if (item) openProductModal(item);
    });
  });

  /* -------------------- Category Command Bar & Scroll-Spy -------------------- */
  function renderCategoryNavs() {
    menuCatRail.innerHTML = CATEGORIES.map(
      (cat, idx) => `
        <a href="#cat-${cat.id}" class="menu-cat-tab ${idx === 0 ? 'active' : ''}" data-cat-tab="${cat.id}">
          ${CAT_ICONS[cat.id] || ''}
          <span>${cat.name}</span>
        </a>
      `
    ).join('');
  }

  function setActiveCategoryUI(catId) {
    document.querySelectorAll('[data-cat-tab]').forEach((el) => {
      const match = el.dataset.catTab === catId;
      el.classList.toggle('active', match);
      if (match && menuCommandBar.classList.contains('is-stuck')) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  function handleScroll() {
    const sentinelTop = menuNavSentinel.getBoundingClientRect().top;
    const stickyThreshold = window.innerWidth <= 768 ? 66 : 2;
    menuCommandBar.classList.toggle('is-stuck', sentinelTop <= stickyThreshold);
    fabTopBtn?.classList.toggle('show', window.scrollY > 420);

    const blocks = document.querySelectorAll('.menu-cat-block[data-cat-id]');
    let current = CATEGORIES[0]?.id;
    blocks.forEach((blk) => {
      if (blk.getBoundingClientRect().top <= 165) current = blk.dataset.catId;
    });
    if (current) setActiveCategoryUI(current);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  fabTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------------------- Render Stacked Food Sections -------------------- */
  function buildFoodCardHTML(item) {
    const qty = getSimpleCartQty(item.id);
    const minPrice = getMinPrice(item);
    const showFrom = hasPriceRange(item);
    const tagHtml = item.tag
      ? `<span class="food-tag ${item.tagType === 'hot' ? 'is-hot' : item.tagType === 'save' ? 'is-save' : ''}">${item.tag}</span>`
      : '';

    const ctaHtml =
      qty > 0
        ? `<div class="food-stepper" data-stop-open>
             <button type="button" data-card-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
             <span>${qty}</span>
             <button type="button" data-card-inc="${item.id}" aria-label="Increase quantity">+</button>
           </div>`
        : `<button type="button" class="food-add-btn" data-card-add="${item.id}" data-stop-open><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Add To Cart</button>`;

    return `
      <article class="food-card" data-open-item="${item.id}" tabindex="0" role="button" aria-label="Customize ${item.name}">
        <div class="food-card-media ${item.isCombo ? 'is-combo' : ''}">
          ${tagHtml}
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <h3 class="food-title">${item.name}</h3>
        <p class="food-desc">${item.description}</p>
        <div class="food-price-row">
          <span class="food-price">${showFrom ? '<span class="food-price-prefix">from</span> ' : ''}${formatRs(minPrice)}</span>
          ${item.oldPrice ? `<span class="food-old-price">${formatRs(item.oldPrice)}</span>` : ''}
        </div>
        ${ctaHtml}
      </article>
    `;
  }

  function renderMenuSections() {
    const q = searchQuery.trim().toLowerCase();
    menuSearchClear.classList.toggle('show', q.length > 0);

    if (q) {
      const matches = MENU.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        menuSectionsWrap.innerHTML = `
          <div class="container">
            <div class="search-empty-state">
              <h3>No dishes matched &ldquo;${q.replace(/</g, '&lt;')}&rdquo;</h3>
              <p>Try searching for Beef Smash, Paris Stack, Laffa Wrap, Alfredo, Wings, or Latte.</p>
            </div>
          </div>
        `;
        return;
      }

      menuSectionsWrap.innerHTML = `
        <div class="menu-cat-block">
          <div class="container">
            <div class="cat-chapter-head">
              <div class="cat-chapter-left">
                <div class="cat-chapter-titles">
                  <h2>Search Results</h2>
                  <span class="cat-chapter-tag">Matching &ldquo;${q.replace(/</g, '&lt;')}&rdquo;</span>
                </div>
              </div>
            </div>
            <div class="food-grid">
              ${matches.map(buildFoodCardHTML).join('')}
            </div>
          </div>
        </div>
      `;
      return;
    }

    menuSectionsWrap.innerHTML = CATEGORIES.map((cat, idx) => {
      const items = MENU.filter((m) => m.category === cat.id);
      const gridClass = cat.cols === 3 ? 'food-grid cols-3' : 'food-grid';
      const chapterNum = String(idx + 1).padStart(2, '0');
      const inner = `
        <div class="cat-chapter-head">
          <div class="cat-chapter-left">
            <span class="cat-chapter-num" aria-hidden="true">${chapterNum}</span>
            <div class="cat-chapter-titles">
              <h2>${cat.title}</h2>
              <span class="cat-chapter-tag">${cat.tagline || ''}</span>
            </div>
          </div>
          <div class="cat-chapter-art" aria-hidden="true">
            <img src="${cat.leftCutout}" alt="" class="cat-art-img cat-art-back" />
            <img src="${cat.rightCutout}" alt="" class="cat-art-img cat-art-front" />
          </div>
        </div>
        <div class="${gridClass}">
          ${items.map(buildFoodCardHTML).join('')}
        </div>
      `;

      if (cat.isFeaturedDeals) {
        return `
          <section class="menu-cat-block is-featured-deals" id="cat-${cat.id}" data-cat-id="${cat.id}">
            <div class="container">
              <div class="deals-panel">${inner}</div>
            </div>
          </section>
        `;
      }

      return `
        <section class="menu-cat-block" id="cat-${cat.id}" data-cat-id="${cat.id}">
          <div class="container">${inner}</div>
        </section>
      `;
    }).join('');
  }

  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenuSections();
  });

  menuSearchClear.addEventListener('click', () => {
    searchQuery = '';
    menuSearchInput.value = '';
    renderMenuSections();
    menuSearchInput.focus();
  });

  menuSectionsWrap.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-card-add]');
    if (addBtn) {
      e.stopPropagation();
      const item = getItemById(addBtn.dataset.cardAdd);
      if (!item) return;
      if (item.variants.length > 1) openProductModal(item);
      else addConfiguredToCart(item, 0, [], '', 1);
      return;
    }

    const incBtn = e.target.closest('[data-card-inc]');
    if (incBtn) {
      e.stopPropagation();
      const item = getItemById(incBtn.dataset.cardInc);
      if (!item) return;
      const existing = [...cart].reverse().find((c) => c.id === item.id);
      if (existing) {
        existing.qty += 1;
        syncUI();
      }
      return;
    }

    const decBtn = e.target.closest('[data-card-dec]');
    if (decBtn) {
      e.stopPropagation();
      const id = decBtn.dataset.cardDec;
      for (let i = cart.length - 1; i >= 0; i--) {
        if (cart[i].id === id) {
          cart[i].qty -= 1;
          if (cart[i].qty <= 0) cart.splice(i, 1);
          break;
        }
      }
      syncUI();
      return;
    }

    const card = e.target.closest('[data-open-item]');
    if (card) {
      const item = getItemById(card.dataset.openItem);
      if (item) openProductModal(item);
    }
  });

  menuSectionsWrap.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-open-item]');
    if (card && e.target === card) {
      e.preventDefault();
      const item = getItemById(card.dataset.openItem);
      if (item) openProductModal(item);
    }
  });

  /* -------------------- Split Product Customization Modal -------------------- */
  function openProductModal(item) {
    modalItem = item;
    modalVariantIdx = 0;
    modalAddons = new Set();
    modalQty = 1;

    pdMediaWrap.classList.toggle('is-combo', Boolean(item.isCombo));
    pdImg.src = item.image;
    pdImg.alt = item.name;
    pdTitle.textContent = item.name;
    pdDesc.textContent = item.description;
    pdNotes.value = '';
    pdCharCount.textContent = '0';

    if (item.oldPrice) {
      pdOldPrice.style.display = 'inline';
      pdOldPrice.textContent = formatRs(item.oldPrice);
    } else {
      pdOldPrice.style.display = 'none';
    }

    if (item.variants.length > 1) {
      pdVariantGroup.style.display = 'block';
      pdVariantHeading.textContent = item.variantHeading || 'Choose Option';
      pdVariantsList.innerHTML = item.variants
        .map(
          (v, idx) => `
            <label class="pd-option-row ${idx === 0 ? 'selected' : ''}">
              <span class="pd-option-left">
                <input type="radio" name="pdVariant" value="${idx}" ${idx === 0 ? 'checked' : ''} />
                <span>${v.label}</span>
              </span>
              <span class="pd-option-price">${formatRs(v.price)}</span>
            </label>
          `
        )
        .join('');
    } else {
      pdVariantGroup.style.display = 'none';
    }

    const addonList = item.addonGroup ? ADDONS[item.addonGroup] || [] : [];
    if (addonList.length > 0) {
      pdAddonGroup.style.display = 'block';
      pdAddonsList.innerHTML = addonList
        .map(
          (a) => `
            <label class="pd-option-row">
              <span class="pd-option-left">
                <input type="checkbox" value="${a.id}" />
                <span>${a.label}</span>
              </span>
              <span class="pd-option-price">+ ${formatRs(a.price)}</span>
            </label>
          `
        )
        .join('');
    } else {
      pdAddonGroup.style.display = 'none';
    }

    updateModalPrice();
    productModal.classList.add('open');
    lockBody(true);
  }

  function closeProductModal() {
    productModal.classList.remove('open');
    lockBody(false);
    modalItem = null;
  }

  function updateModalPrice() {
    if (!modalItem) return;
    const base = (modalItem.variants[modalVariantIdx] || modalItem.variants[0]).price;
    const addonList = modalItem.addonGroup ? ADDONS[modalItem.addonGroup] || [] : [];
    let addonsSum = 0;
    modalAddons.forEach((id) => {
      const found = addonList.find((a) => a.id === id);
      if (found) addonsSum += found.price;
    });
    const unit = base + addonsSum;
    pdBasePrice.textContent = formatRs(base);
    pdQtyVal.textContent = modalQty;
    pdAddBtnPrice.textContent = formatRs(unit * modalQty);
  }

  pdVariantsList.addEventListener('change', (e) => {
    const radio = e.target.closest('input[name="pdVariant"]');
    if (!radio) return;
    modalVariantIdx = Number(radio.value);
    pdVariantsList.querySelectorAll('.pd-option-row').forEach((r, i) => {
      r.classList.toggle('selected', i === modalVariantIdx);
    });
    updateModalPrice();
  });

  pdAddonsList.addEventListener('change', (e) => {
    const cb = e.target.closest('input[type="checkbox"]');
    if (!cb) return;
    if (cb.checked) modalAddons.add(cb.value);
    else modalAddons.delete(cb.value);
    cb.closest('.pd-option-row')?.classList.toggle('selected', cb.checked);
    updateModalPrice();
  });

  pdNotes.addEventListener('input', () => {
    pdCharCount.textContent = String(pdNotes.value.length);
  });

  document.getElementById('pdQtyMinus').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      updateModalPrice();
    }
  });
  document.getElementById('pdQtyPlus').addEventListener('click', () => {
    modalQty += 1;
    updateModalPrice();
  });

  document.getElementById('pdAddBtn').addEventListener('click', () => {
    if (!modalItem) return;
    const addonList = modalItem.addonGroup ? ADDONS[modalItem.addonGroup] || [] : [];
    const chosenAddons = addonList.filter((a) => modalAddons.has(a.id));
    addConfiguredToCart(modalItem, modalVariantIdx, chosenAddons, pdNotes.value.trim(), modalQty);
    closeProductModal();
  });

  document.getElementById('closeProductModalBtn').addEventListener('click', closeProductModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });

  /* -------------------- Location / Order Mode Modal -------------------- */
  let pendingMode = orderMode;

  function openLocationModal() {
    pendingMode = orderMode;
    syncLocationModalUI();
    locationModal.classList.add('open');
    lockBody(true);
  }

  function closeLocationModal() {
    locationModal.classList.remove('open');
    lockBody(false);
  }

  function syncLocationModalUI() {
    locModeTabs.forEach((t) => t.classList.toggle('active', t.dataset.mode === pendingMode));
    const isDel = pendingMode === 'Delivery';
    locDeliveryFields.style.display = isDel ? 'block' : 'none';
    locBranchInfo.style.display = isDel ? 'none' : 'grid';
  }

  locModeTabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      pendingMode = tab.dataset.mode;
      syncLocationModalUI();
    })
  );

  document.getElementById('confirmLocationBtn').addEventListener('click', () => {
    orderMode = pendingMode;
    orderArea = locAreaSelect.value;
    if (orderMode === 'Delivery') {
      headerOrderModeLabel.textContent = 'Delivery to';
      headerLocationLabel.textContent = orderArea;
      cdModeStrip.innerHTML = `Delivery to <strong>${orderArea}</strong>`;
    } else if (orderMode === 'Pick-Up') {
      headerOrderModeLabel.textContent = 'Pick-Up from';
      headerLocationLabel.textContent = 'Lalazar Branch';
      cdModeStrip.innerHTML = `Pick-Up from <strong>Ash &amp; Beans, Lalazar</strong>`;
    } else {
      headerOrderModeLabel.textContent = 'Dine-In at';
      headerLocationLabel.textContent = 'Lalazar Branch';
      cdModeStrip.innerHTML = `Dine-In at <strong>Ash &amp; Beans, Lalazar</strong>`;
    }
    closeLocationModal();
    showToast(`${orderMode} location updated`);
  });

  document.getElementById('openLocationModalBtn').addEventListener('click', openLocationModal);
  document.getElementById('closeLocationModalBtn').addEventListener('click', closeLocationModal);
  locationModal.addEventListener('click', (e) => {
    if (e.target === locationModal) closeLocationModal();
  });

  /* -------------------- Cart & Upsells -------------------- */
  function addConfiguredToCart(item, variantIdx, addons, note, qty) {
    const variant = item.variants[variantIdx] || item.variants[0];
    const addonIds = addons.map((a) => a.id).sort().join(',');
    const addonLabels = addons.map((a) => a.label);
    const addonSum = addons.reduce((s, a) => s + a.price, 0);
    const unitPrice = variant.price + addonSum;
    const key = `${item.id}|${variant.label}|${addonIds}|${note}`;

    const existing = cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: item.id,
        name: item.name,
        image: item.image,
        variant: variant.label,
        addons: addonLabels,
        note,
        unitPrice,
        qty
      });
    }
    syncUI();
    showToast(`Item added to cart — ${item.name}`);
  }

  function renderCart() {
    const totalQty = cart.reduce((s, c) => s + c.qty, 0);
    const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    const discount = Math.round(subtotal * appliedDiscount);
    const grand = Math.max(0, subtotal - discount);

    headerCartBadge.textContent = totalQty;
    cdCount.textContent = totalQty;
    fcbCount.textContent = totalQty;
    fcbTotal.textContent = formatRs(grand);
    floatingCartBar.classList.toggle('show', totalQty > 0);
    document.body.classList.toggle('has-cart', totalQty > 0);

    cdSubtotal.textContent = formatRs(subtotal);
    if (discount > 0) {
      cdDiscountRow.style.display = 'flex';
      cdDiscount.textContent = `- ${formatRs(discount)}`;
    } else {
      cdDiscountRow.style.display = 'none';
    }
    cdDelivery.textContent = orderMode === 'Delivery' ? 'Free' : '—';
    cdTotal.textContent = formatRs(grand);

    if (cart.length === 0) {
      cartItemsBody.innerHTML = `
        <div class="cd-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto;color:var(--color-kraft);"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <h4>Your cart is empty</h4>
          <p>Add burgers, shawarmas, pastas or freshly brewed coffee to begin.</p>
        </div>
      `;
      return;
    }

    cartItemsBody.innerHTML = cart
      .map((c) => {
        const metaParts = [c.variant, ...c.addons].filter(Boolean).join(' · ');
        return `
          <div class="cd-item" data-cart-key="${c.key.replace(/"/g, '&quot;')}">
            <img src="${c.image}" alt="${c.name}" />
            <div class="cd-item-info">
              <h4>${c.name}</h4>
              <div class="cd-item-meta">${metaParts}</div>
              ${c.note ? `<div class="cd-item-note">&ldquo;${c.note.replace(/</g, '&lt;')}&rdquo;</div>` : ''}
              <div class="cd-qty">
                <button type="button" data-cd-delta="-1" aria-label="Decrease">&minus;</button>
                <span>${c.qty}</span>
                <button type="button" data-cd-delta="1" aria-label="Increase">+</button>
              </div>
            </div>
            <div class="cd-item-right">
              <strong>${formatRs(c.unitPrice * c.qty)}</strong>
              <button type="button" class="cd-remove" data-cd-remove>Remove</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderUpsells() {
    const items = UPSELL_IDS.map(getItemById).filter(Boolean);
    cartUpsellRail.innerHTML = items
      .map(
        (item) => `
          <div class="upsell-card">
            <img src="${item.image}" alt="${item.name}" />
            <strong>${item.name}</strong>
            <button type="button" data-upsell-add="${item.id}">+ ${formatRs(getMinPrice(item))}</button>
          </div>
        `
      )
      .join('');
  }

  cartUpsellRail.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-upsell-add]');
    if (!btn) return;
    const item = getItemById(btn.dataset.upsellAdd);
    if (item) addConfiguredToCart(item, 0, [], '', 1);
  });

  cartItemsBody.addEventListener('click', (e) => {
    const row = e.target.closest('.cd-item');
    if (!row) return;
    const key = row.dataset.cartKey;
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;

    const delta = e.target.closest('[data-cd-delta]');
    if (delta) {
      cart[idx].qty += Number(delta.dataset.cdDelta);
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      syncUI();
      return;
    }

    if (e.target.closest('[data-cd-remove]')) {
      cart.splice(idx, 1);
      syncUI();
    }
  });

  function openCart() {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    lockBody(true);
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    lockBody(false);
  }

  document.getElementById('headerCartBtn').addEventListener('click', openCart);
  floatingCartBar.addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart = [];
    appliedDiscount = 0;
    couponInput.value = '';
    couponMsg.textContent = '';
    syncUI();
    showToast('Cart cleared');
  });

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    if (code === 'ASH15') {
      appliedDiscount = 0.15;
      couponMsg.style.color = 'var(--color-olive)';
      couponMsg.textContent = 'ASH15 applied — 15% off!';
      renderCart();
    } else if (!code) {
      appliedDiscount = 0;
      couponMsg.textContent = '';
      renderCart();
    } else {
      couponMsg.style.color = 'var(--color-ember)';
      couponMsg.textContent = 'Try code ASH15 for 15% off.';
    }
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a dish to your cart first');
      closeCart();
      return;
    }
    const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    const total = Math.max(0, subtotal - Math.round(subtotal * appliedDiscount));
    const lines = cart
      .map((c) => {
        const extras = c.addons.length ? ` [+ ${c.addons.join(', ')}]` : '';
        const note = c.note ? ` ("${c.note}")` : '';
        return `${c.qty}x ${c.name} (${c.variant})${extras}${note} — ${formatRs(c.unitPrice * c.qty)}`;
      })
      .join('\n');
    const summary = `Ash & Beans Order (${orderMode}: ${orderArea})\n${lines}\nTotal: ${formatRs(total)}\nCall 051-5122164 to confirm.`;
    navigator.clipboard?.writeText(summary).catch(() => {});
    showToast(`Order copied (${formatRs(total)}) — Call 051-5122164`);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeLocationModal();
      closeCart();
    }
  });

  function syncUI() {
    renderCart();
    renderMenuSections();
  }

  /* -------------------- Initial Mount -------------------- */
  renderCategoryNavs();
  renderUpsells();
  renderMenuSections();
  renderCart();
  handleScroll();
})();
