import createPrompt from 'prompt-sync'

let arr=[1,'a','gislen',true]
console.log(arr[2]);
console.log(arr);

//replace an array
arr[2]="gislen software";
console.log(arr);

//new one in array
arr[4]= 120.43
console.log(arr)
console.log("Total Number of Element in Array: "+ arr.length);
// console.log(alert(arr.length)).

console.log(arr.at(-3))


// Mutation Methods
console.log("------------- Mutation Methods -----------------");
arr.push("Sabari");
console.log(arr);

arr.pop()
console.log(arr);

arr.shift()
console.log(arr);

arr.unshift(1) //Add to start
console.log(arr)

console.log(arr.splice(2,4));

let arr1 = [12,4,2,41,8];
arr1.sort((a,b)=>a-b);
console.log(arr1)

arr1.reverse();
console.log(arr1);

// arr1.fill('*');
// console.log(arr1);

arr1.copyWithin(1,2,4);
console.log(arr1)



console.log("--------------------- Accessor Methods -----------------------");
let array1 = [1,2,4,5]
let array2 = [5,6,7,8,9]
let array3 = [9,10,11,12,13]

const result =array1.concat(array2,array3)
console.log(result)

console.log(arr1.slice(1,4))

console.log(array1.join(' | '));

console.log(array1.indexOf(4));

console.log(array1.lastIndexOf(4));

console.log(array1.includes(5));

console.log(array1.toString());

let price = 123454;
const currency = price.toLocaleString("en-IN",{
    style:'currency',
    currency:"INR",
    useGrouping:false
})

console.log(currency);

console.log(array1.at(2));

console.log("----------------- Iteration Methods ----------------------")
array1.forEach((num)=>console.log(num));

const mapResult = array1.map((num)=>num*2).filter((num)=>num>5)
console.log(mapResult)

const filterResult = array1.filter(n=> n>2);
console.log(filterResult);

const sum = array1.reduce((acc,curr)=>acc*curr,1);
console.log(sum);

const resultSum = array1.reduceRight((arr,curr)=>arr-curr);
console.log(resultSum)

console.log(array1.some(num => num>2));

console.log(array1.every(num => num>=1));

console.log(array1.find(num => num>2));

console.log(array1.findIndex(num =>num>2));

const arr22 = [1, 2, [3,4,[5,[6,7]]]];
console.log(arr22.flat(3));

console.log(array1.flatMap(n => n*2));

for(let [i,val] of array1.entries()){
    console.log("Index (i) : "+i+" Values (val) : "+val)
} 

for(let i of array1.keys()){
    console.log(i)
}

for(let i of array1.values()){
    console.log(i)
}

console.log("--------------------- Advance ------------------------");
console.log(Array.isArray(array1));

console.log(Array.from("sabari"))
console.log(Array.from("1234.6.8$^&*^*"))

console.log(Array.of(1,2,4))

// array1.with(4,"x")
// console.log(array1)