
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
            parameters: { pointerType: 'touch' },
            actions: [
                {
                    type: 'pointerMove',
                    duration: 0,
                    x: Math.round(width * 0.5),
                    y: Math.round(height * 0.25)
                },
                {
                    type: 'pause',
                    duration: 300
                },
                {
                    type: 'pointerDown',
                    button: 0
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

    // Swipe left 
    static async swipeLeft() {
        const { width, height } = await browser.getWindowSize();

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: width * 0.8, y: height / 2 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerMove', duration: 500, x: width * 0.2, y: height / 2 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Swipe right
    static async swipeRight() {
        const { width, height } = await browser.getWindowSize();

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: width * 0.2, y: height / 2 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerMove', duration: 500, x: width * 0.8, y: height / 2 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Tap
    static async tap(x, y) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Double tap
    static async doubleTap(x, y) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pointerUp', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Long press
    static async longPress(x, y, duration = 1000) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Drag and drop
    static async dragAndDrop(startX, startY, endX, endY, duration = 800) {
        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: startX, y: startY },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerMove', duration, x: endX, y: endY },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Pinch (zoom out)
    static async pinch(x, y, distance = 100) {
        const offset = distance / 2;

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: x - offset, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 200 },
                    { type: 'pointerMove', duration: 500, x, y },
                    { type: 'pointerUp', button: 0 }
                ]
            },
            {
                type: 'pointer',
                id: 'finger2',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: x + offset, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 200 },
                    { type: 'pointerMove', duration: 500, x, y },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Zoom in
    static async zoomIn(x, y, distance = 100) {
        const offset = 20;

        await browser.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: x - offset, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 200 },
                    { type: 'pointerMove', duration: 500, x: x - distance, y },
                    { type: 'pointerUp', button: 0 }
                ]
            },
            {
                type: 'pointer',
                id: 'finger2',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: x + offset, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 200 },
                    { type: 'pointerMove', duration: 500, x: x + distance, y },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ]);
    }

    // Scroll to top
    static async scrollToTop() {
        await this.swipeDown();
    }

    // Scroll to bottom
    static async scrollToBottom() {
        await this.swipeUp();
    }

    // Rotate device
    static async rotate(orientation = 'LANDSCAPE') {
        await browser.setOrientation(orientation);
    }
}

module.exports = MobileGestures;
