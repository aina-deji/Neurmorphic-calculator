const inputValue = document.getElementById('inputValue');
const outputValue = document.getElementById('output');
const buttons = document.getElementById('button-container');

const buttonLayout = [
  { label: 'AC', type: 'clear' },
  { label: 'DEL', type: 'delete' },
  { label: '÷', type: 'operator' },
  { label: '×', type: 'operator' },

  { label: '7', type: 'number' },
  { label: '8', type: 'number' },
  { label: '9', type: 'number' },
  { label: '-', type: 'operator' },

  { label: '4', type: 'number' },
  { label: '5', type: 'number' },
  { label: '6', type: 'number' },
  { label: '+', type: 'operator' },

  { label: '1', type: 'number' },
  { label: '2', type: 'number' },
  { label: '3', type: 'number' },
  { label: '.', type: 'number' },

  { label: '0', type: 'number' },
  { label: '=', type: 'equals' }
];

let state = {
  expression: "0",
  output: ""
};


// CREATE BUTTONS
function createButtons() {
  buttonLayout.forEach(({ label, type }) => {
    const button = document.createElement('button');

    button.classList.add('btn', type);
    button.dataset.type = type;
    button.dataset.value = label;
    button.textContent = label;

    buttons.appendChild(button);
  });
}

createButtons();


// CALCULATE
function calculate() {
  try {
    const calculation = state.expression
      .replaceAll("×", "*")
      .replaceAll("÷", "/");

    state.output = String(
      Function(`"use strict"; return (${calculation})`)()
    );
  } catch {
    state.output = "error";
  }
}

// HANDLE CALCULATOR INPUT
function handleInput(type, value = '') {

  if (state.expression === "0" && type !== "operator") {
    state.expression = value;
  }

  else if (type === "number") {
    state.expression += value;
  }

  else if (type === "operator") {
    const lastChar = state.expression.at(-1);

    if ("+-×÷".includes(lastChar)) {
      state.expression =
        state.expression.slice(0, -1) + value;
    } else {
      state.expression += value;
    }
  }

  else if (type === "delete") {
    state.expression =
      state.expression.slice(0, -1) || "0";
  }

  else if (type === "clear") {
    state.expression = "0";
    state.output = "";
  }

  else if (type === "equals") {
    calculate();
  }

  updateDisplay();
}

buttons.addEventListener('click', (event) => {

  const button = event.target.closest('button');

  if (!button) return;

  const type = button.dataset.type;
  const value = button.dataset.value;

  handleInput(type, value);
});

// UPDATE DISPLAY
function updateDisplay() {
  inputValue.textContent = state.expression;
  outputValue.textContent = state.output;

  inputValue.scrollLeft = inputValue.scrollWidth;
}

updateDisplay();