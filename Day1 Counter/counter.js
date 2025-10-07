let count = 0 ; // setting the initial count to 0

const countDisplay = document.querySelector(".displayCount");     // getting the displayCount class element from html file 
const decreaseBtn = document.querySelector(".decrease");
const resetBtn = document.querySelector(".reset");
const increaseBtn = document.querySelector(".increase");


increaseBtn.addEventListener("click", ()=>{
  count++;                //  increment of count
  updateDisplay();
})

decreaseBtn.addEventListener("click",()=>{
  count--;                 // decrement of count
  updateDisplay();
})

resetBtn.addEventListener("click", ()=>{
  count = 0;                  //reset count to 0
  updateDisplay();     //function call
})


//function for update the display
function updateDisplay(){
  countDisplay.innerText = count;
  countDisplay.style.color = count > 0 ? "green" : count < 0 ? "red" : "white";
}



