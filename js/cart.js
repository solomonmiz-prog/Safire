function normalizeCartValue(value) {
    return String(value || '').trim().toLowerCase();
}

function normalizeCartColor(value) {
    return normalizeCartValue(value).split('/')[0].trim().replace(/\s+/g, '-');
}

function formatCartColorLabel(colorValue) {
    const raw = String(colorValue || '').trim();
    if (!raw) return 'Default';

    return raw
        .split(/[\s\-_/]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join(' ');
}

function sanitizeCheckoutString(value, maxLength) {
    const limit = Math.max(1, Number(maxLength) || 120);
    return String(value || '')
        .replace(/[\r\n\t]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, limit);
}

function isValidStripePriceId(value) {
    const candidate = String(value || '').trim();
    return /^price_[A-Za-z0-9]+$/.test(candidate);
}

function getProductByName(name) {
    const normalizedName = normalizeCartValue(name);
    if (!normalizedName) return null;

    const catalogLists = [];
    if (typeof products !== 'undefined' && Array.isArray(products)) catalogLists.push(products);
    if (typeof productsData !== 'undefined' && Array.isArray(productsData)) catalogLists.push(productsData);

    for (const list of catalogLists) {
        const match = list.find((entry) => normalizeCartValue(entry && entry.name) === normalizedName);
        if (match) return match;
    }

    return null;
}

function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem('cart') || '[]');
        if (!Array.isArray(parsed)) return [];

        const sanitizedCart = parsed
            .map((item) => {
                const normalizedProductId = normalizeCartValue(item.productId || item.id);
                const matchedProduct = getProductById(normalizedProductId) || getProductByName(item.name);
                const canonicalProductId = normalizeCartValue(matchedProduct?.id || matchedProduct?.productId || normalizedProductId);
                const sampleKey = String(item.sampleKey || '').trim();
                const sample = typeof getMatchingSampleSaleItem === 'function'
                    ? getMatchingSampleSaleItem(sampleKey, canonicalProductId, item.color, item.size) : null;
                const normalizedPrice = sample ? sample.price : (getCanonicalProductPrice(canonicalProductId) || (matchedProduct ? (Number(matchedProduct.price) || 0) : (Number(item.price) || 0)));

                const selectedImage = String(item.image || item.images?.[0] || '').trim();
                const resolvedImage = getColorwayImage(matchedProduct, item.color) || selectedImage || matchedProduct?.images?.[0] || matchedProduct?.colorways?.[0]?.images?.[0] || '';

                return {
                    productId: canonicalProductId,
                    sampleKey,
                    name: item.name || matchedProduct?.name || 'Item',
                    color: normalizeCartColor(item.color),
                    size: normalizeCartValue(item.size),
                    price: normalizedPrice,
                    quantity: sample ? 1 : Math.max(1, Number(item.quantity) || 1),
                    image: resolvedImage
                };
            })
            .filter((item) => getProductById(item.productId) || getProductByName(item.name));

        const pricesUpdated = sanitizedCart.some((item) => {
            const originalItem = parsed.find((entry) => {
                const entryId = normalizeCartValue(entry.productId || entry.id || '');
                return entryId && entryId === item.productId
                    && String(entry.name || '').trim() === String(item.name || '').trim();
            });
            const originalPrice = Number(originalItem && originalItem.price !== undefined ? originalItem.price : item.price) || 0;
            const currentPrice = Number(item.price) || 0;
            return originalPrice !== currentPrice;
        });

        if (sanitizedCart.length !== parsed.length || pricesUpdated) {
            saveCart(sanitizedCart);
        }

        return sanitizedCart;
    } catch (_error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showCartStatusMessage(message, type = 'error') {
    const statusElement = document.getElementById('cart-status');
    if (!statusElement) return;

    statusElement.style.display = 'block';
    statusElement.textContent = String(message || '');

    if (type === 'success') {
        statusElement.style.background = '#eaf7ef';
        statusElement.style.color = '#1e6b3a';
        statusElement.style.border = '1px solid #b7e4c7';
        return;
    }

    if (type === 'warning') {
        statusElement.style.background = '#fff6e5';
        statusElement.style.color = '#8a5a00';
        statusElement.style.border = '1px solid #ffe0a3';
        return;
    }

    statusElement.style.background = '#fdecec';
    statusElement.style.color = '#8b1f1f';
    statusElement.style.border = '1px solid #f5b5b5';
}

function hasAcceptedCheckoutTerms() {
    return document.getElementById('accept-terms')?.checked === true;
}

function updateCheckoutTermsState() {
    const accepted = hasAcceptedCheckoutTerms();
    const checkoutButton = document.getElementById('cart-checkout-button');
    const recommendationCheckoutButton = document.getElementById('recommendation-dialog-checkout');
    const dialog = document.getElementById('recommendation-dialog');

    if (checkoutButton) checkoutButton.disabled = !accepted;
    if (recommendationCheckoutButton) recommendationCheckoutButton.disabled = !accepted;

    if (dialog?.open) {
        setRecommendationDialogStatus(
            accepted ? '' : 'Accept the Terms & Conditions in your bag before checkout.',
            'warning'
        );
    }
}

function initializeCheckoutTermsAcceptance() {
    const checkbox = document.getElementById('accept-terms');
    if (!checkbox) return;

    if (checkbox.dataset.initialized !== 'true') {
        checkbox.dataset.initialized = 'true';
        checkbox.addEventListener('change', updateCheckoutTermsState);
    }

    updateCheckoutTermsState();
}

function getProductById(productId) {
    const normalizedProductId = normalizeCartValue(productId);
    if (!normalizedProductId) return null;

    const catalogLists = [];
    if (typeof products !== 'undefined' && Array.isArray(products)) catalogLists.push(products);
    if (typeof productsData !== 'undefined' && Array.isArray(productsData)) catalogLists.push(productsData);

    for (const list of catalogLists) {
        const match = list.find((entry) => {
            const productIds = [entry.id, entry.productId, entry.sku].filter((value) => value !== undefined && value !== null && value !== '');
            return productIds.some((value) => normalizeCartValue(value) === normalizedProductId);
        });
        if (match) return match;
    }

    return null;
}

function getCanonicalProductPrice(productId) {
    const explicit = {
        'safire-sweatpants': 50,
        'script-zip-hoodie': 60
    };

    const normalizedProductId = normalizeCartValue(productId);
    if (normalizedProductId && explicit[normalizedProductId] !== undefined) {
        return Number(explicit[normalizedProductId]) || 0;
    }

    const product = getProductById(productId);
    return product ? Number(product.price) || 0 : 0;
}

function getColorwayImage(product, colorName) {
    if (!product) return '';

    const normalizedColor = normalizeCartColor(colorName || '');
    const colorwayMatch = product.colorways?.find((entry) => {
        const entryName = normalizeCartColor(entry.name || '');
        return entryName && entryName === normalizedColor;
    });

    if (colorwayMatch?.images?.[0]) return colorwayMatch.images[0];
    if (normalizedColor) return '';
    if (product.images?.[0]) return product.images[0];
    return '';
}

function getStripePriceId(productId) {
    if (typeof stripePrices !== 'object' || stripePrices === null) return null;

    const normalizedProductId = String(productId || '').toLowerCase().trim();
    const hyphenKey = normalizedProductId.replace(/\s+/g, '-').replace(/_/g, '-');
    const tshirtHyphenKey = hyphenKey.replace(/tshirt/g, 't-shirt');
    const tshirtCompactKey = hyphenKey.replace(/t-shirt/g, 'tshirt');

    const explicitPriceId = stripePrices[normalizedProductId]
        || stripePrices[hyphenKey]
        || stripePrices[tshirtHyphenKey]
        || stripePrices[tshirtCompactKey];
    if (explicitPriceId) return explicitPriceId;

    // All Socrates hoodie colors should share the black Socrates Stripe price.
    if (hyphenKey.endsWith('socrates-hoodie')) {
        return stripePrices['black-socrates-hoodie'] || null;
    }

    return null;
}

function updateCartSectionLabel(count) {
    const label = document.getElementById('cart-section-label');
    if (!label) return;
    const total = Number(count) || 0;
    label.textContent = `${total} ${total === 1 ? 'item' : 'items'} in your bag`;
}

function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    const countElements = document.querySelectorAll('#cart-count');
    countElements.forEach((element) => {
        element.textContent = totalCount;
    });
    updateCartSectionLabel(totalCount);
}

