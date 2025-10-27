
export function newPrice(originalPrice, discount) {
  return originalPrice - (originalPrice * discount);
}

export function amountSaved(originalPrice, discount) {
  return originalPrice * discount;
}

export function priceDifference(originalPrice, discount) {
  return originalPrice - newPrice(originalPrice, discount);
}
