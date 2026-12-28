// Each entry is one distinct sample-sale color and size, in display order.
// To mark a sample sold out manually, add soldOut: true to its entry and deploy the site and checkout function.
const sampleSaleItems = [
    { key: 'script-sweats-grey', productId: 'safire-sweatpants', color: 'Light Grey', size: 'S', price: 30 },
    { key: 'script-zip-grey', productId: 'script-zip-hoodie', color: 'Light Grey', size: 'M', price: 36, soldOut: true },
    { key: 'script-zip-black', productId: 'script-zip-hoodie', color: 'Black', size: 'L', price: 36, soldOut: true },
    { key: 'script-sweats-black', productId: 'safire-sweatpants', color: 'Black', size: 'M', price: 30 },
    { key: 'script-sweats-blue', productId: 'safire-sweatpants', color: 'Haze Blue', size: 'S', price: 30 },
    { key: 'waffle-hoodie-black', productId: 'waffle-hoodie', color: 'Black', size: 'L', price: 36, soldOut: true },
    { key: 'wavy-grid-black', productId: 'oversized-wavy-grid-tshirt', color: 'Black', size: 'XL', price: 24 },
    { key: 'vintage-grey', productId: 'vintage-crewneck', color: 'Dark Grey', size: 'S', price: 36 },
    { key: 'signature-stitch-grey', productId: 'signature-stitch-hoodie', color: 'Light Gray', size: 'S', price: 36 },
    { key: 'mesh-black', productId: 'mesh-drawstring-shorts', color: 'Black', size: 'M', price: 24 },
    { key: 'not-for-everyone-grey', productId: 'not-for-everyone-hoodie', color: 'Grey', size: 'S', price: 36, referencePhoto: true },
    { key: 'varsity-green', productId: 'varsity-jacket', color: 'Green / Cream', size: 'S', price: 36 }
];

const sampleSalePriceIds = {
    24: 'price_1UrOi69S93tBM5OXuORWD3mn',
    30: 'price_1UrMKC9S93tBM5OX7VFPMBwD',
    36: 'price_1UrML99S93tBM5OXp224FITQ'
};

function getSampleSaleStripePriceId(sample, regularPriceIds) {
    if (!sample) return null;
    return sampleSalePriceIds[sample.price] || regularPriceIds[sample.productId] || null;
}

function normalizeSampleColor(value) {
    return String(value || '').trim().toLowerCase().split('/')[0].trim().replace(/\s+/g, '-');
}

function getMatchingSampleSaleItem(key, productId, color, size) {
    return sampleSaleItems.find((item) => item.key === key
        && item.productId === String(productId || '').trim().toLowerCase()
        && normalizeSampleColor(item.color) === normalizeSampleColor(color)
        && item.size.toLowerCase() === String(size || '').trim().toLowerCase()) || null;
}

function getSampleSaleProduct(key, catalog) {
    const sample = sampleSaleItems.find((item) => item.key === key);
    if (!sample) return null;
    const source = catalog.find((item) => item.id === sample.productId);
    if (!source || !source.sizes.includes(sample.size)) return null;
    let colorway = (source.colorways || []).find((color) => color.name === sample.color);
    if (!colorway && sample.referencePhoto && source.colorways?.[0]) {
        colorway = { ...source.colorways[0], name: sample.color, hex: '#888888' };
    }
    if (!colorway) return null;
    return {
        ...source,
        price: sample.price,
        sampleKey: sample.key,
        sizes: [sample.size],
        // Sample availability is separate from the regular product's stock.
        stock: { [sample.size]: sample.soldOut ? 0 : 1 },
        soldOut: !!sample.soldOut,
        colorways: [colorway],
        images: [...colorway.images],
        sampleSale: true,
        samplePhotoMissing: !!sample.referencePhoto
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sampleSaleItems, getMatchingSampleSaleItem, getSampleSaleStripePriceId };
}