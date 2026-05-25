const result = document.getElementById("result");
const plusButton = document.getElementById("plusButton");
const minusButton = document.getElementById("minusButton");
const message = document.getElementById("message");

let count = 0;

function updateCounter() {
    result.textContent = count;

    result.classList.remove("result-positive", "result-negative", "result-zero");

    if (count > 0) {
        result.classList.add("result-positive");
    } else if (count < 0) {
        result.classList.add("result-negative");
    } else {
        result.classList.add("result-zero");
    }

    plusButton.disabled = count === 10;
    minusButton.disabled = count === -10;

    if (count === 10 || count === -10) {
        message.textContent = "вы достигли экстремального значения";
    } else {
        message.textContent = "";
    }
}

plusButton.addEventListener("click", function () {
    if (count < 10) {
        count += 1;
        updateCounter();
    }
});

minusButton.addEventListener("click", function () {
    if (count > -10) {
        count -= 1;
        updateCounter();
    }
});

updateCounter();
