import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import rateLimit from 'express-rate-limit'
import { login } from './auth.js'
import groups from './routes/groups.js'
import gallery from './routes/gallery.js'

for (const k of ['MONGO_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']) {
  if (!process.env[k]) { console.error(`Missing ${k} in server/.env`); process.exit(1) }
}

const app = express()
const origins = (process.env.CLIENT_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean)
app.use(cors({ origin: origins.length ? origins : true }))
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.post('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false }), login)
app.use('/api/groups', groups)
app.use('/api/gallery', gallery)

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.code === 'LIMIT_FILE_SIZE' ? 413 : 500).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'Image is too large (max 25 MB)' : 'Server error' })
})

await mongoose.connect(process.env.MONGO_URI)
const port = process.env.PORT || 5000
app.listen(port, () => console.log(`API running on :${port}`))
