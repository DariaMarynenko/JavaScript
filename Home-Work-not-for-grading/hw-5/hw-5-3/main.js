// #Mbiz5K4yFe7
// Створити функцію, яка обчислює та повертає площу циліндру

const cylinderArea = (h, r) => {
    return 2 * Math.PI * r * (r + h);
};

console.log(cylinderArea(10, 5));