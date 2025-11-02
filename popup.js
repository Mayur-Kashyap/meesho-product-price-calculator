alert("JS is running!"); // confirms JS is loaded

document.addEventListener('DOMContentLoaded', () => {
  const costInput = document.getElementById('cost');
  const sellingInput = document.getElementById('selling');
  const deliveryInput = document.getElementById('delivery');
  const adsInput = document.getElementById('ads');
  const result = document.getElementById('result');
  const button = document.getElementById('calculate');

  

  button.addEventListener('click', () => {
    // Convert input values to numbers
    const cost = parseFloat(costInput.value) || 0;
    const selling = parseFloat(sellingInput.value) || 0;
    const delivery = parseFloat(deliveryInput.value) || 0;
    const ads = parseFloat(adsInput.value) || 0;

    // Calculate profit
    const profit = selling - (cost + delivery + ads);

    // Show result
    result.textContent = `Profit: ₹${profit.toFixed(2)}`;

       // Update the chart with the new values
    updateChart(cost, delivery, profit); // Update pie chart

    // Optional: save last calculation
    chrome.storage.local.set({ lastProfit: profit });

    console.log({ cost, selling, delivery, profit }); // for debugging
  });
});