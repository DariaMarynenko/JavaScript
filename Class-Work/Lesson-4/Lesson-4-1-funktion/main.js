// document.write(
//     `
//     <div>
//         <h2>juice 123</h2>
//         <p>lorem ipsum 1</p>
//     </div>
//     `
// );
// document.write(
//     `
//     <div>
//         <h2>milk 42</h2>
//         <p>lorem ipsum 2</p>
//     </div>
//     `
// );
// document.write(
//     `
//     <div>
//         <h2>tea 12</h2>
//         <p>lorem ipsum 3</p>
//     </div>
//     `
// );

// function writer(productTitle, price, description) {
//     document.write(
//         `
//     <div>
//         <h2>${productTitle} ${price}</h2>
//         <p>${description}</p>
//     </div>
//     `
//     );
// }
// writer('milk', '32', 'some milk');
//
// //........
//
// writer('meat', '268', 'uyddydrderfedrfedykedy4');

function printerArray(array) {
    for (const item of array) {
        console.log(item);
    }
}

let users = [
    {name: 'vasya', age: 31, status: false},
    {name: 'petya', age: 30, status: true},
    {name: 'kolya', age: 29, status: true},
    {name: 'olya', age: 28, status: false},
    {name: 'max', age: 30, status: true},
    {name: 'anya', age: 31, status: false},
    {name: 'oleg', age: 28, status: false},
    {name: 'andrey', age: 29, status: true},
    {name: 'masha', age: 30, status: true},
    {name: 'olya', age: 31, status: false},
    {name: 'max', age: 30, status: true},
];
printerArray(users);