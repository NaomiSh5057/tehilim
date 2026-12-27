let count = 0;

const countDisplay = document.getElementById("count");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");
const resetButton = document.getElementById("reset");

function updateCount() {
  countDisplay.textContent = count;
}

plusButton.addEventListener("click", () => {
  count++;
  updateCount();
});

minusButton.addEventListener("click", () => {
  count--;
  updateCount();
});

resetButton.addEventListener("click", () => {
  count = 0;
  updateCount();
});