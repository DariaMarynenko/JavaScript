// #pghbnSB
// Створити функцію, яка повертає найменше число з масиву

const minNumber = (arr) => {
    return Math.min(...arr);
};

console.log(minNumber([10, 5, 20, 2, 15]));