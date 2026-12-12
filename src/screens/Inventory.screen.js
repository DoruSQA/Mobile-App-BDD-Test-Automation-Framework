
const BaseScreen = require('./Base.screen');
const Utils = require('../utils/utils');

class InventoryScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        INVENTORY_CONTAINER: '//android.widget.TextView[@text="PRODUCTS"]',
        PRODUCT_LIST: '~test-PRODUCTS',
        PRODUCT_NAME_LABELS: '//android.widget.TextView[@content-desc="test-Item title"]',
        PRODUCT_ITEMS: '~test-Item',
        SORTING_BTN: '//android.view.ViewGroup[@content-desc="test-Modal Selector Button"]',
        PRODUCT_TITLES: '~test-Item title',
        PRODUCT_PRICE_LABELS: '//android.widget.TextView[@content-desc="test-Price"]'
    };

    getProductContainer(productName) {
        return $(
            `//android.view.ViewGroup[@content-desc="test-Item"][.//android.widget.TextView[@text="${productName}"]]`
        );
    }

    getOptionElement(sortOption) {
        return $(`//android.widget.ScrollView[@content-desc="Selector container"]/descendant::android.widget.TextView[@text="${sortOption}"]`);
    }

    async collectVisibleProducts(productsMap) {
        const productNames = await $$(this.LOCATORS.PRODUCT_NAME_LABELS);

        for (const productNameElement of productNames) {
            const productName = (await productNameElement.getText()).trim();

            if (!productName) {
                continue;
            }

            const productContainer = await this.getProductContainer(productName);
            const priceElement = await productContainer.$('~test-Price');

            let productPrice = null;

            if (await priceElement.isDisplayed()) {
                productPrice = (await priceElement.getText()).trim();
            }

            // Preserve an already collected price
            if (!productsMap.has(productName) || productPrice !== null) {
                productsMap.set(productName, productPrice);
            }
        }
    }

    async collectAllProducts() {
        const productsMap = new Map();

        await this.collectVisibleProducts(productsMap);

        let scrollCount = 0;
        let previousProductCount = 0;

        while (scrollCount < 10) {
            previousProductCount = productsMap.size;
            scrollCount++;

            await Utils.swipeDown();

            await driver.pause(500);

            await this.collectVisibleProducts(productsMap);

            console.log(
                `[SCROLL ${scrollCount}] Products collected: ${productsMap.size}`
            );

            // Stop if no new products were collected
            if (productsMap.size === previousProductCount) {
                break;
            }
        }

        console.log('[COLLECTED PRODUCTS]', [...productsMap.entries()]);

        return productsMap;
    }

    async swipeUpBack(maxSwipe=5)
    {
        for(let i =0; i<maxSwipe; i++)
        {
            await Utils.swipeUp();
            await driver.pause(500);
        }
    }

    // async collectAllProducts2() {
    //     const productList = await $('~test-PRODUCTS');
    //     const elementId = await productList.elementId;

    //     const productsMap = new Map();

    //     await this.collectVisibleProducts(productsMap);

    //     let canScrollMore = true;

    //     while (canScrollMore) {
    //         canScrollMore = await driver.execute('mobile: scrollGesture', {
    //             elementId,
    //             direction: 'down',
    //             percent: 0.5
    //         });

    //         await this.collectVisibleProducts(productsMap);
    //     }

    //     return productsMap;
    // }

    // Screen Actions
    async getProductName(productName) {
        const product = await this.getProductContainer(productName);
        const productNameLabel = await product.$('~test-Item title');

        await productNameLabel.waitForDisplayed({ timeout: 10000 });

        return await productNameLabel.getText();
    }

    async selectSortingOption(sortingOption) {
        const sortOption = await this.getOptionElement(sortingOption);
        await sortOption.waitForDisplayed({ timeout: 10000 });
        sortOption.click();
        await driver.pause(1000);

    }

    async clickSortingBtn() {
        const sortingBtn = await $(this.LOCATORS.SORTING_BTN);

        await sortingBtn.waitForDisplayed();
        await sortingBtn.click();
    }

    async getProductCount() {
        const products = await $$(this.LOCATORS.PRODUCT_ITEMS);
        return products.length;
    }

    async getProductPrice(productName) {
        const product = await this.getProductContainer(productName);
        const productPriceLabel = await product.$('~test-Price');

        await productPriceLabel.waitForDisplayed({ timeout: 10000 });

        return await productPriceLabel.getText();
    }

    async getAddToCartButton(productName) {
        const product = await this.getProductContainer(productName);
        return await product.$('~test-ADD TO CART');
    }

    async addProductByName(productName) {
        const addButton = await this.getAddToCartButton(productName);

        await addButton.waitForDisplayed({ timeout: 10000 });
        await addButton.click();
    }

    async addMultipleProductsToCart(products) {
        for (const product of products) {
            await this.addProductByName(product);
        }
    }

    async getAllProductNames() {
        const productElements = await $$(this.LOCATORS.PRODUCT_NAME_LABELS);
        const productNames = [];

        for (const element of productElements) {
            productNames.push(await element.getText());
        }

        return productNames;
    }

    async getAllProductPrices() {
        const priceElements = await $$(this.LOCATORS.PRODUCT_PRICE_LABELS);
        const productPrices = [];

        for (const element of priceElements) {
            const price = await element.getText();

            productPrices.push(
                Number(price.replace(/[^0-9.]/g, ''))
            );
        }

        return productPrices;
    }

    async getProductTitles() {
        const titleElements = await $$(this.LOCATORS.PRODUCT_NAME_LABELS);
        const productTitles = [];

        for (const element of titleElements) {
            productTitles.push(await element.getText());
        }

        return productTitles;
    }

    async clickShoppingCartButton() {
        const shoppingCartButton = await $(this.BASE_LOCATORS.SHOPPING_CART_BUTTON);

        await shoppingCartButton.waitForDisplayed({ timeout: 10000 });
        await shoppingCartButton.click();
    }

    // Screen Behavior
    async isInventoryPageLoaded() {
        const inventoryContainer = await $(this.LOCATORS.INVENTORY_CONTAINER);

        await inventoryContainer.waitForDisplayed({
            timeout: 20000
        });

        return await inventoryContainer.isDisplayed();
    }

    async addProductToCartAndOpenIt(productName) {
        await this.addProductByName(productName);
        await this.clickShoppingCartButton();
    }

    async addProductToCart(productName) {
        await this.addProductByName(productName);
    }
}

module.exports = new InventoryScreen();
