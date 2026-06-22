const area = document.querySelector("#area");
const areaValue = document.querySelector("#areaValue");
const repairType = document.querySelector("#repairType");
const extras = [...document.querySelectorAll("[data-extra]")];
const total = document.querySelector("#total");
const duration = document.querySelector("#duration");

const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

function updateEstimate() {
  const meters = Number(area.value);
  const pricePerMeter = Number(repairType.value);
  const extraSum = extras
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + Number(item.value), 0);
  const estimate = Math.round((meters * pricePerMeter + extraSum) / 10000) * 10000;
  const weeks = meters < 45 ? "4–6 недель" : meters < 85 ? "6–8 недель" : "9–12 недель";

  areaValue.textContent = `${meters} м²`;
  total.textContent = money.format(estimate);
  duration.textContent = `Срок: ${weeks}`;
}

[area, repairType, ...extras].forEach((control) => {
  control.addEventListener("input", updateEstimate);
  control.addEventListener("change", updateEstimate);
});

updateEstimate();
