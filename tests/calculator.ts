export function calculateDiscount(price: number, percentage: number): number {
  // Deliberate logic bug: subtracting raw percentage instead of percentage of price
  return price - percentage;
}
