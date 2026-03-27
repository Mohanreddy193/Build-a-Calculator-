let display = document.getElementById("display");

function append(value){

let lastChar = display.value.slice(-1);

if("+-*/".includes(lastChar) && "+-*/".includes(value)){
return;
}

display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{
display.value = eval(display.value);
}
catch{
display.value = "Error";
}

}

/* Keyboard Support */

document.addEventListener("keydown",function(e){

if(!isNaN(e.key)){
append(e.key);
}

if(e.key === "+") append("+");
if(e.key === "-") append("-");
if(e.key === "*") append("*");
if(e.key === "/") append("/");

if(e.key === "Enter") calculate();

if(e.key === "Backspace") deleteLast();

if(e.key === "Escape") clearDisplay();

});