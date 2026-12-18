import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'

const safeEq = (a = '', b = '') => {
  const x = crypto.createHash('sha256').update(String(a)).digest()
  const y = crypto.createHash('sha256').update(String(b)).digest()
  return crypto.timingSafeEqual(x, y)
}

export const login = (req, res) => {
  const { email, password } = req.body || {}
  const okEmail = safeEq(String(email).trim().toLowerCase(), String(process.env.ADMIN_EMAIL || '').trim().toLowerCase())
  const okPass = safeEq(password, process.env.ADMIN_PASSWORD)
  if (!process.env.ADMIN_PASSWORD || !okEmail || !okPass) return res.status(401).json({ error: 'Wrong email or password' })
  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '12h' })
  res.json({ token })
}

export const requireAdmin = (req, res, next) => {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '')
  try {
    jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Please log in again' })
  }
}
