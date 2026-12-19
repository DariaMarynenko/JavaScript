// Створити функцію, яка приймає масив об’єктів з наступними полями id, name, age, та виводить їх в документ. Для кожного об’єкту окремий блок.

function showUsers(users) {
    for (const user of users) {
        document.write(`
            <div>
                <p>ID: ${user.id}</p>
                <p>Name: ${user.name}</p>
                <p>Age: ${user.age}</p>
            </div>
        `);
    }
}