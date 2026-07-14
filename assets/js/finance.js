function calcPayment() {
  const price = +document.getElementById("loanPrice").value,
    down = +document.getElementById("downPayment").value || 0,
    rate = (+document.getElementById("interestRate").value || 0) / 100 / 12,
    term = +document.getElementById("loanTerm").value;
  const out = document.getElementById("paymentResult");
  if (!price || !term)
    return (out.textContent = "Enter a price and loan term.");
  const principal = price - down;
  if (principal <= 0)
    return (out.textContent = "Down payment must be lower than the price.");
  const monthly = rate
    ? (principal * (rate * Math.pow(1 + rate, term))) /
      (Math.pow(1 + rate, term) - 1)
    : principal / term;
  out.innerHTML = `Estimated payment: <strong>${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(monthly)}/month</strong><br><small>Estimate only; taxes, fees and lender terms are not included.</small>`;
}
function initFinanceQuery() {
  const q = new URLSearchParams(location.search);
  if (q.get("price"))
    document.getElementById("loanPrice").value = q.get("price");
  if (q.get("vehicle"))
    document.getElementById("financeVehicle").value = q.get("vehicle");
}
document.addEventListener("DOMContentLoaded", () =>
  setTimeout(initFinanceQuery, 0),
);
