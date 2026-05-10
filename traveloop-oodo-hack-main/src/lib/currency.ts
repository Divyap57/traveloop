// Currency helpers — Traveloop displays prices in Indian Rupees.
export const CURRENCY_SYMBOL = "₹";

export function formatRs(amount: number, opts?: { compact?: boolean }): string {
  if (!Number.isFinite(amount)) return `${CURRENCY_SYMBOL}0`;
  if (opts?.compact && Math.abs(amount) >= 1000) {
    return `${CURRENCY_SYMBOL}${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(amount / 1000)}k`;
  }
  return `${CURRENCY_SYMBOL}${new Intl.NumberFormat("en-IN").format(Math.round(amount))}`;
}
