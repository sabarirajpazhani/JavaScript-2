const m = new Map();
m.set("name", "Sabari Raj");
m.set(123 , 'ID');
m.set("Age", 21);
console.log(m)

console.log(m.get("name"))

console.log(m.has(123))

console.log(m.delete(123))
console.log(m)

// m.clear();
// console.log(m)

console.log(m.size)


console.log("---------------- Iteration Over Map ----------------");
m.forEach((i,val)=>{
    console.log(i+" -- "+val)
})

for(let i of m.keys()){
    console.log(i)
}

for(let i of m.values()){
    console.log(i)
}

for(let[i,val] of m.entries()){
    console.log(i+" - "+val)
}


console.log("------------------- Map to Object -----------------------");
const map1 = {
    name:'Sabari raj',
    age : 22
}

let maps = new Map(Object.entries(map1))   //object to map
console.log(maps);

let backToObject = Object.fromEntries(maps);  //map to object
console.log(backToObject)


console.log("----------------- Swapping Object Keys and Values-----------------");
let obj = {a:10, b:20};
const swap = Object.fromEntries(
    Object.entries(obj).map(([key,val])=>[val,key])
);
console.log(swap)


console.log("----------------------  Filtering Properties from an Object -------------------");
const user = {
  name: 'Sabari',
  password: '123456',
  email: 'sabari@example.com'
};

const filter = Object.fromEntries(
    Object.entries(user).filter(([val]) => val!=='password')
);

console.log(filter)