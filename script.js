class Pic9App {
    constructor() {
        this.dictionary = new Map();
        this.reverseDictionary = new Map();
        this.inputElement = document.getElementById('input-text');
        this.outputElement = document.getElementById('output-text');
        this.gridCells = document.querySelectorAll('.cell');
        this.currentSymbolElement = document.getElementById('current-symbol');
        
        this.loadDictionary();
        this.setupEventListeners();
        this.createLegend();
    }
    
    loadDictionary() {
        const dictionaryData = [
            ['a', '010111101'],
            ['b', '100110110'],
            ['c', '111100111'],
            ['d', '001011011'],
            ['e', '111110111'],
            ['f', '111110100'],
            ['g', '011011001'],
            ['h', '101111101'],
            ['i', '111010111'],
            ['j', '001001111'],
            ['k', '101110101'],
            ['l', '100100111'],
            ['m', '101111111'],
            ['n', '100111111'],
            ['o', '111101111'],
            ['p', '110110100'],
            ['q', '110110001'],
            ['r', '110100100'],
            ['s', '011010110'],
            ['t', '111010010'],
            ['u', '101101111'],
            ['v', '101101010'],
            ['w', '111111101'],
            ['x', '101010101'],
            ['y', '101010010'],
            ['z', '110010011'],
            ['0', '000010000'],
            ['1', '110010010'],
            ['2', '110010110'],
            ['3', '111011111'],
            ['4', '101011001'],
            ['5', '011110111'],
            ['6', '100110111'],
            ['7', '111010100'],
            ['8', '110110110'],
            ['9', '011011011'],
            [' ', '000000000'],
            ['.', '000000010'],
            ['?', '011100010'],
            ['!', '010010010'],
            [',', '000000101'],
            ['@', '111010101'],
            ['$', '011010011'],
            ['%', '100010001'],
            ["'", '001000000'],
            ['+', '010111010'],
            ['-', '000111000'],
            ['=', '000111111'],
            ['>', '100011001'],
            ['<', '001110100'],
            ['i love you', '000001000'],
            ['where are you?', '000100100'],
            ['how are you?', '001000100'],
            ['thank you', '000101000'],
            ["you're welcome", '001001000']
        ];
        
        dictionaryData.forEach(([symbol, binrep]) => {
            this.dictionary.set(symbol, binrep);
            this.reverseDictionary.set(binrep, symbol);
        });
        
        console.log('Dictionary loaded:', this.dictionary.size, 'entries');
    }
    
    setupEventListeners() {
        this.inputElement.addEventListener('input', () => {
            this.processInput();
        });
        
        this.outputElement.addEventListener('mouseup', () => {
            this.handleOutputSelection();
        });
        
        this.outputElement.addEventListener('keyup', () => {
            this.handleOutputSelection();
        });
    }
    
    processInput() {
        const input = this.inputElement.value;
        if (!input.trim()) {
            this.outputElement.value = '';
            this.clearGrid();
            return;
        }
        
        if (this.isReadMode(input)) {
            this.decodeInput(input);
        } else {
            this.encodeInput(input);
        }
    }
    
    isReadMode(input) {
        const lines = input.trim().split('\n');
        return lines.every(line => {
            const trimmed = line.trim();
            return trimmed === '' || /^[01]{9}$/.test(trimmed);
        });
    }
    
    encodeInput(input) {
        const output = [];
        let inputLower = input.toLowerCase();
        let i = 0;
        
        // Get all phrases sorted by length (longest first) to match longer phrases first
        const phrases = [...this.dictionary.keys()].filter(key => key.length > 1).sort((a, b) => b.length - a.length);
        
        while (i < inputLower.length) {
            let matched = false;
            
            // Check for phrase matches first
            for (const phrase of phrases) {
                if (inputLower.substring(i, i + phrase.length) === phrase) {
                    output.push(this.dictionary.get(phrase));
                    i += phrase.length;
                    matched = true;
                    break;
                }
            }
            
            // If no phrase matched, try single character
            if (!matched) {
                const char = inputLower[i];
                if (this.dictionary.has(char)) {
                    output.push(this.dictionary.get(char));
                } else {
                    output.push('?????????'); // Unknown character
                }
                i++;
            }
        }
        
        this.outputElement.value = output.join('\n');
    }
    
    decodeInput(input) {
        const lines = input.trim().split('\n');
        const output = [];
        
        for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed === '') continue;
            
            if (this.reverseDictionary.has(trimmed)) {
                output.push(this.reverseDictionary.get(trimmed));
            } else {
                output.push('?'); // Unknown binary
            }
        }
        
        this.outputElement.value = output.join('');
    }
    
    handleOutputSelection() {
        const selection = window.getSelection();
        const selectedText = selection.toString().trim();
        
        if (selectedText && /^[01]{9}$/.test(selectedText)) {
            this.updateGrid(selectedText);
            const symbol = this.reverseDictionary.get(selectedText);
            this.currentSymbolElement.textContent = `Current symbol: ${symbol || '?'}`;
        } else {
            const textarea = this.outputElement;
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            
            if (start === end) return;
            
            const lines = textarea.value.split('\n');
            let currentPos = 0;
            
            for (const line of lines) {
                const lineStart = currentPos;
                const lineEnd = currentPos + line.length;
                
                if (start >= lineStart && start <= lineEnd) {
                    const trimmedLine = line.trim();
                    if (/^[01]{9}$/.test(trimmedLine)) {
                        this.updateGrid(trimmedLine);
                        const symbol = this.reverseDictionary.get(trimmedLine);
                        this.currentSymbolElement.textContent = `Current symbol: ${symbol || '?'}`;
                        return;
                    }
                    break;
                }
                
                currentPos = lineEnd + 1; // +1 for newline
            }
        }
    }
    
    updateGrid(binaryString) {
        for (let i = 0; i < 9; i++) {
            const cell = this.gridCells[i];
            const bit = binaryString[i];
            cell.className = 'cell ' + (bit === '1' ? 'black' : 'white');
        }
    }
    
    clearGrid() {
        this.gridCells.forEach(cell => {
            cell.className = 'cell';
        });
        this.currentSymbolElement.textContent = 'Current symbol: -';
    }
    
    createLegend() {
        const legendGrid = document.getElementById('legend-grid');
        
        // Sort dictionary entries for better display
        const sortedEntries = [...this.dictionary.entries()].sort((a, b) => {
            const [symbolA] = a;
            const [symbolB] = b;
            
            const isLetterA = /^[a-z]$/.test(symbolA);
            const isLetterB = /^[a-z]$/.test(symbolB);
            const isNumA = /^\d$/.test(symbolA);
            const isNumB = /^\d$/.test(symbolB);
            const isSpaceA = symbolA === ' ';
            const isSpaceB = symbolB === ' ';
            const isPhraseA = symbolA.length > 1 && symbolA !== ' ';
            const isPhraseB = symbolB.length > 1 && symbolB !== ' ';
            const isPunctA = !isLetterA && !isNumA && !isSpaceA && !isPhraseA;
            const isPunctB = !isLetterB && !isNumB && !isSpaceB && !isPhraseB;
            
            // Order: letters, numbers, space, punctuation, phrases
            if (isLetterA && !isLetterB) return -1;
            if (!isLetterA && isLetterB) return 1;
            
            if (isNumA && !isNumB) return -1;
            if (!isNumA && isNumB) return 1;
            
            if (isSpaceA && !isSpaceB) return -1;
            if (!isSpaceA && isSpaceB) return 1;
            
            if (isPunctA && !isPunctB) return -1;
            if (!isPunctA && isPunctB) return 1;
            
            if (isPhraseA && !isPhraseB) return 1;
            if (!isPhraseA && isPhraseB) return -1;
            
            return symbolA.localeCompare(symbolB);
        });
        
        sortedEntries.forEach(([symbol, binary]) => {
            const legendItem = document.createElement('div');
            legendItem.className = 'legend-item';
            
            const symbolDiv = document.createElement('div');
            symbolDiv.className = 'legend-symbol' + (symbol === ' ' ? ' space' : '');
            if (symbol !== ' ') {
                symbolDiv.textContent = symbol;
            }
            
            const binaryDiv = document.createElement('div');
            binaryDiv.className = 'legend-binary';
            binaryDiv.textContent = binary;
            
            legendItem.appendChild(symbolDiv);
            legendItem.appendChild(binaryDiv);
            
            // Make legend item clickable
            legendItem.addEventListener('click', () => {
                this.updateGrid(binary);
                this.currentSymbolElement.textContent = `Current symbol: ${symbol === ' ' ? 'space' : symbol}`;
            });
            
            legendGrid.appendChild(legendItem);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Pic9App();
});