
class MobileGestures {

    // Swipe down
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

    // Swipe up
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
}

module.exports = MobileGestures;
