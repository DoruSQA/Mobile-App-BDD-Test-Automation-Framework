const { When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');

const inventoryScreen = require('../../screens/Inventory.screen');
const cartScreen = require('../../screens/Cart.screen');
const checkoutInformationScreen = require('../../screens/Checkout-Information.screen');

// Cart Page
Then('the cart page heading should be displayed', async () => {
    const isLoaded = await cartScreen.isCartPageLoaded();

    assert.equal(isLoaded, true);
});

// Proceed to Checkout
When('the user proceeds to checkout', async () => {
    await cartScreen.clickCheckoutButton();
});

// Checkout Information Page
Then('the checkout information page should be displayed', async () => {
    const isLoaded = await checkoutInformationScreen.isCheckoutInformationPageLoaded();

    assert.equal(isLoaded, true);
});

// Add Multiple Products
When('the user adds the following products to the cart:', async (dataTable) => {
    const products = dataTable.hashes().map(row => row.product);

    await inventoryScreen.addMultipleProductsToCart(products);
});

// Shopping Cart Badge
Then('the cart badge should display {string}', async (expectedCount) => {
    const actualCount = await cartScreen.getShoppingCartBadgeCount();

    assert.equal(actualCount, expectedCount);
});

// Open Shopping Cart
When('the user opens the shopping cart', async () => {
    await inventoryScreen.clickShoppingCartButton();
});

// Shopping Cart Page
Then('the shopping cart screen should be displayed', async () => {
    const isLoaded = await cartScreen.isCartPageLoaded();

    assert.equal(isLoaded, true);
});

// Single Product Validation
Then('the shopping cart should contain the {string}', async (productName) => {
    const isPresent = await cartScreen.containsProduct(productName);

    assert.equal(isPresent, true);
});

Then('the product price should be {string}', async (expectedPrice) => {
    const productNames = await cartScreen.getAllCartProductNames();

    assert.equal(productNames.length, 1);

    const actualPrice = await cartScreen.getCartProductPrice(productNames[0]);

    assert.equal(actualPrice, expectedPrice);
});

// Multiple Products Validation
Then('the shopping cart should contain the following products:', async (dataTable) => {
    const expectedProducts = dataTable.hashes().map(row => row.product);
    const actualProducts = await cartScreen.getAllCartProductNames();

    assert.deepEqual(actualProducts, expectedProducts);
});

Then('the shopping cart should display the following product prices:', async (dataTable) => {
    const expectedProducts = dataTable.hashes();

    for (const product of expectedProducts) {
        const actualPrice = await cartScreen.getCartProductPrice(product.product);

        assert.equal(
            actualPrice,
            product.price,
            `Incorrect price for ${product.product}`
        );
    }
});

// Remove Product
When('the user removes the {string} from the cart', async (productName) => {
    await cartScreen.removeProductFromCart(productName);
});

Then('the shopping cart should not contain the {string}', async (productName) => {
    const isRemoved = await cartScreen.isProductRemoved(productName);

    assert.equal(isRemoved, true);
});
