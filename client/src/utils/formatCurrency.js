export function formatCurrency(value) {
  return new Intl.NumberFormat('en-BD').format(Number(value || 0));
}
