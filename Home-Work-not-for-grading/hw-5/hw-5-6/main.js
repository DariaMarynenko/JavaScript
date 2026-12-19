// #hOL6126
// Створити функцію, яка створює ul з трьома елементами li

const createList = (text) => {
    document.write(`
        <ul>
            <li>${text}</li>
            <li>${text}</li>
            <li>${text}</li>
        </ul>
    `);
};

createList('Hello');