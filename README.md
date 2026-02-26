# 🧩 Real-Time Auction & Bidding Platform

A full-stack real-time auction system built using the PERN stack (PostgreSQL, Express, React, Node.js) with WebSocket-based live bidding and consistent server-side auction state management.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- Context API for Auth
- Socket.IO Client
- Responsive Grid Layout

### Backend
- Node.js + Express
- PostgreSQL
- JWT Authentication (HTTP-only cookies)
- Socket.IO (real-time bidding)
- Row-level locking for bid consistency
- Background auction expiry job

### DevOps
- Docker
- Docker Compose

---

## ⚡ Core Features

- Secure JWT authentication
- Real-time bid updates via WebSockets
- Server-authoritative auction state
- Bid validation logic
- Auction auto-expiry
- Bid history tracking
- Responsive UI layout
- Dockerized setup

---

## 🏗️ System Architecture

Client (React)
        ↓
REST API (Express)
        ↓
PostgreSQL (Persistent state)
        ↓
Socket.IO (Live bid events)

All bid validation occurs server-side using transactions and row locking to prevent race conditions.

---

## 📦 Database Schema

### Users
- id (UUID)
- name
- email
- password_hash
- role

### Auctions
- id
- title
- description
- starting_price
- current_highest_bid
- start_time
- end_time
- status

### Bids
- id
- auction_id
- user_id
- amount
- created_at

---

## 🔒 Concurrency Handling

- `SELECT ... FOR UPDATE` used on auction rows
- Transactions ensure atomic bid placement
- Real-time broadcast only after commit
- Server validates:
  - Bid > current highest
  - Auction is ACTIVE
  - Auction not expired

---

## 🧪 Running Locally (Without Docker)

### Backend
cd server
npm install
npm run dev
Frontend
cd client
npm install
npm run dev

🐳 Running with Docker
docker-compose up --build
>> App runs on:
Frontend: http://localhost:5173
Backend: http://localhost:5000

🌱 Seed Data
Run seed script:
node src/utils/seed.js

📈 Scalability Considerations
Stateless API
WebSocket room-based architecture
Can integrate Redis pub/sub for horizontal scaling
PostgreSQL indexes on auction_id, user_id


🧠 Design Decisions
HTTP-only cookies over localStorage for security
Server-side countdown authority
No optimistic client updates
Transaction-safe bidding logic

📬 Submission
Developed by: Rajdeep Nandy
Assessment: Real-Time Auction Platform