// Описати колоду карт від 6 до туза без джокерів.
// Знайти піковий туз, всі шістки, всі червоні карти,
// всі буби та всі трефи від 9 і більше.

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

// Знайти піковий туз
let aceOfSpades = cards.find(card => card.cardSuit === 'spade' && card.value === 'ace');
console.log('Піковий туз:', aceOfSpades);

// Знайти всі шістки
let sixes = cards.filter(card => card.value === '6');
console.log('Всі шістки:', sixes);

// Знайти всі червоні карти
let redCards = cards.filter(card => card.color === 'red');
console.log('Всі червоні карти:', redCards);

// Знайти всі буби
let diamonds = cards.filter(card => card.cardSuit === 'diamond');
console.log('Всі буби:', diamonds);

// Знайти всі трефи від 9 та більше
let clubs = cards.filter(card =>
    card.cardSuit === 'clubs' &&
    ['9', '10', 'jack', 'queen', 'king', 'ace'].includes(card.value)
);
console.log('Всі трефи від 9 та більше:', clubs);