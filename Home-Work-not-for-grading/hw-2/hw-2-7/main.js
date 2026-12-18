// Дано змінну time яка рівна числу від 0 до 59. Потрібно написати код, який перевірить, до якої четверті години попадає число

// (в першу, другу, третю або четверту частину години).

let time = Number(prompt('enter a number from 0 to 59'));

if (time >= 0 && time <= 14) {
    console.log("First quarter");
} else if (time >= 15 && time <= 29) {
    console.log("Second quarter");
} else if (time >= 30 && time <= 44) {
    console.log("Third quarter");
} else if (time >= 45 && time <= 59) {
    console.log("Fourth quarter");
}