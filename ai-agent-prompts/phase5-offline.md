# Phase 5: Offline Mode (Seller PWA) – MVP

## ✅ Goals
- Save cart and transactions offline
- Sync data when online
- Show offline status

## 🧪 TDD Test Cases
- Should store transaction locally when offline
- Should sync unsynced data on reconnect
- Should display offline banner

## 🛠️ Implementation Notes
- Use IndexedDB for offline storage
- Sync queue with timestamps
- Service worker via Workbox

## 📤 Expected Output
- Offline-capable Seller app
- Sync logic with retry
- UI indicator for offline/online
