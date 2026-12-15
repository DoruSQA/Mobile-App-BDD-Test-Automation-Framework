const MobileGesture = require('./mobile-gestures');

class Utils {

    // Sort Map by product name (key)
    static sortMapByKey(map, order = 'asc') {
        const sortedEntries = [...map.entries()].sort(([keyA], [keyB]) => {
            const comparison = keyA.localeCompare(keyB);

            return order === 'desc' ? -comparison : comparison;
        });

        return new Map(sortedEntries);
    }

    static async swipeDown() {
        MobileGesture.swipeDown();
    }

    static async swipeUp() {
        MobileGesture.swipeUp();
    }

    // Sort map by price (value)
    static sortMapByValue(map, order = 'asc') {
        const sortedEntries = [...map.entries()].sort(([, valueA], [, valueB]) => {
            const priceA = Number(valueA.replace(/[^0-9.]/g, ''));
            const priceB = Number(valueB.replace(/[^0-9.]/g, ''));

            return order === 'desc' ? priceB - priceA : priceA - priceB;
        });

        return new Map(sortedEntries);
    }

    // Scroll to the top of the screen
    static async scrollToTop(percent = 0.9) {
        const productList = await $(`~test-PRODUCTS`);
        const elementId = await productList.elementId;

        let canScrollMore = true;

        while (canScrollMore) {
            canScrollMore = await driver.execute('mobile: scrollGesture', {
                elementId,
                direction: 'up',
                percent
            });
        } 
    }
}

module.exports = Utils;