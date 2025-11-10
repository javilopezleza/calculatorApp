/**
 * Saves a calculator entry to localStorage
 * 
 * @param {string} entry - The operation string to store
 */
export function saveToHistory(entry) {
    const history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    history.push(entry);
    localStorage.setItem('calcHistory', JSON.stringify(history));
}

/**
 * Loads the calculator history from localStorage into a provided HTML list
 * 
 * @param {HTMLElement} historyListEl - The <ul> element to populate
 */
export function loadHistory(historyListEl) {
    const history = JSON.parse(localStorage.getItem('calcHistory')) || [];
    historyListEl.innerHTML = '';
    history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        historyListEl.appendChild(li);
    });
}

/**
 * Adds a new entry to the history UI and persists it to localStorage
 * 
 * @param {HTMLElement} historyListEl - The <ul> element to update
 * @param {string} entry - The operation string to add
 */
export function addEntry(historyListEl, entry) {
    const li = document.createElement('li');
    li.textContent = entry;
    historyListEl.prepend(li);
    saveToHistory(entry);
}

/**
 * Clears the calculator history from both the UI and localStorage
 * 
 * @param {HTMLElement|null} historyListEl - Optional <ul> element to clear
 */
export function clearHistory(historyListEl) {
    localStorage.removeItem('calcHistory');
    if(historyListEl){
        historyListEl.innerHTML = '';
    }
}
