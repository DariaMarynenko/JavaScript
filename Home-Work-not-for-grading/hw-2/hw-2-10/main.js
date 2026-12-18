// Користувач вводить або має два числа.

// Потрібно знайти та вивести максимальне число з тих двох.

// Також потрібно врахувати, коли введені рівні числа

let firstNumber = Number(prompt("Enter the first number:"));
let secondNumber = Number(prompt("Enter the second number:"));

if (firstNumber > secondNumber) {
    console.log(firstNumber);
} else if (secondNumber > firstNumber) {
    console.log(secondNumber);
} else {
    console.log("Numbers are equal");
}