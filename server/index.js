// --- 1. IMPORTS ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');

// --- 2. ROUTE IMPORTS ---
const authRoutes = require('./routes/auth');
const logRoutes = require('./routes/logs');

// --- 3. CONFIG ---
dotenv.config();
const app = express();

//temp debugger
app.use((req, res, next) => {
  console.log('Incoming request:', req.method, req.url, req.headers);
  next();
});

// --- 4. GLOBAL MIDDLEWARE ---
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

// --- 5. ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/logs', logRoutes);

// health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// --- 6. GLOBAL ERROR HANDLER ---
app.use((err, req, res, next) => {
  console.error('Error caught by middleware:', err);
  res.status(err.status || 500).json({
    msg: err.message || 'Internal Server Error'
  });
});

// --- 7. DB + SERVER START ---
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const server = app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });

    server.on('error', (err) => {
      console.error('🔥 SERVER ERROR:', err);
    });
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
};


startServer();