function addToCart(item) {
    const cart = getCart();
    const productMatch = getProductById(item.productId || item.id);
    const sampleKey = String(item.sampleKey || '').trim();
    const sample = typeof getMatchingSampleSaleItem === 'function'
        ? getMatchingSampleSaleItem(sampleKey, item.productId, item.color, item.size) : null;
    const regularPrice = sample ? sample.price : (productMatch ? Number(productMatch.price) || 0 : Number(item.price) || 0);

    const normalizedItem = {
        productId: normalizeCartValue(item.productId),
        sampleKey,
        name: item.name,
        color: normalizeCartColor(item.color),
        size: normalizeCartValue(item.size),
        price: regularPrice,
        quantity: 1,
        image: (sample && String(item.image || '').trim()) || getColorwayImage(productMatch, item.color) || String(item.image || item.images?.[0] || '').trim() || productMatch?.images?.[0] || productMatch?.colorways?.[0]?.images?.[0] || ''
    };

    const existingIndex = cart.findIndex((entry) => (
        normalizeCartValue(entry.productId) === normalizedItem.productId
        && String(entry.sampleKey || '') === normalizedItem.sampleKey
        && normalizeCartColor(entry.color) === normalizedItem.color
        && normalizeCartValue(entry.size) === normalizedItem.size
    ));

    if (existingIndex >= 0 && !sample) {
        cart[existingIndex].quantity = (Number(cart[existingIndex].quantity) || 1) + 1;
    } else if (existingIndex < 0) {
        cart.push(normalizedItem);
    }

    saveCart(cart);
    updateCartCount();
}

