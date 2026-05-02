# 🚀 TaskFlow: Premium Team Task Manager

TaskFlow is a high-performance, full-stack project management application designed for modern teams. Built with a focus on premium aesthetics and seamless user experience.

## ✨ Key Features
- **Authentication**: Secure JWT-based Login/Signup with profile avatars.
- **Role-Based Access**: Admins can create projects; Members can manage tasks.
- **Dynamic Dashboard**: Real-time project tracking and performance stats.
- **Task Management**: Kanban-style task boards with priority levels and status updates.
- **Premium UI**: Dark mode, glassmorphism, and smooth micro-animations.

## 🛠️ Technology Stack
- **Frontend**: React (Vite), Vanilla CSS, Lucide Icons
- **Backend**: Node.js (Express), JWT, Bcrypt
- **Database**: MongoDB (Mongoose)
- **Deployment**: Railway

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```
3. Set up environment variables (see `.env.example`)
4. Run locally:
   ```bash
   # Terminal 1: Backend
   cd server && npm start
   
   # Terminal 2: Frontend
   cd client && npm run dev
   ```

## 🌐 Deployment (Railway)
1. Link your GitHub repo to Railway.
2. Add your `MONGODB_URI` and `JWT_SECRET` to Railway environment variables.
3. Railway will automatically detect the root `package.json` and run the build script.

## 📝 License
MIT
