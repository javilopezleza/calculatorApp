import { addEntry } from './history.js';

/**
 * Handles all user inputs for the calculator, including numbers, operators,
 * calculation execution, clearing last input, and resetting the entire state.
 * Updates the screen and optionally adds entries to history.
 * 
 * @param {string} value - The value of the button pressed
 * @param {object} state - The current calculator state
 * @param {HTMLElement} screen - The screen element to display input/result
 * @param {object} operationsMap - Object mapping operator symbols to functions
 * @param {HTMLElement|null} historyList - Optional history list element
 */
export function handleInput(value, state, screen, operationsMap = {}, historyList = null) {
    const { inputQueue, currentInput, justCalculated } = state;

    if(/[0-9.]/.test(value)) {
        if(justCalculated) {
            state.inputQueue.length = 0;
            state.currentInput = value;
            state.justCalculated = false;
        } else {
            state.currentInput += value;
        }
    } else if(operationsMap[value]) {
        if(justCalculated) state.justCalculated = false;
        if(state.currentInput) state.inputQueue.push(state.currentInput);
        state.inputQueue.push(value);
        state.currentInput = '';
    } else if(value === '=') {
        if(state.currentInput) state.inputQueue.push(state.currentInput);
        const result = calculateQueue(state.inputQueue, operationsMap);
        screen.textContent = result;

        if(historyList) addEntry(historyList, state.inputQueue.join(' ') + ' = ' + result);

        state.inputQueue.length = 0;
        state.currentInput = result.toString();
        state.justCalculated = true;
    } else if(value === 'C') {
        state.currentInput = state.currentInput.slice(0, -1);
    } else if(value === 'AC') {
        state.currentInput = '';
        state.inputQueue.length = 0;
        state.justCalculated = false;
    }

    screen.textContent = state.inputQueue.join(' ') + (state.currentInput ? ' ' + state.currentInput : '');
}

/**
 * Calculates the result of a sequence of numbers and operators stored in a queue
 * Supports initial negative numbers and sequential operations in input order.
 * 
 * @param {Array<string>} queue - Array containing numbers and operator strings
 * @param {object} operationsMap - Object mapping operator symbols to functions
 * @returns {number} - The calculated result
 */
export function calculateQueue(queue, operationsMap) {
    if(queue.length === 0) return 0;

    let index = 0;
    let result;

    if(queue[0] === '-' && queue[1] !== undefined){
        result = -parseFloat(queue[1]);
        index = 2;
    } else {
        result = parseFloat(queue[0]);
        index = 1;
    }

    while(index < queue.length){
        const op = queue[index];
        const next = parseFloat(queue[index + 1]);
        if(operationsMap[op]) result = operationsMap[op](result, next);
        index += 2;
    }

    return result;
}
