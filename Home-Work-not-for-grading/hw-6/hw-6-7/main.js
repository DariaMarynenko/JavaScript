// Створити функцію sortNums(array,direction), яка приймає масив чисел
// та сортує його від більшого до меншого або навпаки,
// залежно від значення аргументу direction.

let nums = [11, 21, 3];

function sortNums(array, direction) {
    if (direction === 'ascending') {
        return array.sort((a, b) => a - b);
    }

    if (direction === 'descending') {
        return array.sort((a, b) => b - a);
    }
}

console.log(sortNums(nums, 'ascending'));
console.log(sortNums(nums, 'descending'));