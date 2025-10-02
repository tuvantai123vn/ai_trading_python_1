# Trading AI Binance Futures — No Docker / No .env

Khung sườn chạy **local**: frontend React, backend Node.js (Express + MongoDB), AI FastAPI (Python).
Không sử dụng Docker hay .env. Bạn cấu hình bằng file JSON đơn giản.

## Yêu cầu
- Node.js 18+
- Python 3.10+
- MongoDB local (macOS: `brew services start mongodb-community@6.0`, Windows: chạy MongoDB)
- (Tùy chọn) Binance Testnet API Key/Secret nếu muốn gửi lệnh

## Chạy từng phần
### 1) Backend (Node.js)
```bash
cd backend
npm install
# tạo file cấu hình từ mẫu
cp config.sample.json config.local.json
# chỉnh sửa config.local.json (API key/secret, JWT_SECRET, Mongo URI...)
npm run dev
# backend tại http://localhost:4000
```

### 2) Python AI (FastAPI)
```bash
cd python
pip install -r requirements.txt
python main.py
# AI service tại http://localhost:8000
```

### 3) Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
# frontend tại http://localhost:5173
```

> Mặc định các endpoint đã trỏ tới: Backend `:4000`, AI `:8000`.
> Với giao dịch thật, **hãy dùng Testnet** cho đến khi bạn kiểm thử đầy đủ, và tự chịu trách nhiệm rủi ro.
