const gridContainer = document.querySelector("#grid");
const resizeButton = document.querySelector("#resizer button");

function createGrid( size ) {
    for (let i = 0; i < size; i++) {
        const gridRow = document.createElement("div");
        gridRow.classList.add("gridRow");

        for (let j = 0; j < size; j++) {
            const gridBox = document.createElement("div");
            gridBox.classList.add("gridBox");

            gridBox.addEventListener("mouseover", mouseOverGridBox);

            gridRow.appendChild(gridBox);
        }

        gridContainer.appendChild(gridRow);
    }
}

function deleteGrid() {
    const gridRows = document.querySelectorAll(".gridRow");

    gridRows.forEach(row => {
        gridContainer.removeChild(row);
    });
}

function mouseOverGridBox( e ) {
    const gridBox = e.target;
    if (!gridBox.style.backgroundColor) {
        gridBox.style.backgroundColor = rgbToCSS(getRandomRGB());
    }
}

createGrid(16);

resizeButton.addEventListener("click", (e) => {
    let userInput = +prompt("Please enter a new grid size (<= 100)");

    if (userInput && userInput <= 100) {
        deleteGrid();
        createGrid(userInput);
    } else {
        alert("Invalid input");
    }
});

// RGB for the purposes of this script is an abstract data type:
// an array of 3 (0-255) values
function getRandomRGB() {
    let result = [getRandomInt(0, 255),
        getRandomInt(0, 255), 
        getRandomInt(0, 255)];

    //If our random rgb is [0, 0, 0] try again
    if (!result.filter(x => x !== 0).length) {
        return getRandomRGB()
    }

    return result;
}

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Format our rgb object into a css string
function rgbToCSS( rgb ) {
    return 'rgb(' + rgb.join(',') + ')'
}
