const mySet = new Set();
mySet.add(1);
mySet.add(2);
mySet.add(3);
mySet.add(3);
console.log(mySet);

mySet.delete(3);
console.log(mySet);

console.log(mySet.has(2));

console.log(mySet.size);

mySet.clear();
console.log(mySet)

const s = new Set();
s.add(NaN);
s.add(NaN);
s.add({});
s.add({});
console.log(s)

const arr = [...mySet];
console.log(arr[0]);

console.log(mySet.entries())