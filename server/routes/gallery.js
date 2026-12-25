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
  fileFilter: (_req, file, cb) =>
    cb(null, /^image\//.test(file.mimetype)),
})

const valid = (id) => mongoose.isValidObjectId(id)

// Separate collection for visibility of built-in images.
// Original built-in image files remain in the frontend public folder.
const defaultVisibilitySchema = new mongoose.Schema(
  {
    imageId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    hidden: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

const DefaultGalleryVisibility =
  mongoose.models.DefaultGalleryVisibility ||
  mongoose.model(
    'DefaultGalleryVisibility',
    defaultVisibilitySchema
  )

// Get hidden/visible status for built-in image IDs.
r.get('/default-visibility', async (req, res, next) => {
  try {
    const ids = String(req.query.ids || '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
      .slice(0, 500)

    if (!ids.length) return res.json([])

    const records = await DefaultGalleryVisibility
      .find({ imageId: { $in: ids } })
      .select('imageId hidden -_id')
      .lean()

    res.set('Cache-Control', 'no-cache').json(records)
  } catch (error) {
    next(error)
  }
})

// Hide or restore a built-in image.
r.put('/default-visibility/:id', requireAdmin, async (req, res, next) => {
  try {
    const imageId = String(req.params.id || '').trim()

    if (!imageId || imageId.length > 200) {
      return res.status(400).json({ error: 'Invalid image ID' })
    }

    if (typeof req.body.hidden !== 'boolean') {
      return res.status(400).json({
        error: 'Hidden status must be true or false',
      })
    }

    await DefaultGalleryVisibility.findOneAndUpdate(
      { imageId },
      { $set: { hidden: req.body.hidden } },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    )

    res.json({ ok: true })
  } catch (error) {
    next(error)
  }
})

// List uploaded gallery images.
r.get('/', async (_req, res, next) => {
  try {
    const imgs = await GalleryImage.find()
      .select('-data')
      .sort({ order: 1, _id: 1 })

    res.set('Cache-Control', 'no-cache').json(
      imgs.map((i) => ({
        id: i.id,
        alt: i.alt,
        url: `/api/gallery/${i.id}/image?v=${i.updatedAt.getTime()}`,
      }))
    )
  } catch (error) {
    next(error)
  }
})

// Serve an uploaded image.
r.get('/:id/image', async (req, res, next) => {
  try {
    if (!valid(req.params.id)) return res.sendStatus(404)

    const img = await GalleryImage.findById(req.params.id)
      .select('data contentType')

    if (!img) return res.sendStatus(404)

    res.set({
      'Content-Type': img.contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Cross-Origin-Resource-Policy': 'cross-origin',
    }).send(img.data)
  } catch (error) {
    next(error)
  }
})

// Upload images.
r.post('/', requireAdmin, upload.array('images', 20), async (req, res, next) => {
  try {
    if (!req.files?.length) {
      return res.status(400).json({
        error: 'Choose at least one image file',
      })
    }

    const last = await GalleryImage.findOne()
      .sort({ order: -1 })
      .select('order')

    let order = (last?.order ?? -1) + 1
    const created = []

    for (const f of req.files) {
      let data

      try {
        data = await sharp(f.buffer)
          .rotate()
          .resize({
            width: 1600,
            height: 1600,
            fit: 'inside',
            withoutEnlargement: true,
          })
          .webp({ quality: 80 })
          .toBuffer()
      } catch {
        return res.status(400).json({
          error: `"${f.originalname}" is not a valid image`,
        })
      }

      created.push(
        await GalleryImage.create({
          data,
          contentType: 'image/webp',
          alt: '',
          order: order++,
        })
      )
    }

    res.status(201).json({ added: created.length })
  } catch (error) {
    next(error)
  }
})

// Reorder uploaded images.
r.put('/reorder', requireAdmin, async (req, res, next) => {
  try {
    const ids = (Array.isArray(req.body.ids) ? req.body.ids : [])
      .filter(valid)

    await Promise.all(
      ids.map((id, i) =>
        GalleryImage.updateOne(
          { _id: id },
          { order: i },
          { timestamps: false }
        )
      )
    )

    res.json({ ok: true })
  } catch (error) {
    next(error)
  }
})

// Update uploaded image caption.
r.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!valid(req.params.id)) return res.sendStatus(404)

    const alt = String(req.body.alt ?? '').trim().slice(0, 120)

    const result = await GalleryImage.updateOne(
      { _id: req.params.id },
      { alt },
      { timestamps: false }
    )

    if (!result.matchedCount) return res.sendStatus(404)

    res.json({ ok: true })
  } catch (error) {
    next(error)
  }
})

// Permanently delete an uploaded image only.
r.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!valid(req.params.id)) return res.sendStatus(404)

    const result = await GalleryImage.deleteOne({
      _id: req.params.id,
    })

    if (!result.deletedCount) return res.sendStatus(404)

    res.json({ ok: true })
  } catch (error) {
    next(error)
  }
})

export default r