function removeCartItem(index) {
    const cart = getCart();
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function updateCartItemQuantity(index, delta) {
    const cart = getCart();
    if (index < 0 || index >= cart.length) return;

    const nextQuantity = (Number(cart[index].quantity) || 1) + Number(delta || 0);
    if (nextQuantity <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = cart[index].sampleKey ? Math.min(1, nextQuantity) : nextQuantity;
    }

    saveCart(cart);
    renderCart();
}


function getRecommendedProducts() {
    const cart = getCart();
    const cartIds = new Set(cart.map((item) => normalizeCartValue(item.productId)).filter(Boolean));
    const sourceProducts = Array.isArray(products) ? products : [];

    const pool = sourceProducts.filter((product) => {
        if (!product || !product.name) return false;
        if (cartIds.has(normalizeCartValue(product.id))) return false;
        if (product.soldOut) return false;
        return true;
    });

    const cartText = cart
        .map((item) => `${item.productId || ''} ${item.name || ''}`.toLowerCase())
        .join(' ');

    const categoryRules = [
        {
            match: /hoodie|crewneck|zip|quarter/i,
            priority: ['waffle-barrel', 'mesh-drawstring-shorts', 'classic-quarter-zip', 'safire-shores-crewneck', 'waffle-hoodie']
        },
        {
            match: /t-shirt|shirt|tee/i,
            priority: ['waffle-hoodie', 'classic-quarter-zip', 'safire-horizon-zip-hoodie', 'safire-shores-crewneck']
        },
        {
            match: /shorts|barrel|sweatpants|pants/i,
            priority: ['waffle-hoodie', 'safire-horizon-zip-hoodie', 'classic-quarter-zip', 'waffle-barrel']
        },
        {
            match: /beanie|hat|accessory/i,
            priority: ['waffle-hoodie', 'black-socrates-hoodie', 'classic-quarter-zip']
        }
    ];

    let preferredIds = [];
    for (const rule of categoryRules) {
        if (rule.match.test(cartText)) {
            preferredIds = rule.priority;
            break;
        }
    }

    const ordered = [...preferredIds]
        .map((id) => pool.find((product) => normalizeCartValue(product.id) === id))
        .filter(Boolean);

    for (const product of pool) {
        const productId = normalizeCartValue(product.id);
        const exists = ordered.some((entry) => normalizeCartValue(entry.id) === productId);
        if (!exists) ordered.push(product);
    }

    return ordered.slice(0, 2);
}

function getAvailableRecommendationSizes(product) {
    const sizes = Array.isArray(product?.sizes) && product.sizes.length
        ? product.sizes
        : ['one-size'];
    const stockEntries = Object.entries(product?.stock || {});

    return sizes.filter((size) => {
        const stockEntry = stockEntries.find(([stockSize]) => normalizeCartValue(stockSize) === normalizeCartValue(size));
        return !stockEntry || Number(stockEntry[1]) > 0;
    });
}

function setRecommendationDialogStatus(message, type = 'error') {
    const status = document.getElementById('recommendation-dialog-status');
    if (!status) return;

    status.textContent = String(message || '');
    status.dataset.type = type;
}

function openRecommendationDialog(productId) {
    const product = getProductById(productId);
    const dialog = document.getElementById('recommendation-dialog');
    if (!dialog || !product || product.soldOut) {
        showCartStatusMessage('This recommendation is currently unavailable.', 'warning');
        return;
    }

    const sizes = getAvailableRecommendationSizes(product);
    if (sizes.length === 0) {
        showCartStatusMessage('This recommendation is currently unavailable.', 'warning');
        return;
    }

    const title = document.getElementById('recommendation-dialog-title');
    const price = document.getElementById('recommendation-dialog-price');
    const sizeOptions = document.getElementById('recommendation-dialog-sizes');
    const colorOptions = document.getElementById('recommendation-dialog-colors');
    const colorOption = document.getElementById('recommendation-dialog-color-option');
    const selectedColorLabel = document.getElementById('recommendation-dialog-selected-color');
    const image = document.getElementById('recommendation-dialog-image');

    dialog.dataset.productId = product.id;
    dialog.dataset.selectedSize = String(sizes[0]);
    title.textContent = product.name;
    price.textContent = `$${(Number(product.price) || 0).toFixed(0)}`;
    setRecommendationDialogStatus('');
    sizeOptions.replaceChildren();

    sizes.forEach((size, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'recommendation-size-option';
        button.textContent = String(size).toUpperCase();
        button.setAttribute('aria-pressed', String(index === 0));
        button.addEventListener('click', () => {
            dialog.dataset.selectedSize = String(size);
            sizeOptions.querySelectorAll('.recommendation-size-option').forEach((option) => {
                option.setAttribute('aria-pressed', String(option === button));
            });
            setRecommendationDialogStatus('');
        });
        sizeOptions.appendChild(button);
    });

    const colorways = Array.isArray(product.colorways) ? product.colorways : [];
    colorOptions.replaceChildren();
    colorOption.hidden = colorways.length === 0;

    if (colorways.length > 0) {
        const requestedIndex = Number.isInteger(Number(product.selectedColor)) ? Number(product.selectedColor) : 0;
        const selectedIndex = requestedIndex >= 0 && requestedIndex < colorways.length ? requestedIndex : 0;
        const startingColor = colorways[selectedIndex] || colorways[0];
        delete dialog.dataset.selectedColor;

        const updateSelectedColor = (colorway, selectedButton) => {
            dialog.dataset.selectedColor = colorway.name || 'default';
            selectedColorLabel.textContent = colorway.name || 'Default';
            image.src = colorway.images?.[0] || product.images?.[0] || 'images/favicon-diamond.svg';
            image.alt = `${product.name} in ${colorway.name || 'default'}`;
            colorOptions.querySelectorAll('.recommendation-color-option').forEach((option) => {
                option.setAttribute('aria-pressed', String(option === selectedButton));
            });
            setRecommendationDialogStatus('');
        };

        colorways.forEach((colorway, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'recommendation-color-option';
            button.setAttribute('aria-label', `Select ${colorway.name || 'default'} color`);
            button.setAttribute('title', colorway.name || 'Default');
            button.setAttribute('aria-pressed', String(colorway === startingColor));
            button.style.setProperty('--recommendation-swatch', /^#[\da-f]{3,8}$/i.test(colorway.hex || '') ? colorway.hex : '#b9b5ae');
            button.addEventListener('click', () => updateSelectedColor(colorway, button));
            colorOptions.appendChild(button);
            if (index === selectedIndex) updateSelectedColor(colorway, button);
        });

        if (!dialog.dataset.selectedColor) updateSelectedColor(startingColor, colorOptions.firstElementChild);
    } else {
        dialog.dataset.selectedColor = 'default';
        selectedColorLabel.textContent = '';
        image.src = product.images?.[0] || 'images/favicon-diamond.svg';
        image.alt = product.name;
    }

    initializeRecommendationDialog();
    if (!dialog.open) dialog.showModal();
    updateCheckoutTermsState();
}

function getRecommendationDialogSelection() {
    const dialog = document.getElementById('recommendation-dialog');
    const product = getProductById(dialog?.dataset.productId);
    if (!dialog || !product) return null;

    return {
        product,
        size: dialog.dataset.selectedSize || '',
        color: dialog.dataset.selectedColor || 'default'
    };
}

function addRecommendationToCart() {
    const selection = getRecommendationDialogSelection();
    if (!selection || !selection.size) {
        setRecommendationDialogStatus('Choose an available size to continue.');
        return;
    }

    const { product, size, color } = selection;
    const cart = getCart();
    const existing = cart.find((item) => normalizeCartValue(item.productId) === normalizeCartValue(product.id)
        && normalizeCartValue(item.size) === normalizeCartValue(size)
        && normalizeCartColor(item.color) === normalizeCartColor(color)
        && !item.sampleKey);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            size,
            color,
            price: Number(product.price) || 0,
            quantity: 1,
            image: getColorwayImage(product, color) || product.images?.[0] || ''
        });
    }

    saveCart(cart);
    document.getElementById('recommendation-dialog')?.close();
    renderCart();
    showCartStatusMessage(`${product.name} added to your bag.`, 'success');
}

