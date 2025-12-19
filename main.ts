controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    cy += -15
    scene.centerCameraAt(cx, cy)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    cx += -20
    scene.centerCameraAt(cx, cy)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    cy += 15
    scene.centerCameraAt(cx, cy)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    cx += 20
    scene.centerCameraAt(cx, cy)
})
function drawArc () {
    // draw a circle arc using random dots!
    for (let index = 0; index < 100000; index++) {
        x = randint(0, f)
        y = randint(0, f)
        // test if the point will draw the circle
        if (x * x + y * y >= (f - 1) ** 2 && x * x + y * y < (f + 1) ** 2) {
            if (rotate == 0) {
                x = f - x
                y = f - y
            } else if (rotate == 1) {
                x = f - x
            } else if (rotate == 3) {
                y = f - y
            }
            fibSquare.setPixel(x, y, 1)
        }
    }
}
let fibSprite: Sprite = null
let f0 = 0
let fibSquare: Image = null
let rotate = 0
let y = 0
let f = 0
let x = 0
let cy = 0
let cx = 0
let clr = 1
let repeat = 14
let f1 = 1
let fibSprite0 = sprites.create(img`
    . 
    `, 0)
cx = scene.screenWidth() / 2
cy = scene.screenHeight() / 2
fibSprite0.top += 20
game.onUpdateInterval(1000, function () {
    if (repeat > 0) {
        f0 = f1
        f1 = f
        f = f1 + f0
        info.setScore(f)
        repeat += -1
        fibSquare = image.create(f, f)
        fibSquare.fillRect(0, 0, f, f, clr)
        clr += 1
        fibSprite = sprites.create(fibSquare, 0)
        if (rotate == 0) {
            fibSprite.top = fibSprite0.bottom
            fibSprite.left = fibSprite0.left
            rotate += 1
        } else if (rotate == 1) {
            fibSprite.bottom = fibSprite0.bottom
            fibSprite.left = fibSprite0.right
            rotate += 1
        } else if (rotate == 2) {
            fibSprite.bottom = fibSprite0.top
            fibSprite.right = fibSprite0.right
            rotate += 1
        } else if (rotate == 3) {
            fibSprite.top = fibSprite0.top
            fibSprite.right = fibSprite0.left
            rotate = 0
        }
        drawArc()
        fibSprite0 = fibSprite
    }
})
