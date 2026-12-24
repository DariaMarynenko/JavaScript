// Напишіть функцію stringToarray(str), яка перетворює рядок на масив слів.

let str = 'Ревуть воли як ясла повні';

function stringToarray(str) {
    return str.split(' ');
}

let arr = stringToarray(str);

console.log(arr);