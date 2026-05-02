require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');

const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/health', (req, res) => res.send('API is running...'));

// Serve frontend - Catch-all for SPA routing
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).send('API endpoint not found');
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Database connection
const startServer = async () => {
  let dbUri = process.env.MONGODB_URI;

  if (!dbUri) {
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      dbUri = mongoServer.getUri();
      console.log('Using In-Memory MongoDB');
    } catch (e) {
      dbUri = 'mongodb://localhost:27017/taskmanager';
      console.log('Falling back to local MongoDB');
    }
  }

  mongoose.connect(dbUri)
    .then(() => {
      console.log('Connected to MongoDB');
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Frontend available at: http://localhost:${PORT}`);
      });
    })
    .catch(err => console.error('MongoDB connection error:', err));
};

startServer();
