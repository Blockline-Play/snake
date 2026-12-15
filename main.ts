basic.forever(function () {
	
})
let snake: number[][] = [[2, 2]]
let foodX = 4
let foodY = 4
let dx = 1
let dy = 0
let score = 0

input.onButtonPressed(Button.A, function () {
    if (dx == 0) {
        dx = -1
        dy = 0
    } else {
        dx = 0
        dy = -1
    }
})

input.onButtonPressed(Button.B, function () {
    if (dx == 0) {
        dx = 1
        dy = 0
    } else {
        dx = 0
        dy = 1
    }
})

function newFood() {
    foodX = randint(0, 4)
    foodY = randint(0, 4)

    while (snake.some(function (part) {
        return part[0] == foodX && part[1] == foodY
    })) {
        foodX = randint(0, 4)
        foodY = randint(0, 4)
    }
}

basic.forever(function () {
    let headX = (snake[0][0] + dx + 5) % 5
    let headY = (snake[0][1] + dy + 5) % 5

    for (let part of snake) {
        if (part[0] == headX && part[1] == headY) {
            basic.showString("GAME OVER")
            control.reset()
        }
    }

    snake.unshift([headX, headY])

    if (headX == foodX && headY == foodY) {
        score += 1
        newFood()
    } else {
        snake.pop()
    }

    basic.clearScreen()
    led.plot(foodX, foodY)

    for (let part of snake) {
        led.plot(part[0], part[1])
    }

    basic.pause(400)
})

