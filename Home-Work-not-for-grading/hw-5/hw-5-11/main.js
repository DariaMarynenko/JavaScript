// #EKRNVPM
// Створити функцію sum(arr), яка сумує значення елементів масиву

const sum = (arr) => {
    let result = 0;

    for (const number of arr) {
        result += number;
    }

    return result;
};

console.log(sum([1, 2, 10]));