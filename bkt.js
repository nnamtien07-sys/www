
const cardIcons = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊'];
const gridCards = document.getElementById('grid-cards');
const scoreDisplay = document.getElementById('score');
const btnRestart = document.getElementById('btn-restart');
const winMessage = document.getElementById('win-message');

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 0;
let matchedPairs = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initGame() {
    cards = shuffle([...cardIcons, ...cardIcons]);

    score = 0;
    matchedPairs = 0;
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    scoreDisplay.innerText = score;
    winMessage.style.display = 'none';
    gridCards.innerHTML = '';

    cards.forEach((icon) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.icon = icon;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-back"></div>
                <div class="card-front">${icon}</div>
            </div>
        `;

        card.addEventListener('click', flipCard);
        gridCards.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');
    if (!firstCard) {
        firstCard = this;
        return;
    }


    secondCard = this;
    checkMatch();
}


function checkMatch() {
    const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

    if (isMatch) {

        disableCards();
    } else {
        unflipCards();
    }
}


function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');


    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);

    score += 10;
    scoreDisplay.innerText = score;
    matchedPairs++;


    if (matchedPairs === cardIcons.length) {
        setTimeout(() => {
            winMessage.style.display = 'block';
        }, 500);
    }

    resetBoard();
}

function unflipCards() {
    lockBoard = true; 

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 800);
}


function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

btnRestart.addEventListener('click', initGame);

initGame();
