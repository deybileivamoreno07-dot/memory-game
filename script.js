const cardSymbols = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉'];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let canFlip = true;

const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restart-btn');
const winMessage = document.getElementById('win-message');
const finalMovesDisplay = document.getElementById('final-moves');

function initGame() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    canFlip = true;
    
    movesDisplay.textContent = moves;
    pairsDisplay.textContent = `${matchedPairs} / ${cardSymbols.length}`;
    winMessage.classList.add('hidden');
    
    const cardArray = [...cardSymbols, ...cardSymbols];
    cardArray.sort(() => Math.random() - 0.5);
    
    gameBoard.innerHTML = '';
    
    cardArray.forEach((symbol, index) => {
        const card = createCard(symbol, index);
        gameBoard.appendChild(card);
        cards.push({ 
            element: card, 
            symbol: symbol, 
            isFlipped: false, 
            isMatched: false 
        });
    });
}

function createCard(symbol, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = index;
    
    const cardFront = document.createElement('div');
    cardFront.className = 'card-face card-front';
    cardFront.innerHTML = `<span>${symbol}</span>`;
    
    const cardBack = document.createElement('div');
    cardBack.className = 'card-face card-back';
    cardBack.innerHTML = '<span>❓</span>';
    
    card.appendChild(cardFront);
    card.appendChild(cardBack);
    
    card.addEventListener('click', () => flipCard(index));
    
    return card;
}

function flipCard(index) {
    const card = cards[index];
    
    if (!canFlip || card.isFlipped || card.isMatched || flippedCards.length >= 2) {
        return;
    }
    
    card.element.classList.add('flipped');
    card.isFlipped = true;
    flippedCards.push(index);
    
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        canFlip = false;
        
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [index1, index2] = flippedCards;
    const card1 = cards[index1];
    const card2 = cards[index2];
    
    if (card1.symbol === card2.symbol) {
        card1.isMatched = true;
        card2.isMatched = true;
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        
        matchedPairs++;
        pairsDisplay.textContent = `${matchedPairs} / ${cardSymbols.length}`;
        
        if (matchedPairs === cardSymbols.length) {
            setTimeout(showWinMessage, 500);
        }
    } else {
        card1.element.classList.remove('flipped');
        card2.element.classList.remove('flipped');
        card1.isFlipped = false;
        card2.isFlipped = false;
    }
    
    flippedCards = [];
    canFlip = true;
}

function showWinMessage() {
    finalMovesDisplay.textContent = moves;
    winMessage.classList.remove('hidden');
}

restartBtn.addEventListener('click', initGame);
initGame();