async function expressCheckoutRecommendedProduct(productId, size, color, button) {
    if (!hasAcceptedCheckoutTerms()) {
        setRecommendationDialogStatus('Accept the Terms & Conditions in your bag before checkout.', 'warning');
        return;
    }

    const product = getProductById(productId);
    if (!product || product.soldOut) {
        setRecommendationDialogStatus('This recommendation is currently unavailable.');
        return;
    }

    const sizes = getAvailableRecommendationSizes(product);
    const selectedSize = sizes.find((availableSize) => normalizeCartValue(availableSize) === normalizeCartValue(size));
    if (!selectedSize) {
        setRecommendationDialogStatus('Choose an available size to continue.');
        return;
    }

    const colorways = Array.isArray(product.colorways) ? product.colorways : [];
    const selectedColor = colorways.find((colorway) => normalizeCartColor(colorway.name) === normalizeCartColor(color))?.name
        || colorways[0]?.name
        || 'default';

    if (button?.disabled) return;
    if (button) {
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
    }

    const cartStatus = document.getElementById('cart-status');
    if (cartStatus) {
        cartStatus.textContent = '';
        cartStatus.style.display = 'none';
    }

    try {
        await directCheckoutProduct({
            productId: product.id,
            name: product.name,
            color: selectedColor,
            size: selectedSize
        });
        if (cartStatus?.textContent.trim()) {
            setRecommendationDialogStatus(cartStatus.textContent.trim());
        }
    } catch (error) {
        setRecommendationDialogStatus(error.message || 'Checkout failed. Please try again.');
    } finally {
        if (button?.isConnected) {
            button.disabled = false;
            button.removeAttribute('aria-busy');
        }
    }
}

