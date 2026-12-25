
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import rateLimit from 'express-rate-limit'

import { login } from './auth.js'
import groups from './routes/groups.js'
import gallery from './routes/gallery.js'

// Check required environment variables
for (const k of [
  'MONGO_URI',
  'JWT_SECRET',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD'
]) {
  if (!process.env[k]) {
    console.error(`Missing ${k} in server environment`)
    process.exit(1)
  }
}

const app = express()

// Allowed frontend URLs
const allowedOrigins = [
  'https://pasumai-97ny.vercel.app',
  'https://www.pasumaicaterers.in',
  'http://localhost:5173'
]

// CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without origin (server-to-server)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    console.error('Blocked by CORS:', origin)
    return callback(new Error('Not allowed by CORS'))
  },
  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS'
  ],
  allowedHeaders: [
    'Content-Type',
    'Authorization'
  ]
}))

// JSON body parser
app.use(express.json({ limit: '2mb' }))

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    message: 'Pasumai Caterers API is running'
  })
})

// Admin login
app.post(
  '/api/auth/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false
  }),
  login
)

// Menu API
app.use('/api/groups', groups)

// Gallery API (includes built-in image visibility endpoints)
app.use('/api/gallery', gallery)

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Server Error:', err)

  res.status(
    err.code === 'LIMIT_FILE_SIZE' ? 413 : 500
  ).json({
    error:
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Image is too large (max 25 MB)'
        : 'Server error'
  })
})

// MongoDB connection and server start
try {
  await mongoose.connect(process.env.MONGO_URI)

  console.log('MongoDB connected successfully')

  const port = process.env.PORT || 5000

  app.listen(port, () => {
    console.log(`Pasumai Caterers API running on port ${port}`)
  })
} catch (error) {
  console.error('MongoDB connection failed:', error)
  process.exit(1)
}
