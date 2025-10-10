// // script.js

// const display = document.getElementById("display");
// const buttons = document.querySelectorAll(".btn");
// const clear = document.getElementById("clear");
// const deleteBtn = document.getElementById("delete");
// const equals = document.getElementById("equals");

// // 1️⃣ When user clicks a button, show its value on display
// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     display.value += button.getAttribute("data-value");
//   });
// });

// // 2️⃣ Clear the display
// clear.addEventListener("click", () => {
//   display.value = "";
// });

// // 3️⃣ Delete last character
// deleteBtn.addEventListener("click", () => {
//   display.value = display.value.slice(0, -1);
// });

// // 4️⃣ Calculate the result
// equals.addEventListener("click", () => {
//   try {
//     display.value = eval(display.value); // ⚠️ Evaluates math expression
//   } catch {
//     display.value = "Error";
//   }
// });
