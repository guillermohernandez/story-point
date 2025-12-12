const select = document.querySelector(".form-select");
const outputElement = document.getElementById("estimatedAmount"); // where you want to display it

select.addEventListener("change", function () {
  outputElement.textContent = this.value;
});

export default pointEstimation;
