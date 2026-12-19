// #bovDJDTIjt
// Вивести масив об'єктів id, name, age

const printUsers = (users) => {
    for (const user of users) {
        document.write(`
            <div>
                <p>ID: ${user.id}</p>
                <p>Name: ${user.name}</p>
                <p>Age: ${user.age}</p>
            </div>
        `);
    }
};

printUsers([
    {id: 1, name: 'John', age: 25},
    {id: 2, name: 'Anna', age: 30},
    {id: 3, name: 'Alex', age: 22}
]);