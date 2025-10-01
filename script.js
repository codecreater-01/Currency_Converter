
async function convertCurrency() {
  const amountInput = document.getElementById("amount").value;
  const fromCurrency = document.getElementById("fromCurrency").value;
  const toCurrency = document.getElementById("toCurrency").value;
  const resultDisplay = document.getElementById("result");

  const amount = parseFloat(amountInput);

  if (!amount || amount <= 0) {
    resultDisplay.innerText = "Please enter a valid amount.";
    return;
  }
  const apiUrl = `https://v6.exchangerate-api.com/v6/ee21544c810a5f5e57b6b465/latest/${fromCurrency}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.result !== "success") {
      resultDisplay.innerText = "Failed to fetch exchange rates.";
      return;
    }
    const rate = data.conversion_rates[toCurrency];
    if (!rate) {
      resultDisplay.innerText = `Conversion for ${toCurrency} not available.`;
      return;
    }
    const converted = (amount * rate).toFixed(2);
    resultDisplay.innerText =
      `${amount} ${fromCurrency} = ${converted} ${toCurrency}\n` +
      `(1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency})`;

  } catch (error) {
    console.error("Error:", error);
    resultDisplay.innerText = "Network error. Please try again.";
  }
}
