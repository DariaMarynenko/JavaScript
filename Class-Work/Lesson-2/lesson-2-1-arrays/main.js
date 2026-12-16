let arr = [123, 234, 345, -123, 0, true, 'fdgfdgfdg'];
console.log(arr);
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[4]);

console.log(arr.length);

arr[0] = 'new value';
console.log(arr);
arr[7] = 'okten';
console.log(arr); //8 7 8
arr[arr.length] = 482347;
console.log(arr);
arr[arr.length] = 'dsdgnfgf';
console.log(arr);