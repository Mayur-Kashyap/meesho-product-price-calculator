// chart.js — animated pie chart with clean borders

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("profitChart");
  const ctx = canvas.getContext("2d");

  let currentValues = [100, 50, 50];
  let currentColors = ["#ff6f61", "#ffcc00", "#4caf50"];

  // Initial draw
  drawPieChart(ctx, currentValues, currentColors, 1);

  // This is called from popup.js after calculation
  window.updateChart = function (cost, delivery, profit) {
    const newValues = [cost, delivery, profit];
    animateTransition(ctx, currentValues, newValues, currentColors);
    currentValues = newValues;
  };
});

// 🥧 Draw Pie Chart (with inner slice borders and outer border)
function drawPieChart(ctx, values, colors, progress = 1) {
  const total = values.reduce((a, b) => a + b, 0);
  const centerX = ctx.canvas.width / 2;
  const centerY = ctx.canvas.height / 2;
  const radius = 100;
  let startAngle = -Math.PI / 2;

  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Draw each slice
  for (let i = 0; i < values.length; i++) {
    const sliceAngle = (values[i] / total) * 2 * Math.PI * progress;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();

    // Fill the slice
    ctx.fillStyle = colors[i];
    ctx.fill();

    // Add border between slices
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#fff"; // white border between slices
    ctx.stroke();

    // Calculate mid angle for labels
    const midAngle = startAngle + sliceAngle / 2;
    const labelX = centerX + (radius / 1.8) * Math.cos(midAngle);
    const labelY = centerY + (radius / 1.8) * Math.sin(midAngle);

    // Draw labels
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    if (values[i] > 0) {
      ctx.fillText(values[i].toFixed(0), labelX - 10, labelY + 5);
    }

    startAngle += sliceAngle;
  }

  // Draw a clean outer border
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.2)";
  ctx.stroke();
}

// 🎬 Animate smooth transition between states
function animateTransition(ctx, oldValues, newValues, colors) {
  const frames = 40;
  let frame = 0;
  const diff = newValues.map((v, i) => v - oldValues[i]);

  function animate() {
    frame++;
    const progress = frame / frames;
    const intermediate = oldValues.map((v, i) => v + diff[i] * progress);
    drawPieChart(ctx, intermediate, colors, 1);

    if (frame < frames) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}
