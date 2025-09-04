# Phase 3: Inventory Management (Admin) – MVP

## ✅ Goals
- Add/edit/delete products
- View stock levels
- Set reorder threshold

## 🧪 TDD Test Cases
- Should reject duplicate SKUs
- Should allow Admin to update product details
- Should show alert when stock < threshold

## 🛠️ Implementation Notes
- Product schema: name, SKU, price, quantity, threshold
- Backend API: `/products`
- Admin UI: product list, add/edit form

## 📤 Expected Output
- Inventory dashboard for Admin
- CRUD API for products
- Stock alert logic
