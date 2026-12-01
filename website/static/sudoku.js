const cells = document.querySelectorAll('.grid-item'); // r:nodelist & finds all classes named grid-item
const nums = document.querySelectorAll('.np-number-item')

let selectedCell = null; // stores cell clicked
let selectedNumber = null; // stores number chosen

const incorrectCellColour = "rgba(204, 36, 29, 0.7)" 
const originalCellColour = "rgba(168, 153, 132, 0.8)"

const rows = {
    0: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    1: [9, 10, 11, 12, 13, 14, 15, 16, 17],
    2: [18, 19, 20, 21, 22, 23, 24, 25, 26],
    3: [27, 28, 29, 30, 31, 32, 33, 34, 35],
    4: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    5: [45, 46, 47, 48, 49, 50, 51, 52, 53],
    6: [54, 55, 56, 57, 58, 59, 60, 61, 62],
    7: [63, 64, 65, 66, 67, 68, 69, 70, 71],
    8: [72, 73, 74, 75, 76, 77, 78, 79, 80]
};

const columns = {
    0: [0, 9, 18, 27, 36, 45, 54, 63, 72],
    1: [1, 10, 19, 28, 37, 46, 55, 64, 73],
    2: [2, 11, 20, 29, 38, 47, 56, 65, 74],
    3: [3, 12, 21, 30, 39, 48, 57, 66, 75],
    4: [4, 13, 22, 31, 40, 49, 58, 67, 76],
    5: [5, 14, 23, 32, 41, 50, 59, 68, 77],
    6: [6, 15, 24, 33, 42, 51, 60, 69, 78],
    7: [7, 16, 25, 34, 43, 52, 61, 70, 79],
    8: [8, 17, 26, 35, 44, 53, 62, 71, 80]
};


const blocks = {
    0: [0, 1, 2, 9, 10, 11, 18, 19, 20],
    1: [3, 4, 5, 12, 13, 14,21, 22, 23],
    2: [6, 7, 8, 15, 16, 17, 24, 25, 26],
    3: [27, 28, 29, 36, 37, 38, 45, 46, 47],
    4: [30, 31, 32, 39, 40, 41, 48, 49, 50],
    5: [33, 34, 35, 42, 43, 44, 51, 52, 53],
    6: [54, 55, 56, 63, 64, 65, 72, 73, 74],
    7: [57, 58, 59, 66, 67, 68, 75, 76, 77],
    8: [60, 61, 62, 69, 70, 71, 78, 79, 80]
}


function HighlightClick(event){
    console.log(event.target);

    // will reset all back to original colour - check performance
    cells.forEach(cell => {
        if (!cell.classList.contains("incorrect-cell") &&
            !cell.classList.contains("original")) {
            cell.style.backgroundColor = '';
        }
    });


    const index = Array.from(cells).indexOf(event.target); // converts nodelist cells to array, and gets index

    const row = Math.floor(index / 9);
    const col = index % 9;
    const blockIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3);

    const rowCells = rows[row]; // array of the cells indices that should be highlighted
    const colCells = columns[col];
    const blockCells = blocks[blockIndex];

    rowCells.forEach(i => {
        if (!cells[i].classList.contains("incorrect-cell") &&
            !cells[i].classList.contains("original")) {
            cells[i].style.backgroundColor = "#D5D0C5";
        }
    });

    colCells.forEach(i => {
        if (!cells[i].classList.contains("incorrect-cell") &&
            !cells[i].classList.contains("original")) {
            cells[i].style.backgroundColor = "#D5D0C5";
        }
    });

    blockCells.forEach(i => {
        if (!cells[i].classList.contains("incorrect-cell") &&
            !cells[i].classList.contains("original")) {
            cells[i].style.backgroundColor = "#D5D0C5";
        }
    });

    if (!event.target.classList.contains("incorrect-cell") &&
        !event.target.classList.contains("original")) {
        event.target.style.backgroundColor = "#d79921";
    }
}

function addNumber(event){
    const number_clicked = Array.from(nums).indexOf(event.target) + 1;
    console.log(number_clicked);
}

cells.forEach( cell => {
    cell.addEventListener("click", function() {
        selectedCell = cell
    });
})

nums.forEach( button => {
    button.addEventListener("click", function() {
        selectedNumber = button.dataset.number;

        if (selectedCell != null && !selectedCell.classList.contains("original")){
            selectedCell.textContent = selectedNumber;

            const row = selectedCell.dataset.row;
            const col = selectedCell.dataset.col;

            const move = `${row}-${col}-${selectedNumber}`;

            fetch('/move', {
                method: 'POST',
                headers: {'Content-Type': 'text/plain'},
                body: move
            })

        .then( response => {console.log("HTTP status:", response.status); return response.text()})
        .then(result => {

            if (result === "correct") {
                console.log("Move was a success");


            } else {
                console.log("Move was unsuccessful");
                selectedCell.style.backgroundColor = '';
                selectedCell.classList.add("incorrect-cell"); // eventually do more
            }
            
        });
        
        };
    });
});





cells.forEach(cell => {
    cell.addEventListener('click', HighlightClick);
});

nums.forEach(cell => {
    cell.addEventListener('click', addNumber);
});


