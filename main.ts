let dot: game.LedSprite = null
let player = game.createSprite(2, 4)
game.setScore(0)

input.onButtonPressed(Button.A, function () {
    player.change(LedSpriteProperty.X, -1)
})

input.onButtonPressed(Button.B, function () {
    player.change(LedSpriteProperty.X, 1)
})

basic.forever(function () {
    dot = game.createSprite(randint(0, 4), 0)
    for (let i = 0; i < 4; i++) {
        basic.pause(500)
        dot.change(LedSpriteProperty.Y, 1)
    }
    if (dot.isTouching(player)) {
        game.addScore(1)
    } else {
        game.gameOver()
    }
    dot.delete()
})
