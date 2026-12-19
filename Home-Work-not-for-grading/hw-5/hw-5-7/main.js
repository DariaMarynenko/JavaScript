// #0Kxco1edSN
// Створити ul з кількістю li, визначеною другим аргументом

const createListWithCount = (text, count) => {
    document.write('<ul>');

    for (let i = 0; i < count; i++) {
        document.write(`<li>${text}</li>`);
    }

    document.write('</ul>');
};

createListWithCount('Hello', 5);