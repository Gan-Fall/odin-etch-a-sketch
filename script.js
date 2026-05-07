const gridContainer = document.querySelector("#grid");
const resizeButton = document.querySelector("#resizer button");
const darkRGB = [0, 0, 0];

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
        let newColor = rgbToCSS(getRandomRGB());
        gridBox.style.backgroundColor = newColor;
        // Save first rgb value as a class
        gridBox.classList.add(newColor);
        // Second class will tell us which darkening step we're on
        gridBox.classList.add("t1");
        return
    } else {
        // In case something goes wrong and we don't have a color and step class
        if (!gridBox.classList[1] && !gridBox.classList[2]){
            // Set background color to blank
            gridBox.style.backgroundColor = "";
            // Remove every class except gridBox
            gridBox.classList.forEach(boxClass => {
                if (boxClass !== "gridBox") gridBox.classList.remove(boxClass)
            });
            return
        }

        // We need to know original rgb color, for why see tests at the end of
        // this file
        let originalColor = gridBox.classList[1];
        // The step we're on is just the number after the letter t in the last class
        let step = +gridBox.classList[2].slice(1);

        // Stop if we're at t10+
        if (step <= 10) {
            gridBox.style.backgroundColor =
                // at t1 we'll interpolate 10%, then 20% at t2 and so on till t10 where
                // we full interpolate to black
                rgbToCSS(interpolateColors(CSSTorgb(originalColor), darkRGB, step/10));
            gridBox.classList.remove(gridBox.classList[2]);
            gridBox.classList.add("t" + (step + 1));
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
    return 'rgb(' + rgb.join(',') + ')'
}

// Format our rgb css string into an rgb object
function CSSTorgb( rgbStr ) {
    let splitStr = rgbStr.split(",");
    let firstElement = splitStr[0].slice(4);
    let lastElement = splitStr[2].slice(0, -1);
    let result = [];
    result.push(+firstElement);
    result.push(+splitStr[1]);
    result.push(+lastElement);
    return result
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

/* Test functions
// Proves that if interpolate by 10% then 20% then 30%, it will reach black
// in less than 10 steps
function recursiveInterpolateA(colorA, colorB, t) {
    if (t >= 1.1) return
    let result = interpolateColors(colorA, colorB, t);
    console.log(result);
    recursiveInterpolateA(result, darkRGB, t + 0.1);
}

// Proves that inversely, only darkening by 10% every step will take
// more than 10 to reach black
function recursiveInterpolateB(colorA, colorB, t) {
    if (colorA.filter(x => !x).length === 3) return
    let result = interpolateColors(colorA, colorB, t);
    console.log(result);
    recursiveInterpolateB(result, darkRGB, 0.1);
}

// Proves we need to keep track of the original RGB value and darken it
// by progressive 10% every step
function recursiveInterpolateC(colorA, colorB, t) {
    if (t >= 1) return
    let result = interpolateColors(colorA, colorB, t);
    console.log(t);
    console.log(result);
    recursiveInterpolateC(colorA, darkRGB, t + 0.1);
}
recursiveInterpolateA([255, 255, 255], darkRGB, 0);
recursiveInterpolateB([255, 255, 255], darkRGB, 0.1);
recursiveInterpolateC([255, 255, 255], darkRGB, 0);
*/
