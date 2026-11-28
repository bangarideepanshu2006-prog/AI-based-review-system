let pieChart;
let barChart;

function sentimentBadge(sentiment) {
  return `<span class="tag ${sentiment}">${sentiment}</span>`;
}

async function fetchDashboard() {
  const response = await fetch("/api/dashboard");
  const data = await response.json();
  const sentiments = data.sentiments;

  document.getElementById("totalReviews").innerText = data.total_reviews;
  document.getElementById("positiveCount").innerText = sentiments.Positive || 0;
  document.getElementById("neutralCount").innerText = sentiments.Neutral || 0;
  document.getElementById("negativeCount").innerText = sentiments.Negative || 0;

  renderCharts(sentiments);
}

function renderCharts(sentiments) {
  const labels = ["Positive", "Neutral", "Negative"];
  const values = [sentiments.Positive || 0, sentiments.Neutral || 0, sentiments.Negative || 0];

  if (pieChart) pieChart.destroy();
  if (barChart) barChart.destroy();

  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: ["#16a34a", "#ca8a04", "#dc2626"] }],
    },
  });

  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "Review Count", data: values, backgroundColor: ["#16a34a", "#ca8a04", "#dc2626"] }],
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } },
    },
  });
}

document.getElementById("analyzeSingleBtn").addEventListener("click", async () => {
  const reviewText = document.getElementById("singleReviewText").value.trim();
  const model = document.getElementById("singleModel").value;
  if (!reviewText) return;

  const response = await fetch("/api/analyze-review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review_text: reviewText, model }),
  });
  const data = await response.json();
  document.getElementById("singleResult").innerHTML = `
    ${sentimentBadge(data.sentiment)}
    <strong>Predicted Rating:</strong> ${data.predicted_rating} / 5
  `;
  fetchDashboard();
});

document.getElementById("uploadBulkBtn").addEventListener("click", async () => {
  const fileInput = document.getElementById("bulkFile");
  const productName = document.getElementById("productName").value || "Uploaded Product";
  const model = document.getElementById("bulkModel").value;
  if (!fileInput.files.length) return;

  const formData = new FormData();
  formData.append("csv_file", fileInput.files[0]);
  formData.append("product_name", productName);
  formData.append("model", model);

  const response = await fetch("/api/upload-reviews", { method: "POST", body: formData });
  const data = await response.json();
  if (data.error) {
    document.getElementById("bulkSummary").innerText = data.error;
    return;
  }

  const pros = data.summary.pros.map((p) => `${p.keyword} (${p.count})`).join(", ") || "N/A";
  const cons = data.summary.cons.map((c) => `${c.keyword} (${c.count})`).join(", ") || "N/A";
  document.getElementById("bulkSummary").innerHTML = `
    <strong>${data.product_name}</strong><br/>
    Total Reviews: ${data.summary.total_reviews}<br/>
    Positive: ${data.summary.sentiment_distribution.Positive},
    Neutral: ${data.summary.sentiment_distribution.Neutral},
    Negative: ${data.summary.sentiment_distribution.Negative}<br/>
    Recommendation: <strong>${data.summary.recommendation}</strong><br/>
    Pros: ${pros}<br/>
    Cons: ${cons}
  `;
  fetchDashboard();
});

document.getElementById("compareBtn").addEventListener("click", async () => {
  const productAFile = document.getElementById("productAFile");
  const productBFile = document.getElementById("productBFile");
  if (!productAFile.files.length || !productBFile.files.length) return;

  const formData = new FormData();
  formData.append("product_a_name", document.getElementById("productAName").value || "Product A");
  formData.append("product_b_name", document.getElementById("productBName").value || "Product B");
  formData.append("product_a_file", productAFile.files[0]);
  formData.append("product_b_file", productBFile.files[0]);

  const response = await fetch("/api/compare-products", { method: "POST", body: formData });
  const data = await response.json();
  if (data.error) {
    document.getElementById("compareResult").innerText = data.error;
    return;
  }

  document.getElementById("compareResult").innerHTML = `
    <strong>${data.product_a.name}</strong> - Positives: ${data.product_a.summary.sentiment_distribution.Positive},
    Negatives: ${data.product_a.summary.sentiment_distribution.Negative}<br/>
    <strong>${data.product_b.name}</strong> - Positives: ${data.product_b.summary.sentiment_distribution.Positive},
    Negatives: ${data.product_b.summary.sentiment_distribution.Negative}<br/>
    Final Recommendation: <strong>${data.recommendation}</strong>
  `;
});

document.getElementById("loadEvaluationBtn").addEventListener("click", async () => {
  const response = await fetch("/api/evaluation");
  const data = await response.json();
  document.getElementById("evaluationResult").innerHTML = `
    Logistic Regression Accuracy: <strong>${(data.logistic_accuracy * 100).toFixed(2)}%</strong><br/>
    Naive Bayes Accuracy: <strong>${(data.naive_bayes_accuracy * 100).toFixed(2)}%</strong><br/>
    Labels: ${data.labels.join(", ")}<br/>
    LR Confusion Matrix: ${JSON.stringify(data.logistic_confusion_matrix)}<br/>
    NB Confusion Matrix: ${JSON.stringify(data.naive_bayes_confusion_matrix)}
  `;
});

fetchDashboard();
