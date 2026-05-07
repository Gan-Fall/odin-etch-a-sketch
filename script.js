const gridContainer = document.querySelector("#grid");

function createGrid( size ) {
    for (let i = 0; i < size; i++) {
        const gridRow = document.createElement("div");
        gridRow.classList.add("gridRow");

        for (let j = 0; j < size; j++) {
            const gridBox = document.createElement("div");
            gridBox.classList.add("gridBox");
            gridRow.appendChild(gridBox);
        }

        gridContainer.appendChild(gridRow);
    }
}

createGrid(16);
