// free signals: https://194-242-56-10.sslip.io/m/gh
// Display the journal scalar; retired range columns are intentionally ignored.
export function excursionText(trade, field, digits = 2) {
  return Number.isFinite(trade[field]) ? `${trade[field].toFixed(digits)}%` : null;
}
