# AI-Based Product Review Summarization & Sentiment Insight System

Final Year BCA-level full-stack project built with Flask, SQLite, scikit-learn, and a modern HTML/CSS/JS dashboard.

## Features

- Single review sentiment and rating prediction
- CSV bulk review analysis (`review` or `text` column)
- Sentiment classification using:
  - Logistic Regression
  - Naive Bayes
- Text preprocessing: lowercase, punctuation removal, stopword removal
- Dashboard with:
  - Total reviews analyzed
  - Sentiment distribution
  - Pie and Bar charts (Chart.js)
- Review summarization:
  - Frequent positive keywords (Pros)
  - Frequent negative keywords (Cons)
- Product comparison:
  - Compare two CSV datasets side-by-side
  - Recommendation based on sentiment trend
- Model evaluation:
  - Accuracy score
  - Confusion matrix for both models
- SQLite persistence for analyzed reviews

## Project Structure

```
analysis/
├── app.py
├── requirements.txt
├── review_insights.db            # auto-created
├── app/
│   ├── database.py
│   ├── ml_engine.py
│   └── text_utils.py
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── styles.css
    └── js/
        └── app.js
```

## Setup & Run

1. Create virtual environment:
  - Windows (PowerShell):
2. Install dependencies:
  ```bash
   pip install -r requirements.txt
  ```
3. Run the app:
  ```bash
   python app.py
  ```
4. Open:
  - [http://127.0.0.1:5000](http://127.0.0.1:5000)

## CSV Format Example

```csv
review
This phone is amazing and battery backup is great
Build quality is poor and camera is disappointing
Average product with decent performance
```

## Notes

- The ML pipeline is bootstrapped with curated labeled training samples suitable for academic demonstration.
- You can extend the training data with real labeled datasets for stronger production accuracy.

