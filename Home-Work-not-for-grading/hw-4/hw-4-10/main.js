// Створити функцію, яка повертає найменше число з масиву

function getMinNumber(arr) {
    let min = arr[0];

    for (const number of arr) {
        if (number < min) {
            min = number;
        }
    }

    return min;
}