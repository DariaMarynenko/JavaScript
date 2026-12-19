// #gEFoxMMO
// Створити список з масиву примітивних елементів

const createPrimitiveList = (arr) => {
    document.write('<ul>');

    for (const element of arr) {
        document.write(`<li>${element}</li>`);
    }

    document.write('</ul>');
};

createPrimitiveList([10, 'Hello', true, 25, 'World']);