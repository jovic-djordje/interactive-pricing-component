const slider = document.querySelector("#myRange");
const price = document.querySelector(".price");
const views = document.querySelector(".views");
const checkBox = document.querySelector("#check");

const updatePrice = () => {
  const x = slider.value;
  const color = `linear-gradient(
    to right,
    rgb(165, 243, 235) ${x}%,
    rgb(234, 238, 251) ${x}%
  )`;

  slider.style.background = color;

  if (x >= 80) {
    price.innerHTML = "$36.00";
    views.innerHTML = "1M pageviews";
  } else if (x >= 60) {
    price.innerHTML = "$24.00";
    views.innerHTML = "500k pageviews";
  } else if (x >= 40) {
    price.innerHTML = "$16.00";
    views.innerHTML = "100K pageviews";
  } else if (x >= 20) {
    price.innerHTML = "$12.00";
    views.innerHTML = "50K pageviews ";
  } else {
    price.innerHTML = "$8.00";
    views.innerHTML = "10K pageviews";
  }

  if (checkBox.checked) {
    const currentPrice = parseInt(price.innerHTML.replace("$", ""));
    price.innerHTML = `$${(currentPrice * 0.75).toFixed(2)}`;
  }
};

slider.oninput = updatePrice;

checkBox.addEventListener("change", function () {
  updatePrice();
});
