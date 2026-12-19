// Написати функцію обміну валюти exchange(sumUAH,currencyValues,exchangeCurrency)

//Приклад exchange(10000,[{currency:'USD',value:25},{currency:'EUR',value:42}],'USD') // => 400

// function exchange(sumUAH, currencyValues, exchangeCurrency) {
//     let result = 0;
//
//     for (const currency of currencyValues) {
//         if (currency.currency === exchangeCurrency) {
//             let exchangeRate = currency.value;
//             result = sumUAH / exchangeRate;
//         }
//     }
//
//     return result;
// }


function exchange(sumUAH, currencyValues, exchangeCurrency) {
    for (const currency of currencyValues) {
        if (currency.currency === exchangeCurrency) {
            return sumUAH / currency.value;
        }
    }
}
console.log(exchange(10000, [
    {currency: 'USD', value: 46},
    {currency: 'EUR', value: 49}
], 'USD'));