function renderFrequentlyBought() {
    const container = document.getElementById('frequently-bought-list');
    if (!container) return;

    initializeRecommendationDialog();

    const recommended = getRecommendedProducts();

    if (!recommended.length) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = recommended.map((product) => {
        const image = product.images?.[0]
            || product.colorways?.[0]?.images?.[0]
            || 'images/favicon-diamond.svg';
        const price = Number(product.price) || 0;

        return `
            <article class="frequently-bought-item">
                <a class="frequently-bought-product" href="product.html?id=${encodeURIComponent(product.id)}">
                    <div class="frequently-bought-media">
                        <img src="${image}" alt="${product.name}" />
                    </div>
                    <div class="frequently-bought-copy">
                        <span class="frequently-bought-name">${product.name}</span>
                        <strong>$${price.toFixed(0)}</strong>
                    </div>
                </a>
                <button class="frequently-bought-express" type="button" data-product-id="${encodeURIComponent(product.id)}" aria-label="Choose options for ${product.name}" title="Choose options"><span aria-hidden="true">+</span></button>
            </article>
        `;
    }).join('');

    container.querySelectorAll('.frequently-bought-express').forEach((button) => {
        button.addEventListener('click', () => {
            openRecommendationDialog(decodeURIComponent(button.dataset.productId || ''));
        });
    });
}

