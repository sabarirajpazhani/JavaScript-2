const user ={
    name:"sabari",
    age: 22,
    city:"pondy"
}
const jsonString = JSON.stringify(user);
console.log(user);
console.log(jsonString)

const user1='{"name":"sabari","age":22}'
console.log(JSON.parse(user1));
console.log(JSON.stringify(user,["name","city"]));
console.log(JSON.stringify(user,null,2));

