const inputValue = document.getElementById('inputValue');
const outputValue = document.getElementById('output');
const buttons = document.getElementById('button-container');

let state = {
  expression: "0",
  output: ""
}
buttons.addEventListener('click', (event)=>{
const button = event.target.closest('button');
  if (!button) return;
  const type = button.dataset.type;
  const value = button.dataset.value;
  
  if (state.expression === "0") {
    state.expression = value;
  } 
   else if (type === "number"){
    state.expression += value;
  } 
   else if (type === "operator") {
    state.expression += value
  } 
   else if (type === "delete") {
    state.expression = state.expression.slice(0, -1) || "0";
  } 
   else if (type === "clear") {
    state.expression = "0";
    state.output = ""
  } 
   else if (type === "equals") {
  try {
  state.output = String( Function(`"use strict"; return(${state.expression})`)());
  } catch (error) {
    state.output = 'error'
  }} 
   else {
    state.expression += value;
  }

updateDisplay()
  console.log(type, value)
});

function updateDisplay() {
  inputValue.textContent = state.expression;
  outputValue.textContent = state.output;
  inputValue.scrollLeft = inputValue.scrollWidth;

}
updateDisplay()

