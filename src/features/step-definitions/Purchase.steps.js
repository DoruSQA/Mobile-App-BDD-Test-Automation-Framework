
const { When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');

const cartScreen = require('../../screens/Cart.screen');
const checkoutOverviewScreen = require('../../screens/Checkout-Overview.screen');
const checkoutCompleteScreen = require('../../screens/Checkout-Complete.screen');

// Record Cart Product Details
When('the user records the cart product details', async function () {
    const productNames = await cartScreen.getAllCartProductNames();

    assert.ok(
        productNames.length > 0,
        'The shopping cart should contain at least one product'
    );

    this.expectedProducts = [];

    for (const productName of productNames) {
        const price = await cartScreen.getCartProductPrice(productName);

        this.expectedProducts.push({
            name: productName,
            price
        });
    }
});

// Checkout Overview - Product Details
Then('the checkout overview should contain the expected product details', async function () {
    assert.ok(
        this.expectedProducts?.length > 0,
        'Expected cart product details were not recorded'
    );

    const isLoaded = await checkoutOverviewScreen.isCheckoutOverviewPageLoaded();

    assert.equal(isLoaded, true);

    const actualItemsCount = await checkoutOverviewScreen.getCheckoutItemsCount();

    assert.equal(
        actualItemsCount,
        this.expectedProducts.length,
        'Incorrect number of products displayed in checkout overview'
    );

    for (const expectedProduct of this.expectedProducts) {
        const actualName = await checkoutOverviewScreen.getCheckoutProductName(
            expectedProduct.name
        );

        const actualPrice = await checkoutOverviewScreen.getCheckoutProductPrice(
            expectedProduct.name
        );

        const actualQuantity = await checkoutOverviewScreen.getCheckoutProductQuantity(
            expectedProduct.name
        );

        assert.equal(
            actualName,
            expectedProduct.name,
            `Incorrect product name: ${expectedProduct.name}`
        );

        assert.equal(
            actualPrice,
            expectedProduct.price,
            `Incorrect price for ${expectedProduct.name}`
        );

        assert.equal(
            actualQuantity,
            '1',
            `Incorrect quantity for ${expectedProduct.name}`
        );
    }
});

// Checkout Overview - Total Price
Then('the checkout overview should display the correct total price', async function () {
    assert.ok(
        this.expectedProducts?.length > 0,
        'Expected cart product details were not recorded'
    );

    const subtotal = this.expectedProducts.reduce((total, product) => {
        return total + Number(product.price.replace('$', ''));
    }, 0);

    const expectedTax = Math.round(subtotal * 0.08 * 100) / 100;
    const expectedTotal = (subtotal + expectedTax).toFixed(2);

    const actualTotal = await checkoutOverviewScreen.getCheckoutTotal();

    assert.equal(
        actualTotal,
        `$${expectedTotal}`,
        'Incorrect checkout total price'
    );
});

// Complete Purchase
When('the user completes the purchase', async () => {
    await checkoutOverviewScreen.clickFinishButton();
});

// Purchase Confirmation
Then('the purchase confirmation icon should be visible', async () => {
    const isDisplayed = await checkoutCompleteScreen.isConfirmationIconDisplayed();

    assert.equal(isDisplayed, true);
});

Then('the purchase confirmation title should be displayed', async () => {
    const isDisplayed = await checkoutCompleteScreen.isConfirmationTitleDisplayed();

    assert.equal(isDisplayed, true);

    const actualTitle = await checkoutCompleteScreen.getConfirmationTitle();

    assert.equal(actualTitle, 'THANK YOU FOR YOU ORDER');
});

Then('the following purchase confirmation message should be displayed {string}', async (expectedMsg) => {
    const isDisplayed = await checkoutCompleteScreen.isConfirmationMessageDisplayed();

    assert.equal(isDisplayed, true);

    const actualMessage = await checkoutCompleteScreen.getConfirmationMessage();

    assert.equal(actualMessage,expectedMsg);
});
