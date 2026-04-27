# NuxaCommand — Centralized Monitoring Command Center

> A real-time service reliability dashboard built for the Nuxatech Frontend Developer Technical Test.

![Dashboard Preview](docs/dashboard.png)

---

## 🚀 Setup Guide

### Prerequisites
- Node.js v18+
- npm v9+
- Angular CLI: `npm install -g @angular/cli`

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/Aclekk/monitoring-dashboard.git
   cd monitoring-dashboard
```

2. **Install dependencies**
```bash
   npm install
```

3. **Run the Mock Server** (Terminal 1)
```bash
   node mock-server/server.js
```
   Mock API will be available at `http://localhost:3000`

4. **Run the Angular App** (Terminal 2)
```bash
   ng serve
```
   Open browser at `http://localhost:4200`

> ⚠️ Both terminals must be running simultaneously.

---

## 🏗️ The "Why" — Architectural Choices

### Framework: Angular 17 (Standalone Components)
Angular was chosen for its opinionated, enterprise-grade structure — fitting for a tool used by engineers in production environments. Standalone components reduce boilerplate while keeping the architecture clean and scalable.

### State Management: RxJS
Instead of a heavy state library, I used RxJS `BehaviorSubject` + `timer` for reactive polling. This keeps the solution lightweight while fully demonstrating reactive programming principles:
- `timer(0, 15000)` triggers an HTTP call immediately, then every 15 seconds
- `switchMap` cancels previous pending requests to prevent race conditions
- `catchError` handles API failures gracefully without crashing the stream

### Mock Backend: Node/Express
A lightweight Express server simulates a real microservice environment with:
- `GET /api/services` — returns all 12 services
- `GET /api/services/:id` — returns a single service with log entries
- Random status mutation every 15 seconds to simulate real-world instability

### UI/UX: High-Glanceability Design
The dashboard was designed with the "across the room" principle in mind:
- **Dark theme** reduces eye strain during long monitoring sessions
- **Color-coded status badges** (green/yellow/red) allow instant visual triage
- **Flash animation + toast** highlights which card just changed status
- **Stat cards** at the top give immediate operational overview

### Error Resilience
The UI handles both 404 and 500 responses without crashing:
- A persistent error banner appears on the dashboard
- The detail page renders a dedicated error screen with the HTTP code displayed

---

## ✅ Features

| Feature | Status |
|---|---|
| Service List (Name, Version, Status, Heartbeat) | ✅ |
| Live Updates every 15 seconds (no page refresh) | ✅ |
| Detailed View with Log Stream (5-10 entries) | ✅ |
| Error Resilience (404 / 500 handling) | ✅ |
| Responsive UI | ✅ |
| Status change flash animation | ✅ |

---

## 🎥 Evidence

> Video demo: https://drive.google.com/file/d/1VBBMRP78W20M7xUegwkEX1jyes2KAvyO/view?usp=sharing

---

## 👤 Author

**Rachen Ziyad Zechran**  
Frontend Developer Candidate  
[github.com/Aclekk](https://github.com/Aclekk)