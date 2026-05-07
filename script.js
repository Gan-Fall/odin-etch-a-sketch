const darkRGB = [0, 0, 0];
const gridContainer = document.querySelector("#grid");
const resizeButton = document.querySelector("#resizer button");
let coloredBoxes = [];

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
        let color = getRandomRGB();
        let colorString = rgbToCSS(color);
        gridBox.style.backgroundColor = color;
        coloredBoxes.push([gridBox, color, colorString, 0]);
        return
    }

    for (item of coloredBoxes) {
        if (item[0] === gridBox && item[2] === gridBox.style.backgroundColor) {
            switch (item[3]) {
                case 0:
                    let color0 = interpolateColors(item[1], darkRGB, 0.1);
                    let color0String = rgbToCSS(color0);
                    gridBox.style.backgroundColor = color0String;
                    item[0] = gridBox;
                    item[1] = color0;
                    item[2] = color0String;
                    item[3] = 1;
                    break;
                case 1:
                    let color1 = interpolateColors(item[1], darkRGB, 0.2);
                    let color1String = rgbToCSS(color1);
                    gridBox.style.backgroundColor = color1String;
                    item[0] = gridBox;
                    item[1] = color1;
                    item[2] = color1String;
                    item[3] = 2;
                    break;
                case 2:
                    let color2 = interpolateColors(item[1], darkRGB, 0.3);
                    let color2String = rgbToCSS(color2);
                    gridBox.style.backgroundColor = color2String;
                    item[0] = gridBox;
                    item[1] = color2;
                    item[2] = color2String;
                    item[3] = 3;
                    break;
                case 3:
                    let color3 = interpolateColors(item[1], darkRGB, 0.4);
                    let color3String = rgbToCSS(color3);
                    gridBox.style.backgroundColor = color3String;
                    item[0] = gridBox;
                    item[1] = color3;
                    item[2] = color3String;
                    item[3] = 4;
                    break;
                case 4:
                    let color4 = interpolateColors(item[1], darkRGB, 0.5);
                    let color4String = rgbToCSS(color4);
                    gridBox.style.backgroundColor = color4String;
                    item[0] = gridBox;
                    item[1] = color4;
                    item[2] = color4String;
                    item[3] = 5;
                    break;
                case 5:
                    let color5 = interpolateColors(item[1], darkRGB, 0.6);
                    let color5String = rgbToCSS(color5);
                    gridBox.style.backgroundColor = color5String;
                    item[0] = gridBox;
                    item[1] = color5;
                    item[2] = color5String;
                    item[3] = 6;
                    break;
                case 6:
                    let color6 = interpolateColors(item[1], darkRGB, 0.7);
                    let color6String = rgbToCSS(color6);
                    gridBox.style.backgroundColor = color6String;
                    item[0] = gridBox;
                    item[1] = color6;
                    item[2] = color6String;
                    item[3] = 7;
                    break;
                case 7:
                    let color7 = interpolateColors(item[1], darkRGB, 0.8);
                    let color7String = rgbToCSS(color7);
                    gridBox.style.backgroundColor = color7String;
                    item[0] = gridBox;
                    item[1] = color7;
                    item[2] = color7String;
                    item[3] = 8;
                    break;
                case 8:
                    let color8 = interpolateColors(item[1], darkRGB, 0.9);
                    let color8String = rgbToCSS(color8);
                    gridBox.style.backgroundColor = color8String;
                    item[0] = gridBox;
                    item[1] = color8;
                    item[2] = color8String;
                    item[3] = 9;
                    break;
                case 9:
                    let color9 = interpolateColors(item[1], darkRGB, 1);
                    let color9String = rgbToCSS(color9);
                    gridBox.style.backgroundColor = color9String;
                    item[0] = gridBox;
                    item[1] = color9;
                    item[2] = color9String;
                    item[3] = 10;
                    break;
            }
        }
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

// source for this function is
// https://stackoverflow.com/questions/1527803/generating-random-whole-numbers-in-javascript-in-a-specific-range
// which in turn got it from
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Format our rgb object into a css string
function rgbToCSS( rgb ) {
    // source https://stackoverflow.com/questions/14323082/why-doesnt-backgroundcolor-rgba-b-c-work
    return 'rgb(' + rgb.join(',') + ')'
}

function interpolateColors(colorA, colorB, t) {
    // Source for this algorithm. Simply converted it from python to JS.
    // https://stackoverflow.com/questions/60402063/how-can-i-darken-lighten-a-rgb-color
    let result = [];
    for (let i = 0; i < colorA.length; i++) {
        let x = colorA[i];
        let y = colorB[i];
        result.push(Math.floor(x + (y - x) * t));
    }

    return result
}
