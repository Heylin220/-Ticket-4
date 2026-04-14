function shippingRules() {
  let weight = parseFloat(document.getElementById("weight").value);
  let international = document.getElementById("international").value === "true";
  let urgent = document.getElementById("urgent").value === "true";

  let extraCost = weight > 10;
  let type = "Standard";

  if (international) type = "International";
  if (urgent) type = "Priority";

  document.getElementById("res4").textContent =
    "Tipo: " + type + " | Extra: " + extraCost;
    function calcDiscount() {
  try {
    let amount = parseFloat(document.getElementById("amount").value);
    let coupon = document.getElementById("coupon").value === "true";

    if (isNaN(amount)) throw "Monto inválido";

    let discount = 0;

    if (amount > 100) {
      discount = 0.2;
    } else if (amount > 50) {
      discount = 0.1;
    }

    if (coupon) {
      discount += 0.05;
    }

    let finalPrice = amount - (amount * discount);

    document.getElementById("res3").textContent =
      "Final: $" + finalPrice.toFixed(2);

  } catch (error) {
    document.getElementById("res3").textContent = "Error: " + error;
  }
}
}