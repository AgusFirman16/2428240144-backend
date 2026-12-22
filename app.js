require('dns').setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const fakultasRoutes = require('./routes/fakultas');
const kandidatRoutes = require('./routes/kandidat');
const errorHandler = require('./middlewares/errorHandler');

const PORT = process.env.PORT || 3000;

let cachedConnection = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!process.env.DB_URI) {
    throw new Error('DB_URI belum dikonfigurasi di Environment Variables');
  }
  if (!cachedConnection) {
    cachedConnection = mongoose
      .connect(process.env.DB_URI)
      .then((conn) => {
        console.log('Terhubung ke MongoDB');
        return conn;
      })
      .catch((err) => {
        cachedConnection = null;
        throw err;
      });
  }
  return cachedConnection;
}

function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''));

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/$/, '');
        if (allowedOrigins.includes('*') || allowedOrigins.includes(cleanOrigin)) {
          return callback(null, true);
        }
        return callback(new Error('Diblokir oleh kebijakan CORS'));
      },
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/', (req, res) => {
    res.json({
      status: 'success',
      message: 'API Pemilihan Raya Kampus aktif',
      data: {
        nama: 'Agus Firman',
        nim: '2428240144',
        topik: 26,
        resource: 'Pemilihan Raya Kampus (Kandidat)',
        endpoints: [
          'POST /api/auth/register',
          'POST /api/auth/login',
          'GET /api/auth/me',
          'GET /api/fakultas',
          'POST /api/fakultas (admin)',
          'GET /api/kandidat',
          'GET /api/kandidat/:id',
          'POST /api/kandidat (auth)',
          'PUT /api/kandidat/:id (auth)',
          'DELETE /api/kandidat/:id (admin)',
        ],
      },
    });
  });

  app.use('/api', async (req, res, next) => {
    try {
      await connectDB();
      next();
    } catch (err) {
      next(err);
    }
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/fakultas', fakultasRoutes);
  app.use('/api/kandidat', kandidatRoutes);

  app.use((req, res) => {
    res.status(404).json({
      status: 'error',
      message: 'Endpoint tidak ditemukan',
      data: null,
    });
  });

  app.use(errorHandler);

  return app;
}

const app = createApp();

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET belum dikonfigurasi di .env');
  }

  await connectDB();

  return app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Gagal memulai server:', err.message);
    process.exitCode = 1;
  });
}

module.exports = app;