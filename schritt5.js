let snakeX = 300;
let snakeY = 200;
let stepSize = 20;
let gameWidth = 600;
let gameHeight = 400;
let score = 0;
let snakeLength = 1;
let foodX = 0;
let foodY = 0;

let bodyX = [];
let bodyY = [];

createNewFood();

function moveSnake(event) {
    let key = event.key;

    if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
        event.preventDefault();
    }

    let snakeHead = document.getElementById('snakeHead');
    let warning = document.getElementById('warning');

    bodyX.unshift(snakeX);
    bodyY.unshift(snakeY);

    let newX = snakeX;
    let newY = snakeY;

    if (key === 'ArrowUp') {
        newY = snakeY - stepSize;
    } else if (key === 'ArrowDown') {
        newY = snakeY + stepSize;
    } else if (key === 'ArrowLeft') {
        newX = snakeX - stepSize;
    } else if (key === 'ArrowRight') {
        newX = snakeX + stepSize;
    }

    if (newX >= 0 && newX <= gameWidth - 20 && newY >= 0 && newY <= gameHeight - 20) {
        snakeX = newX;
        snakeY = newY;
        snakeHead.style.left = snakeX + 'px';
        snakeHead.style.top = snakeY + 'px';
        warning.style.display = 'none';

        updateSnakeBody();

        checkFoodCollision();
    } else {
        bodyX.shift();
        bodyY.shift();

        warning.style.display = 'block';
        setTimeout(function () {
            warning.style.display = 'none';
        }, 1000);
    }
}

function updateSnakeBody() {
    let oldBodyParts = document.querySelectorAll('.snake-body');
    for (let i = 0; i < oldBodyParts.length; i++) {
        oldBodyParts[i].parentNode.removeChild(oldBodyParts[i]);
    }

    bodyX = bodyX.slice(0, snakeLength - 1);
    bodyY = bodyY.slice(0, snakeLength - 1);

    for (let i = 0; i < bodyX.length; i++) {
        let x = bodyX[i];
        let y = bodyY[i];

        let bodyPart = document.createElement('div');
        bodyPart.className = 'snake-body';
        bodyPart.style.left = x + 'px';
        bodyPart.style.top = y + 'px';

        document.getElementById('gameArea').appendChild(bodyPart);
    }

    console.log("X-Positionen:", bodyX);
    console.log("Y-Positionen:", bodyY);
    console.log("Array Länge:", bodyX.length, "Schlangen-Länge:", snakeLength);
}

function checkFoodCollision() {
    if (snakeX === foodX && snakeY === foodY) {
        score = score + 1;
        snakeLength = snakeLength + 1;

        document.getElementById('score').textContent = score;
        document.getElementById('length').textContent = snakeLength;

        showEatEffect();
        createNewFood();
    }
}

function showEatEffect() {
    let effect = document.createElement('div');
    effect.className = 'eat-effect';
    effect.textContent = '+1';
    effect.style.left = snakeX + 'px';
    effect.style.top = snakeY + 'px';

    document.getElementById('gameArea').appendChild(effect);

    setTimeout(function () {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 1000);
}

function createNewFood() {
    let food = document.getElementById('food');

    let maxStepsX = Math.floor(gameWidth / 20) - 1;
    let maxStepsY = Math.floor(gameHeight / 20) - 1;

    let randomStepX = Math.floor(Math.random() * maxStepsX);
    let randomStepY = Math.floor(Math.random() * maxStepsY);

    foodX = randomStepX * 20;
    foodY = randomStepY * 20;

    food.style.left = foodX + 'px';
    food.style.top = foodY + 'px';
}
