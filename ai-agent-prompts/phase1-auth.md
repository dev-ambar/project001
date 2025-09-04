# Phase 1: Authentication & Role Management (MVP)

## ✅ Goals
- Implement secure login/logout
- Role-based access: Admin and Seller
- Basic user registration

## 🧪 TDD Test Cases
- Should reject login with invalid credentials
- Should allow Admin to access `/admin/dashboard`
- Should restrict Seller from accessing Admin routes

## 🛠️ Implementation Notes
- Use JWT for session management
- Store user roles in database (Admin, Seller)
- Protect routes using middleware

## 📤 Expected Output
- Auth API: `/login`, `/register`, `/logout`
- Role-based route protection
- Basic login UI for both roles
