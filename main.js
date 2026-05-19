import age from "./import.js";

//console.log(age(2007));


let btn = document.getElementById("btn");
btn.addEventListener("click",getOutput);//duncky method
function getOutput(){
let myCurr_age = age(2007);
alert (`my current age is:${myCurr_age}`);
}
//window.getOutput=getOutput;//bypass method

