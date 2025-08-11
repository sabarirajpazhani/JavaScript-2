for(let i=0; i<10; i++){
    console.log(i)
}

console.log("------------ Infinite Loop -------------");
// for(;;){
//     console.log("Gislen")
// }

outerloop:for(let i = 0;i<10; i++){
    for(let j = 1; j<4; j++){
        if(j == 2){
            break outerloop;
        }
        console.log("Hello")
    }
}

