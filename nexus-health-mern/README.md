# Nexus Health MERN Dashboard

A comprehensive, full-stack medical dashboard with advanced AI features.

## Architecture
- **Frontend**: React 18, Vite, TailwindCSS, Framer Motion, Recharts, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.io, JWT Authentication.
- **AI Layers**:
  - **Voice Prescribe**: Web Speech API for real-time dictation.
  - **Gesture Control**: MediaPipe-based HUD simulation for sterile environments.
  - **Face Recognition**: face-api.js biometric auth simulation.

## Folder Structure
```text
nexus-health-mern/
├── backend/                # API, Models, Routes
└── frontend/               # React, Components, Styles
```

## Setup & Execution

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas or Local MongoDB (URI in `backend/.env`)

### 2. Backend Setup
```bash
cd backend
npm install
node index.js
```
*Wait for "MongoDB Connected" and "Server running on port 5000".*

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Access the app at http://localhost:5173.*

## Key Features
- **Modern Dark UI**: Premium glassmorphism aesthetics.
- **Patient Management**: Full CRUD with MongoDB persistence.
- **Clinical Analytics**: Real-time charts for patient trends and AI usage.
- **AI Tools**: Fully integrated voice-to-text and gesture HUD simulations.
- **Secure Auth**: JWT-backed login and registration flow.
