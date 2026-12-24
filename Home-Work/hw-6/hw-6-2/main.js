// #EP5I1UUzAX
// Взяти описану колоду карт та за допомогою reduce
// "упакувати" всі карти по мастях в об'єкт.

let suits = ['spade', 'diamond', 'heart', 'clubs'];
let values = ['6', '7', '8', '9', '10', 'jack', 'queen', 'king', 'ace'];

let cards = [];

for (let suit of suits) {
    for (let value of values) {
        let color = '';

        if (suit === 'diamond' || suit === 'heart') {
            color = 'red';
        } else {
            color = 'black';
        }

        cards.push({
            cardSuit: suit,
            value: value,
            color: color
        });
    }
}

let cardsBySuit = cards.reduce((acc, card) => {
    if (card.cardSuit === 'spade') {
        acc.spades.push(card);
    } else if (card.cardSuit === 'diamond') {
        acc.diamonds.push(card);
    } else if (card.cardSuit === 'heart') {
        acc.hearts.push(card);
    } else if (card.cardSuit === 'clubs') {
        acc.clubs.push(card);
    }

    return acc;
}, {
    spades: [],
    diamonds: [],
    hearts: [],
    clubs: []
});

console.log(cardsBySuit);