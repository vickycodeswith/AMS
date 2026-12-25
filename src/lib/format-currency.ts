export function formatCurrency(
  amount: number | string | { toString(): string },
  currency = "INR",
): string {
  const num = Number(amount.toString());

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}
