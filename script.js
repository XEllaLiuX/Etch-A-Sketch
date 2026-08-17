const container = document.querySelector('.container');
let gridSize = 16; // Default grid size

// Create initial grid
function createGrid(size) {
    // Clear existing grid
    container.innerHTML = '';
    
    // Calculate square size
    const squareSize = 960 / size;
    
    // Create new grid
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.className = 'square';
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        
        // Hover effect
        square.addEventListener('mouseenter', () => {
            square.classList.add('hovered');
        });
        
        container.appendChild(square);
    }
}

// Function to get new grid size from user
function getNewGridSize() {
    let input;
    do {
        input = prompt('Enter the number of squares per side (1-100):');
        
        // User clicked cancel
        if (input === null) {
            return null;
        }
        
        // Convert to number
        input = Number(input);
        
        // Validate input
        if (isNaN(input) || input < 1 || input > 100) {
            alert('Please enter a valid number between 1 and 100!');
        }
    } while (isNaN(input) || input < 1 || input > 100);
    
    return input;
}

// Button click handler
const newGridBtn = document.getElementById('newGridBtn');
newGridBtn.addEventListener('click', () => {
    const newSize = getNewGridSize();
    if (newSize !== null) {
        gridSize = newSize;
        createGrid(gridSize);
    }
});

// Create initial grid
createGrid(gridSize);