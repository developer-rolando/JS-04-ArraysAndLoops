const original = [1, 2, 3, 5, 22, 6];
const arr = original.slice();
let arr2 = [];
let arr3 = [];
let positiontoRemove = 0;
let positionCopy = 0;

if (arr.length % 2 == 1) {
    positiontoRemove = Math.floor(arr.length / 2);
    arr.splice(positiontoRemove, 1);
}

positionCopy = Math.floor(arr.length / 2);

for (let i = 0; i < arr.length; i++) {
    if(i < positionCopy){
        arr2.push(arr[i]);
    }else{
        arr3.push(arr[i]);
    }
}
// console.log(original);
// console.log(arr);
// console.log(arr2);
// console.log(arr3);

arr3 = arr3.reverse();

for (let i = 0; i < arr2.length; i++) {
    arr2[i] = (arr2[i] + arr3[i]) / 2;
}

console.log("Arreglo final: ");
console.log(arr2);
