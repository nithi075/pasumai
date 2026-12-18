import { Router } from 'express'
import multer from 'multer'
import sharp from 'sharp'
import mongoose from 'mongoose'
import GalleryImage from '../models/GalleryImage.js'
import { requireAdmin } from '../auth.js'

const r = Router()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024, files: 20 },
  fileFilter: (_req, file, cb) => cb(null, /^image\//.test(file.mimetype)),
})
const valid = (id) => mongoose.isValidObjectId(id)

r.get('/', async (_req, res) => {
  const imgs = await GalleryImage.find().select('-data').sort({ order: 1, _id: 1 })
  res.set('Cache-Control', 'no-cache').json(imgs.map((i) => ({
    id: i.id, alt: i.alt,
    url: `/api/gallery/${i.id}/image?v=${i.updatedAt.getTime()}`,
  })))
})

r.get('/:id/image', async (req, res) => {
  if (!valid(req.params.id)) return res.sendStatus(404)
  const img = await GalleryImage.findById(req.params.id).select('data contentType')
  if (!img) return res.sendStatus(404)
  res.set({ 'Content-Type': img.contentType, 'Cache-Control': 'public, max-age=31536000, immutable', 'Cross-Origin-Resource-Policy': 'cross-origin' }).send(img.data)
})

r.post('/', requireAdmin, upload.array('images', 20), async (req, res) => {
  if (!req.files?.length) return res.status(400).json({ error: 'Choose at least one image file' })
  const last = await GalleryImage.findOne().sort({ order: -1 }).select('order')
  let order = (last?.order ?? -1) + 1
  const created = []
  for (const f of req.files) {
    try {
      const data = await sharp(f.buffer).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer()
      created.push(await GalleryImage.create({ data, alt: '', order: order++ }))
    } catch {
      return res.status(400).json({ error: `"${f.originalname}" is not a valid image` })
    }
  }
  res.status(201).json({ added: created.length })
})

r.put('/reorder', requireAdmin, async (req, res) => {
  const ids = (Array.isArray(req.body.ids) ? req.body.ids : []).filter(valid)
  await Promise.all(ids.map((id, i) => GalleryImage.updateOne({ _id: id }, { order: i }, { timestamps: false })))
  res.json({ ok: true })
})

r.put('/:id', requireAdmin, async (req, res) => {
  if (!valid(req.params.id)) return res.sendStatus(404)
  const alt = String(req.body.alt ?? '').trim().slice(0, 120)
  await GalleryImage.updateOne({ _id: req.params.id }, { alt }, { timestamps: false })
  res.json({ ok: true })
})

r.delete('/:id', requireAdmin, async (req, res) => {
  if (!valid(req.params.id)) return res.sendStatus(404)
  await GalleryImage.deleteOne({ _id: req.params.id })
  res.json({ ok: true })
})

export default r
