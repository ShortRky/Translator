document.addEventListener('DOMContentLoaded', () => {
    const rowsInput = document.getElementById('rows');
    const generateBtn = document.getElementById('generateBtn');
    const triangleContainer = document.getElementById('triangle');

    function generatePascalTriangle(numRows) {
        const triangle = [];
        
        for (let i = 0; i < numRows; i++) {
            const row = [];
            for (let j = 0; j <= i; j++) {
                if (j === 0 || j === i) {
                    row.push(1);
                } else {
                    row.push(triangle[i - 1][j - 1] + triangle[i - 1][j]);
                }
            }
            triangle.push(row);
        }
        
        return triangle;
    }

    function displayTriangle(triangle) {
        triangleContainer.innerHTML = '';
        
        triangle.forEach((row, rowIndex) => {
            const rowElement = document.createElement('div');
            rowElement.className = 'row';
            
            row.forEach((num, colIndex) => {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.textContent = num;
                cell.style.setProperty('--delay', (rowIndex + colIndex));
                rowElement.appendChild(cell);
            });
            
            triangleContainer.appendChild(rowElement);
        });
    }

    function generateTriangle() {
        const numRows = parseInt(rowsInput.value) || 7;
        if (numRows < 1 || numRows > 15) {
            alert('Please enter a number between 1 and 15');
            return;
        }
        const triangle = generatePascalTriangle(numRows);
        displayTriangle(triangle);
    }

    generateBtn.addEventListener('click', generateTriangle);
    rowsInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateTriangle();
        }
    });

    // Generate initial triangle
    generateTriangle();
});
