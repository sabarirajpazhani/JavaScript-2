let students ={
    name : "Sabari raj",
    age: 23,
    skills:{
        tech: "HTML,CSS,C#, SQL , Javascript",
        nonTech: "Communication, time management"
    }
}
console.log(students);

console.log("------------- Empty Objects ----------------");
const car = {}
console.log(car);
console.log("----------- Adding properties and its values ---------------");
car.color = "white";
car.brand ="BMW";
car.Owner = "Sabari Raj";
car.number ="TN31 AC 2002";

console.log(car);

console.log("-------------- Using Objects -------------------");
let obj1 = new Object();
console.log(obj1);
console.log("----------- Adding properties and its values ---------------");
obj1.name = "Sabari Raj";
obj1.college ="Adhi College";
obj1.company = "Gislen Software";
console.log(obj1);


console.log("-------------- constructor Functions --------------");
function product(name, price){
    this.name = name,
    this.price = price
}
let obj2 = new product("apple" , 1000);
console.log(obj2);

console.log("-------------- create object using calss -----------------");
class Students {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

let stud = new Students("Sabari", 1000);
console.log(stud);

console.log(Students["name"]);


console.log("--------------  Object.create() -----------------");
let obj3 = {
    greet() {return "Hello Makkale!!"}
};
let proto = Object.create(obj3);
console.log(proto.greet());
console.log(obj3.greet())


console.log("------------- methods --------------");
let objects1 = {
    name : "sabari",
    age:21
}
let obejcts2 = {
    city:"cuddalore"
}
const result = Object.assign(objects1 , obejcts2);
console.log(objects1);
console.log(result);
console.log(Object.keys(obejcts2))
console.log(Object.values(obejcts2))
console.log(Object.entries(obejcts2))
console.log(Object.seal(obejcts2))


console.log("-------------- spread Operator ----------------");
let objj = {
    ...objects1, class:"A"
}

console.log(objj);


console.log("-------------- Optional Chaining------------");
const user1 = {
  name: "Sabari",
  address: {
    city: "Chennai",
    zip: "600001"
  }
};
