# Phase 4: Reporting & Export (MVP)

## ✅ Goals
- View daily/weekly sales summary
- Export report to CSV

## 🧪 TDD Test Cases
- Should generate report for selected date range
- Should export report with correct headers
- Should show total sales and item count

## 🛠️ Implementation Notes
- Backend API: `/reports?range=daily|weekly`
- Use CSV export library (e.g., fast-csv)
- Admin UI: report table, export button

## 📤 Expected Output
- Sales report view
- CSV export functionality
- Basic filters (date range)
