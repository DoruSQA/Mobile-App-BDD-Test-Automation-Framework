const { When, Then } = require('@cucumber/cucumber');
const Utils = require('../../utils/utils');
const inventoryScreen = require('../../screens/Inventory.screen');

// Actions
When('the user adds the {string} to the cart', async (productName) => {
    await inventoryScreen.addProductToCart(productName);
});

// Product Listing
Then('the product catalog should contain at least one product', async function () {
    this.productsMap = await inventoryScreen.collectAllProducts();

    // Verify that the product catalog is not empty
    expect(this.productsMap.size).toBeGreaterThan(0);

    // Store the total number of products
    this.productCount = this.productsMap.size;
});

Then('each product should have a visible name', async function () {
    // Extract product names from the Map
    const productTitles = [...this.productsMap.keys()];

    // Verify that all products have a visible name
    expect(productTitles.length).toEqual(this.productCount);
    expect(productTitles.every(title => title.trim().length > 0)).toBe(true);
});

Then('each product should have a valid price', async function () {
    // Extract product prices and remove currency symbols
    const productPrices = [...this.productsMap.values()]
        .map(price => price === null ? null : Number(price.replace(/[^0-9.]/g, '')));

    // Verify that every product has a valid price
    expect(productPrices.length).toEqual(this.productCount);
    expect(productPrices.every(price => price !== null && price > 0)).toBe(true);
});

// Product Sorting
When('the user sorts products {string} by name {string}', async function (type, sortingCriteria) {

    // Initial values
    const productsBeforeSorting = await inventoryScreen.collectAllProducts();

    // Sorted asc/desc by name
    this.productsSortedByName = Utils.sortMapByKey(productsBeforeSorting, type);

    // Scroll up to initial position
    await Utils.scrollToTop();

    //selectare sortare
    await inventoryScreen.clickSortingBtn();
    await inventoryScreen.selectSortingOption(sortingCriteria);

});

Then('the products should be sorted by name in specified order', async function () {

    const productsFromInventory = await inventoryScreen.collectAllProducts();

    // Compare expected and actual product order
    expect([...productsFromInventory.keys()]).toEqual([...this.productsSortedByName.keys()]);
});


When('the user sorts products {string} by price {string}', async function (type, sortingCriteria) {

    // Initial values
    const productsBeforeSorting = await inventoryScreen.collectAllProducts();

    // Sorted asc/desc by price
    this.productsSortedByPrice = Utils.sortMapByValue(productsBeforeSorting, type);

    // Scroll up to initial position
    await inventoryScreen.swipeUpBack(3);

    // Select sorting option
    await inventoryScreen.clickSortingBtn();
    await inventoryScreen.selectSortingOption(sortingCriteria);

});


Then('the products should be sorted by price in specified order', async function () {

    const productsFromInventory = await inventoryScreen.collectAllProducts();

    // Compare expected and actual product order
    expect([...productsFromInventory.values()]).toEqual([...this.productsSortedByPrice.values()]);
});

