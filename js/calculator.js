//This order is for stetic purposses
export const numbers = [0, 3, 2, 1, 6, 5, 4, 9, 8, 7];
export const extraButtons = ['.', '='];
export const operatorsByType = {
  basic: ['+', '-', 'x', '÷', '%'],
  scientific: ['+', '-', 'x', '÷', '%', '√', 'xʸ', 'ln', 'log', 'sin', 'cos', 'tan', 'π', 'e'],
  programmer: ['+', '-', 'x', '÷', '%', 'AND', 'OR', 'XOR', 'NOT']
};

/**
 * Renders the calculator buttons for a given container and type
 * Clears existing buttons and dynamically creates number and operator buttons
 * 
 * @param {string} containerId - The id of the container element
 * @param {string} type - The type of calculator ("basic", "scientific", "programmer")
 */
export function renderCalculator(containerId, type = 'basic') {
  const calcContainer = document.getElementById(containerId);
  if (!calcContainer) {
    console.error(`No container found with id "${containerId}"`);
    return;
  }

  let numbersDiv = document.getElementById('numbers-container');
  let operatorsDiv = document.getElementById('operators-container');

  if (!numbersDiv) {
    numbersDiv = document.createElement('div');
    numbersDiv.id = 'numbers-container';
    numbersDiv.classList.add('numbers-container');
    calcContainer.appendChild(numbersDiv);
  }

  if (!operatorsDiv) {
    operatorsDiv = document.createElement('div');
    operatorsDiv.id = 'operators-container';
    operatorsDiv.classList.add('operators-container');
    calcContainer.appendChild(operatorsDiv);
  }

  numbersDiv.innerHTML = '';
  operatorsDiv.innerHTML = '';

  numbers.slice(1).reverse().forEach(num => {
    const btn = document.createElement('button');
    btn.textContent = num;
    btn.classList.add('number');
    numbersDiv.appendChild(btn);
  });

  // Agrega el 0 al final
  const zeroBtn = document.createElement('button');
  zeroBtn.textContent = 0;
  zeroBtn.classList.add('number');
  numbersDiv.appendChild(zeroBtn);

  // Agrega botones extra como '.' y '='
  extraButtons.forEach(symbol => {
    const btn = document.createElement('button');
    btn.textContent = symbol;
    btn.classList.add('number');
    numbersDiv.appendChild(btn);
  });

  const ops = operatorsByType[type] || operatorsByType.basic;
  ops.forEach(op => {
    const btn = document.createElement('button');
    btn.textContent = op;
    btn.classList.add('operator');
    operatorsDiv.appendChild(btn);
  });
}
