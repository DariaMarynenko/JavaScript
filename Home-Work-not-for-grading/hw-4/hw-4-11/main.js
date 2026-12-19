// Створити функцію sum(arr), яка приймає масив чисел, сумує значення елементів масиву та повертає його.

function sum(arr) {
    let result = 0;

    for (const number of arr) {
        result += number;
    }

    return result;
}