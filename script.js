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
        gridBox.style.backgroundColor = "#000000";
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

