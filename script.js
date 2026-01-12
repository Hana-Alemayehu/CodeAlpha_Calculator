const display = document.getElementById("display");
const toggleBtn = document.getElementById("theme-toggle");
const historyDiv = document.getElementById("history");
const clearHistoryBtn = document.getElementById("clear-history");

let firstValue = "";
let operator = "";
let secondValue = "";
let isResultShown = false;

/* ---------------- Button Clicks ---------------- */

document.querySelectorAll(".buttons button").forEach(button => {
  button.addEventListener("click", () => handleInput(button.textContent));
});

function handleInput(value) {

  // Numbers & decimal
  if (!isNaN(value) || value === ".") {
    if (isResultShown) {
      display.value = value;
      isResultShown = false;
    } else {
      display.value += value;
    }
  }

  // Operators
  else if (["+", "−", "×", "÷"].includes(value)) {
    if (display.value === "" || endsWithOperator()) return;
    display.value += ` ${value} `;
    isResultShown = false;
  }

  // Equals
  else if (value === "=") {
    calculateExpression();
  }

  // Clear
  else if (value === "AC") {
    resetCalculator();
  }

  // Delete
  else if (value === "DEL") {
    display.value = display.value.trim().slice(0, -1);
  }
  // Brackets
else if (value === "(" || value === ")") {
  display.value += value;
  isResultShown = false;
}
}

/* ---------------- Calculation ---------------- */

function calculateExpression() {
  const parts = display.value.split(" ");

  if (parts.length !== 3) return;

  firstValue = parseFloat(parts[0]);
  operator = parts[1];
  secondValue = parseFloat(parts[2]);

  if (isNaN(firstValue) || isNaN(secondValue)) return;

  let result;

  switch (operator) {
    case "+":
      result = firstValue + secondValue;
      break;
    case "−":
      result = firstValue - secondValue;
      break;
    case "×":
      result = firstValue * secondValue;
      break;
    case "÷":
      if (secondValue === 0) {
        display.value = "Undefined";
        triggerFlash();
        return;
      } else {
        result = firstValue / secondValue;
      }
      break;
  }

  // Append to history
  const historyEntry = document.createElement("p");
historyEntry.textContent = `${parts[0]} ${operator} ${parts[2]} = ${result}`;

// Store expression for reuse
historyEntry.dataset.expression = `${parts[0]} ${operator} ${parts[2]}`;

// Click to reuse calculation
historyEntry.addEventListener("click", () => {
  display.value = historyEntry.dataset.expression;
  isResultShown = false;
});

historyDiv.prepend(historyEntry);

  historyDiv.scrollTop = 0; // keep newest calculation visible


  display.value = result;
  isResultShown = true;
}


/* ---------------- Helpers ---------------- */

function endsWithOperator() {
  return /[+\−×÷]\s?$/.test(display.value);
}

function resetCalculator() {
  display.value = "";
  firstValue = "";
  operator = "";
  secondValue = "";
  isResultShown = false;
}
function triggerFlash() {
  display.classList.add("flash");
  setTimeout(() => {
    display.classList.remove("flash");
  }, 500); 
}

/* ---------------- Keyboard Support ---------------- */

document.addEventListener("keydown", (e) => {

  if ("0123456789.".includes(e.key)) {
    handleInput(e.key);
  }

  if (e.key === "+") handleInput("+");
  if (e.key === "-") handleInput("−");
  if (e.key === "*") handleInput("×");
  if (e.key === "/") handleInput("÷");

  if (e.key === "Enter") handleInput("=");
  if (e.key === "Backspace") display.value = display.value.slice(0, -1);
  if (e.key === "Escape") resetCalculator();
});

/* ---------------- Theme Toggle ---------------- */

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
clearHistoryBtn.addEventListener("click", () => {
  historyDiv.innerHTML = "";
});