function initializeRecommendationDialog() {
    const dialog = document.getElementById('recommendation-dialog');
    if (!dialog || dialog.dataset.initialized === 'true') return;

    dialog.dataset.initialized = 'true';
    document.getElementById('recommendation-dialog-close')?.addEventListener('click', () => dialog.close());
    document.getElementById('recommendation-dialog-add')?.addEventListener('click', addRecommendationToCart);
    document.getElementById('recommendation-dialog-checkout')?.addEventListener('click', (event) => {
        const selection = getRecommendationDialogSelection();
        if (!selection) {
            setRecommendationDialogStatus('This recommendation is currently unavailable.');
            return;
        }
        expressCheckoutRecommendedProduct(selection.product.id, selection.size, selection.color, event.currentTarget);
    });
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    updateCheckoutTermsState();
}

function renderCart() {
    initializeCheckoutTermsAcceptance();
    document.querySelectorAll('.sale-note, .cart-item-price-old, .cart-summary-sale-old, [class*="sale-price-old"], [class*="sale-price-current"].sale-price-current').forEach((element) => element.remove());

    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    if (!cartItemsContainer || !cartTotalElement) return;

    const cart = getCart();
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <p class="cart-empty-label">0 items</p>
                <p class="cart-empty-text">Your bag is empty.</p>
                <a href="index.html" class="cart-empty-link">Continue shopping</a>
            </div>
        `;
        cartTotalElement.textContent = '$0';
        if (cartSubtotalElement) cartSubtotalElement.textContent = '$0';
        updateCartSectionLabel(0);
        updateCartCount();
        renderFrequentlyBought();
        return;
    }

    updateCartSectionLabel(cart.length);

    let total = 0;
    cartItemsContainer.innerHTML = '';

    cart.forEach((item, index) => {
        const product = getProductById(item.productId);
        const colorLabel = formatCartColorLabel(item.color || product?.colorways?.[0]?.name || 'Default');
        const sizeLabel = String(item.size || '').toUpperCase() || 'ONE SIZE';
        const imageSrc = getColorwayImage(product, item.color)
            || item.image
            || product?.images?.[0]
            || 'images/favicon-diamond.svg';

        const unitPrice = Number(item.price) || Number(product?.price) || 0;
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const lineTotal = unitPrice * quantity;
        total += lineTotal;

        const row = document.createElement('article');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="cart-item-row">
                <div class="cart-item-media">
                    <img src="${imageSrc}" alt="${item.name}" />
                </div>
                <div class="cart-item-copy">
                    <h3>${item.name}</h3>
                    <p class="cart-meta-value">${colorLabel} / ${sizeLabel}${item.sampleKey ? ' · Sample Sale' : ''}</p>
                    <p class="cart-item-price">
                        <span class="cart-item-price-row">
                            <span class="cart-item-price-current">$${lineTotal.toFixed(0)}</span>
                        </span>
                    </p>
                    <div class="cart-item-footer">
                        <div class="qty-picker" aria-label="Quantity selector">
                            <button type="button" class="qty-btn" onclick="updateCartItemQuantity(${index}, -1)" aria-label="Decrease quantity">−</button>
                            <span class="qty-value">${quantity}</span>
                            <button type="button" class="qty-btn" onclick="updateCartItemQuantity(${index}, 1)" aria-label="Increase quantity" ${item.sampleKey ? 'disabled' : ''}>+</button>
                        </div>
                        <button type="button" class="remove-btn" onclick="removeCartItem(${index})">Remove</button>
                    </div>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    if (cartSubtotalElement) {
        cartSubtotalElement.textContent = `$${total.toFixed(0)}`;
    }

    cartTotalElement.textContent = `$${total.toFixed(0)}`;
    updateCartCount();
    renderFrequentlyBought();

    const saleTextPattern = /use code\s+blkfdy|black friday|25% off/i;
    document.querySelectorAll('body *').forEach((element) => {
        if (element.children.length === 0 && saleTextPattern.test(element.textContent || '')) element.remove();
    });
}

async function createStripeCheckoutSession(payload) {
    try {
        const isLocalCheckout = ['localhost', '127.0.0.1'].includes(window.location.hostname);
        const localCheckoutEndpoint = 'http://localhost:4242/.netlify/functions/create-checkout-session';
        const remoteCheckoutEndpoint = 'https://safire1.netlify.app/.netlify/functions/create-checkout-session';
        const candidateEndpoints = isLocalCheckout
            ? [localCheckoutEndpoint, remoteCheckoutEndpoint]
            : [remoteCheckoutEndpoint];

        let lastError = null;

        for (const checkoutEndpoint of candidateEndpoints) {
            try {
                const response = await fetch(checkoutEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const rawResponseText = await response.text();
                const contentType = response.headers.get('content-type') || '';
                let data;
                try {
                    data = JSON.parse(rawResponseText);
                } catch (_parseError) {
                    throw new Error(`Checkout backend returned non-JSON response. Status: ${response.status}. Content-Type: ${contentType || 'unknown'}. Body preview: ${String(rawResponseText).slice(0, 200)}`);
                }

                if (!response.ok || (!data.url && !data.sessionId)) {
                    throw new Error(data.error || 'Failed to create checkout session.');
                }

                const requestedItems = Array.isArray(payload.items) ? payload.items : [payload];
                if (requestedItems.some((item) => item.sampleKey) && data.samplePricingVersion !== 3) {
                    throw new Error('Sample sale checkout is temporarily unavailable. Please try again later.');
                }

                if (data.url) {
                    window.location = data.url;
                    return;
                }

                if (data.sessionId) {
                    throw new Error('Checkout session created but redirect URL was missing.');
                }
            } catch (error) {
                lastError = error;
                console.warn(`Checkout fetch failed for ${checkoutEndpoint}:`, error.message || error);
                continue;
            }
        }

        throw lastError || new Error('Checkout failed. Please try again.');
    } catch (error) {
        showCartStatusMessage(error.message || 'Checkout failed. Please try again.', 'error');
    }
}

async function checkout() {
    if (!hasAcceptedCheckoutTerms()) {
        showCartStatusMessage('Please accept the Terms & Conditions before checkout.', 'warning');
        document.getElementById('accept-terms')?.focus();
        return;
    }

    const cart = getCart();
    if (cart.length === 0) {
        showCartStatusMessage('Your cart is empty.', 'warning');
        return;
    }

    if (cart.some((item) => item.sampleKey && !getMatchingSampleSaleItem(item.sampleKey, item.productId, item.color, item.size))) {
        showCartStatusMessage('A sample sale selection is invalid. Please remove it and select it again.', 'error');
        return;
    }

    if (cart.some((item) => item.sampleKey && getMatchingSampleSaleItem(item.sampleKey, item.productId, item.color, item.size)?.soldOut)) {
        showCartStatusMessage('A sample in your bag is sold out. Please remove it to continue.', 'error');
        return;
    }

    const checkoutItems = cart.map((item) => {
        const productId = normalizeCartValue(item.productId);
        const matchedProduct = getProductById(productId);
        const selectedName = sanitizeCheckoutString(item.name || matchedProduct?.name || productId, 120);
        const selectedSize = normalizeCartValue(item.size || 'default');
        const selectedColor = normalizeCartColor(item.color || 'default');
        const selectedSizeLabel = sanitizeCheckoutString(selectedSize.toUpperCase(), 40);
        const selectedColorLabel = sanitizeCheckoutString(formatCartColorLabel(selectedColor), 80);
        const sample = item.sampleKey ? getMatchingSampleSaleItem(item.sampleKey, productId, selectedColor, selectedSize) : null;
        const selectedPriceId = sample ? getSampleSaleStripePriceId(sample, stripePrices) : getStripePriceId(productId);

        return {
            productId,
            name: selectedName,
            priceId: selectedPriceId,
            quantity: Math.max(1, Number(item.quantity) || 1),
            size: selectedSize,
            color: selectedColor,
            sampleKey: item.sampleKey || '',
            sizeLabel: selectedSizeLabel,
            colorLabel: selectedColorLabel
        };
    });

    const missingPriceIds = checkoutItems.filter((item) => !item.priceId || item.priceId === 'price_xxxxx');
    if (missingPriceIds.length > 0) {
        const missingNames = missingPriceIds.map((item) => item.productId).join(', ');
        showCartStatusMessage(`Missing Stripe price ID for: ${missingNames}`, 'error');
        return;
    }

    const invalidPriceIds = checkoutItems.filter((item) => !isValidStripePriceId(item.priceId));
    if (invalidPriceIds.length > 0) {
        const invalidNames = invalidPriceIds.map((item) => `${item.productId} (${item.priceId})`).join(', ');
        showCartStatusMessage(`Invalid Stripe price ID format for: ${invalidNames}`, 'error');
        return;
    }

    const payload = checkoutItems.length === 1
        ? {
            productId: checkoutItems[0].productId,
            name: checkoutItems[0].name,
            priceId: checkoutItems[0].priceId,
            quantity: checkoutItems[0].quantity,
            size: checkoutItems[0].size,
            color: checkoutItems[0].color,
            sampleKey: checkoutItems[0].sampleKey,
            sizeLabel: checkoutItems[0].sizeLabel,
            colorLabel: checkoutItems[0].colorLabel
        }
        : { items: checkoutItems };

    await createStripeCheckoutSession(payload);
}

async function directCheckoutProduct(item) {
    const productId = normalizeCartValue(item.productId || item.id);
    const product = getProductById(productId);
    const selectedSize = normalizeCartValue(item.size || 'default');
    const selectedColor = normalizeCartColor(item.color || 'default');
    const sample = item.sampleKey ? getMatchingSampleSaleItem(item.sampleKey, productId, selectedColor, selectedSize) : null;
    const selectedPriceId = sample ? getSampleSaleStripePriceId(sample, stripePrices) : getStripePriceId(productId);

    if (item.sampleKey && !sample) {
        showCartStatusMessage('This sample sale selection is invalid. Please select it again.', 'error');
        return;
    }

    if (sample?.soldOut) {
        showCartStatusMessage('This sample is sold out.', 'error');
        return;
    }

    if (!productId) {
        showCartStatusMessage('Product not found.', 'error');
        return;
    }

    if (!selectedPriceId || selectedPriceId === 'price_xxxxx') {
        showCartStatusMessage(`Missing Stripe price ID for: ${productId}`, 'error');
        return;
    }

    if (!isValidStripePriceId(selectedPriceId)) {
        showCartStatusMessage(`Invalid Stripe price ID format for: ${productId} (${selectedPriceId})`, 'error');
        return;
    }

    const payload = {
        productId,
        name: sanitizeCheckoutString(item.name || product?.name || productId, 120),
        priceId: selectedPriceId,
        quantity: Math.max(1, Number(item.quantity) || 1),
        size: selectedSize,
        color: selectedColor,
        sampleKey: item.sampleKey || '',
        sizeLabel: sanitizeCheckoutString(selectedSize.toUpperCase(), 40),
        colorLabel: sanitizeCheckoutString(formatCartColorLabel(selectedColor), 80)
    };

    await createStripeCheckoutSession(payload);
}

function handleCheckoutStatus() {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('checkout');
    const statusElement = document.getElementById('cart-status');

    if (!statusElement) return;

    statusElement.style.display = 'none';
    statusElement.textContent = '';

    if (status === 'success') {
        saveCart([]);
        renderCart();
        statusElement.style.display = 'block';
        statusElement.style.background = '#eaf7ef';
        statusElement.style.color = '#1e6b3a';
        statusElement.style.border = '1px solid #b7e4c7';
        statusElement.textContent = 'Payment successful. Thank you for your order!';
    }

    if (status === 'cancel') {
        statusElement.style.display = 'block';
        statusElement.style.background = '#fff6e5';
        statusElement.style.color = '#8a5a00';
        statusElement.style.border = '1px solid #ffe0a3';
        statusElement.textContent = 'Checkout was canceled. Your cart is still saved.';
    }
}
