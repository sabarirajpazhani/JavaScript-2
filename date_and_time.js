// date
console.log("---------------- Date now --------------");
let now = new Date();
console.log(now);

let date1 = new Date("2025-06-08");
console.log(date1);

let date2 = new Date(2025, 6, 28, 10, 30, 0);
console.log(date2);

let date3 = new Date(0);
console.log(date3);

console.log("--------------- Date Methods ------------------");
console.log("------- Full Year ---------");
const date = new Date();
console.log(date.getFullYear());

console.log("-------Month----------- (0-11)");
console.log(date.getMonth());

console.log("-----Date-------------");
console.log(date.getDate());

console.log("------- Day --------- ");
console.log(date.getDay());

console.log("--------- hours, minutes, seconds, milliseconds -----------");
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());

console.log("----------- time (since Jan 1, 1970) ---------");
console.log(date.getTime());

console.log("----------- valueof() - same as .getTime() ---------");
console.log(date.valueOf());

console.log("----------- Returns current date and time ------------");
console.log(Date.now());

console.log("----------- Human readable date ------------------");
console.log(date.toDateString());

console.log("------------- Human readable time --------------");
console.log(date.toTimeString());

console.log("------------ Set year ---------------");
date.setFullYear(2023);
console.log(date.toDateString());

console.log("-------------- set month -------------");
date.setMonth(2);
console.log(date.toDateString());

console.log("-------------- set date ----------------");
date.setDate(1);
console.log(date.toDateString());

console.log("-------------- set Hours -------------");
date.setHours(23);
console.log(date.toTimeString());

console.log("-------------- set minutes -------------");
date.setMinutes(67);
console.log(date.toTimeString());

console.log("-------------- set seconds --------------");
date.setSeconds(33);
console.log(date.toTimeString());

console.log("-------------- set Millisseconds ----------------");
date.setSeconds(600);
console.log(date.toTimeString());

console.log("-------------- set setTime ----------------");
date.setTime(2);
console.log(date.toTimeString());

console.log("------------- Date Arithmatic --------------");
console.log("--------- Tommorow Date ---------");
const today = new Date();
const tommorow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
console.log(tommorow.toDateString());

console.log("----------- Yesterday date -------------");
const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
console.log(yesterday.toDateString());

console.log("--------------- Add Date ---------------------");
console.log(today.getDate() + 2);

console.log("--------------- Add Month ---------------------");
console.log(today.getMonth() + 2);

console.log("------------- Auto Correction --------------");
const DateDay = new Date(2024, 7, 33);
console.log(DateDay);

console.log("--------------- Date Formatting ----------------");
console.log(today.toLocaleDateString()); //29/7/2025
console.log(today.toLocaleTimeString()); //10:17:36 am
console.log(today.toLocaleString()); //29/7/2025, 10:17:36 am
console.log(today.toISOString()); //2025-07-29T04:47:36.115Z
console.log(today.toUTCString()); //Tue, 29 Jul 2025 04:47:36 GMT

console.log("------------- Advance Date Time Foramte-----------");
const datess = new Date();
const dates = new Intl.DateTimeFormat("ta-IN");
console.log(dates.format(datess));

console.log("----------------------------------------------------");
console.log(new Date(0));

console.log(new Date().toLocaleDateString("en-IN",
    {day:"numeric"}
))