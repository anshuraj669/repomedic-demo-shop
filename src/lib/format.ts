/** Formats an amount in cents for display, e.g. 1850 -> "$18.50". */
export function formatCurrency(amountCents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amountCents / 100);
}
