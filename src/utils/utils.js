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
        const { width, height } = await browser.getWindowSize();

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: {
                    pointerType: 'touch'
                },
                actions: [
                    {
                        type: 'pointerMove',
                        duration: 0,
                        x: Math.round(width * 0.5),
                        y: Math.round(height * 0.85)
                    },
                    {
                        type: 'pointerDown',
                        button: 0
                    },
                    {
                        type: 'pause',
                        duration: 300
                    },
                    {
                        type: 'pointerMove',
                        duration: 800,
                        x: Math.round(width * 0.5),
                        y: Math.round(height * 0.25)
                    },
                    {
                        type: 'pointerUp',
                        button: 0
                    }
                ]
            }
        ]);
    }

    static async swipeUp() {
        const { width, height } = await browser.getWindowSize();

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: {
                    pointerType: 'touch'
                },
                actions: [
                    {
                        type: 'pointerMove',
                        duration: 0,
                        x: Math.round(width * 0.5),
                        y: Math.round(height * 0.25)
                    },
                    {
                        type: 'pointerDown',
                        button: 0
                    },
                    {
                        type: 'pause',
                        duration: 300
                    },
                    {
                        type: 'pointerMove',
                        duration: 800,
                        x: Math.round(width * 0.5),
                        y: Math.round(height)
                    },
                    {
                        type: 'pointerUp',
                        button: 0
                    }
                ]
            }
        ]);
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