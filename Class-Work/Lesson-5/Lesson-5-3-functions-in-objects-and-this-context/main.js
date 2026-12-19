let user = {
    name: 'vasya',
    age: 32,
    greeting: function (msg) {
        console.log(this);
        return `${msg} my name is ${this.name}`;
    },
    vitannya: (msg) => `${msg} my age is ${user.age}` // "this" not for arrow-functions
}
console.log(user.greeting('hi'))
console.log(user.vitannya('hello'))