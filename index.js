console.log("optimaized");

const buttons = document.querySelector("#buttons");
const resultBtn = document.querySelector(".result");
const display = document.querySelector("#display");
const clearBtn = document.querySelector(".clear")

const operands = [];
const precedence = [["*","/","%"],["+","-"]];
const calcDefination = {
    "*" : (a,b) => a * b,
    "/" : (a,b) => a / b,
    "%" : (a,b) => a % b,
    "+" : (a,b) => a + b,
    "-" : (a,b) => a - b,
}
let finalResult;

function handleClear(){
display.textContent = "";
operands.length = 0;
}

function handleResult(){
    display.textContent = "";
    display.textContent = finalResult;

}
function handleCalculation(nums){
   let splitedNums = nums.split(/([+\-*/%])/);

   for (let op of precedence ){
       for(let i = 0; i < splitedNums.length; i++){
        let left = Number(splitedNums[i - 1]);
        let operator = splitedNums[i];
        let right = Number(splitedNums[i + 1]);
        if(op.includes(operator)){
           let res = calcDefination[operator](left,right);
           splitedNums.splice(i-1,3,res);
           i--

        }
       }
   }
  finalResult = splitedNums.join("");
}
function handleBtn(e){
const btns = e.target.closest(".btn");
if(!btns) return;
operands.push(btns.textContent);
 const nums = operands.join("");
 display.textContent= nums;
 display.className = "display";
  handleCalculation(nums);
 
}

buttons.addEventListener("click",handleBtn );
resultBtn.addEventListener("click",handleResult);
clearBtn.addEventListener("click",handleClear);
