function calculateSalesTax(amount) {
  return amount * 0.15;
}

function applyDiscount(amount) {
  return amount * 0.90;
}

function calculateTotal(baseAmount) {
  const tax = baseAmount * 0.15;
  const discount = baseAmount * 0.10;
  return baseAmount + tax - discount;
}
