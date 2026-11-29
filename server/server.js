
// Load environment variables first
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();

// Check required email configuration
['EMAIL_USER', 'EMAIL_PASS', 'BUSINESS_RECEIVER_EMAIL'].forEach((key) => {
  if (!process.env[key]) {
    console.warn(`Missing environment variable: ${key}`);
  }
});

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration
const isProd = process.env.NODE_ENV === 'production';

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

const isLocalOrigin = (origin) =>
  origin === 'null' ||
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

const corsOptions = {
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.includes('*') ||
      allowedOrigins.includes(origin) ||
      (!isProd && isLocalOrigin(origin))
    ) {
      return callback(null, true);
    }

    const err = new Error(
      `Origin ${origin} is not allowed. Add it to CLIENT_URL in server/.env`
    );
    err.status = 403;
    return callback(err);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept'],
  maxAge: 86400,
};

app.use(cors(corsOptions));

// Request body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Required when deployed behind Render or another proxy
app.set('trust proxy', 1);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
  });
});

// Enquiry API
app.use('/api/enquiries', enquiryRoutes);

// 404 for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Serve the React production build
const clientPath = path.join(__dirname, '../client/dist');

app.use(express.static(clientPath));

// React frontend fallback
// This avoids wildcard route syntax issues in Express 5.
app.use((req, res, next) => {
  res.sendFile(
    path.join(clientPath, 'index.html'),
    (err) => {
      if (err) next(err);
    }
  );
});

// Central error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status =
    err.status || (err.type === 'entity.parse.failed' ? 400 : 500);

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    success: false,
    message:
      status === 400
        ? 'Invalid request'
        : status >= 500
          ? 'Server error'
          : err.message,
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
