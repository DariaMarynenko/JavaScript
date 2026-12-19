// #mkGDenYnNjn
// Написати функцію обміну валюти

// const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
//     for (const currency of currencyValues) {
//         if (currency.currency === exchangeCurrency) {
//             return sumUAH / currency.value;
//         }
//     }
// };
//
// console.log(exchange(10000, [
//     {currency: 'USD', value: 40},
//     {currency: 'EUR', value: 42}
// ], 'USD')); // => 250

const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    for (const currency of currencyValues) {
        if (currency.currency === exchangeCurrency) {
            return sumUAH / currency.value;
        }
    }
}

console.log(exchange(10000, [
    {currency: 'USD', value: 40},
    {currency: 'EUR', value: 42}
], 'USD')); // => 250