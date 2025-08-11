console.log("----------------Email Validation ---------------")
let email = "Sabari110Raj@gmail.com"
let emailregex = /^[\w\S]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/
console.log(emailregex.test(email))

console.log("-------------- Phone  validation ----------------")
let phone = "1987875678"
let phoner = /^[6-9]\d{9}$/;
console.log(phoner.test(phone));

console.log("---------------- Password Validation ----------------");
let password ="Password123";
let passR = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/
console.log(passR.test(password))

console.log("-------------- Web URL Validation -------------------");
let url = "https://gislen.com"
let urlr = /^(https?:\/\/)?([\w-]+)\.([a-z]{2,8})(\/[\w.-]*)*\/?$/i;
console.log(urlr.test(url))

console.log("--------------- Date Validation ---------------------")
let date = "29/0/2025";
let dater = /^\d{2}\/\d{2}\/\d{4}$/;
console.log(dater.test(date))

console.log("------------ email validation using include method ---------------");
let userEmail = "sabari@gmail.com";
if(userEmail.includes("@") && userEmail.includes(".")){
    console.log("Valid Email");
}
else{
    console.log("Invalid Email")
}

import createPrompt from "prompt-sync";
const prompt = createPrompt();

outerloop: for (;;) {
  const name = prompt("Enter the User Name : ");
  const nameRegex = /^[a-zA-Z]{3,}$/;
  if (nameRegex.test(name)) {
    console.log("Valid Username");
    break;
  } else {
    console.log("Invalid UserName...Enter Again");
    continue outerloop;
  }
}
