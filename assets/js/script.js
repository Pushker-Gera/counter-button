let counter = 0;
const counterDisplay = document.getElementById('counter');
const prevValues = document.getElementById('previous-values');

function addOne() {
    counter += 1;
    counterDisplay.textContent = counter;
}

function save() {
    if (counter == 0) {
       return;
     }

    if (prevValues.textContent === "Previous values:") {
        prevValues.textContent += " " + counter;
    } else {
        prevValues.textContent += ", " + counter;
    }

    counter = 0;
    counterDisplay.textContent = counter;
}

function reset() {
    counter = 0;
    counterDisplay.textContent = counter;
    prevValues.textContent = "Previous values:";
}