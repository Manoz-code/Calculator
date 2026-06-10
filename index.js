console.log("welcome to the calculator");

const display = document.querySelector("#display");
const btnsContainer = document.querySelector("#buttons");
const displayResult = document.querySelector(".result");
const clear = document.querySelector(".clear");

let finalResult;
let operandsStore = [];
const operators = ["+","-","*","/"];
const definedOperators = {
    "+" : (a,b) => a+b,
    "-" : (a,b) => a-b,
    "*" : (a,b) => a*b,
    "/" : (a,b)=> a/b,
}


function handleClear(){
    finalResult = "";
    display.textContent = "";
    operandsStore = [];

}
function handleDisplay(res){
    display.textContent = res.toString();
}

function handleCalculation(nums){
  let splitOprands = nums.split(/([+\-\*\/%])/);
 
    
    for (let i = 1; i < splitOprands.length -1; i++){
        if(splitOprands[i]=== "*" || splitOprands[i] === "/" || splitOprands[i] === "%"){
           let result = definedOperators[splitOprands[i]](Number(splitOprands[i-1]),Number(splitOprands[i+1]));
            splitOprands.splice(i - 1,3,result);
            i--;
        }
      
    }

    for (let i = 1; i < splitOprands.length -1; i++){
          if(splitOprands[i] === "+" || splitOprands[i] === "-"){
            let result = definedOperators[splitOprands[i]](Number(splitOprands[i-1]), Number(splitOprands[i+1]));
            splitOprands.splice(i-1,3,result);
            i--
        }
    }

  finalResult = splitOprands
  
}


function handleNum(e){
    let btn = e.target.closest(".btn");

    if(!btn) return 
let operands =btn.textContent;

if(!operands) return;

let lastElm = operandsStore[operandsStore.length - 1];

if(operandsStore.length === 0 && operators.includes(operands))return;

if(operators.includes(lastElm) && operators.includes(operands)) return;

operandsStore.push(operands);
let displayOperands = operandsStore.join("");
display.className = "display";
display.textContent= displayOperands;

handleCalculation(displayOperands);
}

  
displayResult.addEventListener("click",()=>{
    handleDisplay(finalResult)
 
});
btnsContainer.addEventListener("click",handleNum);
clear.addEventListener("click",handleClear);