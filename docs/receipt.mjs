// Same accepted amount formats as the Python CLI. The demo never uploads a file.
export function parseAmount(value) {
  if (typeof value !== "string") return null;
  const match = /^(?:(?:USD|AED|\$)\s*)?(-?(?:[0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)(?:\.[0-9]{1,2})?)$/i.exec(
    value.trim(),
  );
  if (!match) return null;
  const parsed = Number(match[1].replaceAll(",", ""));
  return Number.isFinite(parsed) ? parsed : null;
}
function setup() {
  const choice = document.querySelector("#receipt-example");
  function update() {
    const raw = choice.value;
    const amount = parseAmount(raw);
    document.querySelector("#raw-amount").textContent = raw;
    document.querySelector("#normalized").textContent = '"amount": ' + JSON.stringify(amount);
    document.querySelector("#why-amount").textContent =
      amount === null
        ? "The digit is unreadable. A null value leaves the total open for review."
        : amount === 0
          ? "The total is legible. Zero is a valid amount and stays zero."
          : "The parser removes the currency prefix and keeps the number.";
  }
  document.querySelector("#choose-total").hidden = false;
  choice.addEventListener("change", update);
  update();
}
if (typeof document !== "undefined") setup();
