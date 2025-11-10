import { renderCalculator } from './calculator.js';
import { operationsMap } from './functions.js';
import { loadHistory, clearHistory } from './history.js';
import { handleInput } from './logic.js';

const screen = document.getElementById('calculator-screen');
const historyList = document.getElementById('history-list');
const calcContainer = document.getElementById('calc-container');
const clearButton = document.querySelector('.calculator-history .header button');
const clearCurrentBtn = document.getElementById('clear-current');
const clearAllBtn = document.getElementById('clear-all');

/**
 * Centralized state object for the calculator
 * - inputQueue: stores the sequence of numbers and operators
 * - currentInput: current number being entered
 * - justCalculated: flag indicating if the last action was a calculation
 */
const state = {
    inputQueue: [],
    currentInput: '',
    justCalculated: false
};

/**
 * Initialize the calculator by rendering buttons and loading history
 */
renderCalculator('calc-container', 'basic');
loadHistory(historyList);

/**
 * Event listener for clearing the calculator history completely
 */
clearButton.addEventListener('click', () => clearHistory(historyList));

/**
 * Event listener for the "AC" button
 * Resets the current input and clears the entire input queue
 */
clearAllBtn.addEventListener('click', () => handleInput('AC', state, screen));

/**
 * Event listener for the "C" button
 * Deletes the last character of the current input
 */
clearCurrentBtn.addEventListener('click', () => handleInput('C', state, screen));

/**
 * Event listener to switch between calculator types (basic, scientific, programmer)
 */
document.getElementById('calculator-types').addEventListener('click', e => {
    if(e.target.tagName === 'BUTTON') renderCalculator('calc-container', e.target.dataset.type);
});

/**
 * Event listener for handling button clicks in the calculator container
 * Delegates input to the handleInput function
 */
calcContainer.addEventListener('click', e => {
    if(e.target.tagName !== 'BUTTON') return;
    handleInput(e.target.textContent, state, screen, operationsMap, historyList);
});

