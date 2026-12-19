// function foo(bar) {
//     console.log(bar)
// }
//
// foo(100)

// function foo(bar) {
//     console.log(bar);
// }
//
//
// function h(){
//     return 100;
// }
// foo(h())
//
//
// foo(function (){
//     return 100;
// }())

// function foo(bar/*callback*/) {
//     console.log(bar/*callback*/());
// }
//
//
// foo(function (){
//     return 100;
// })

function calc(a, b, callback) {
    return callback (a, b);
}

console.log(calc(10, 20, (a, b) => {
    return a + b;
}));

console.log(calc(10, 20, (a, b) => {
    return a - b;
}));

console.log(calc(10, 20, (a, b) => {
    return a / b;
}));