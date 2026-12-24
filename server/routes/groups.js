
import { Router } from 'express'
import Group from '../models/Group.js'
import { requireAdmin } from '../auth.js'

const r = Router()

const str = (v, max = 200) =>
  String(v ?? '').trim().slice(0, max)

const pairs = (arr, max = 500) =>
  (Array.isArray(arr) ? arr : [])
    .slice(0, max)
    .map((x) => ({
      en: str(x?.en),
      ta: str(x?.ta),
    }))
    .filter((x) => x.en)

const slug = (s) =>
  str(s, 40)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'category'

// Clean admin data before saving
const clean = (b) => ({
  en: str(b.en),
  ta: str(b.ta),
  cols: !!b.cols,

  photos: Array.isArray(b.photos)
    ? b.photos
        .map((p) => str(p, 60))
        .filter(Boolean)
        .slice(0, 12)
    : undefined,

  menus: (Array.isArray(b.menus) ? b.menus : [])
    .slice(0, 30)
    .map((m, i) => ({
      id: str(m.id, 60) || `menu-${Date.now()}-${i}`,
      en: str(m.en) || 'Menu',
      ta: str(m.ta),

      starters: pairs(m.starters, 50),

      items: (Array.isArray(m.items) ? m.items : [])
        .slice(0, 500)
        .map((it) => {
          const sub = pairs(it?.sub, 50)

          return {
            en: str(it?.en),
            ta: str(it?.ta),
            ...(sub.length ? { sub } : {}),
          }
        })
        .filter((it) => it.en),
    })),
})

// Get all groups
r.get('/', async (_req, res) => {
  const groups = await Group.find().sort({
    order: 1,
    _id: 1,
  })

  res
    .set('Cache-Control', 'no-cache')
    .json(groups.map((g) => g.toPublic()))
})

// Add new group
r.post('/', requireAdmin, async (req, res) => {
  const data = clean(req.body)

  if (!data.en) {
    return res.status(400).json({
      error: 'Category name is required',
    })
  }

  let key = slug(data.en)

  while (await Group.exists({ key })) {
    key = `${slug(data.en)}-${Math.random()
      .toString(36)
      .slice(2, 5)}`
  }

  const last = await Group.findOne().sort({
    order: -1,
  })

  const g = await Group.create({
    ...data,
    key,
    order: (last?.order ?? 0) + 1,
  })

  res.status(201).json(g.toPublic())
})

// Reorder groups
r.put('/reorder', requireAdmin, async (req, res) => {
  const ids = Array.isArray(req.body.ids)
    ? req.body.ids
    : []

  await Promise.all(
    ids.map((key, i) =>
      Group.updateOne(
        { key },
        { order: i }
      )
    )
  )

  res.json({ ok: true })
})

// Update group
r.put('/:id', requireAdmin, async (req, res) => {
  const data = clean(req.body)

  if (!data.en) {
    return res.status(400).json({
      error: 'Category name is required',
    })
  }

  if (data.photos === undefined) {
    delete data.photos
  }

  const g = await Group.findOneAndUpdate(
    { key: req.params.id },
    data,
    { new: true }
  )

  if (!g) {
    return res.status(404).json({
      error: 'Category not found',
    })
  }

  res.json(g.toPublic())
})

// Delete group
r.delete('/:id', requireAdmin, async (req, res) => {
  await Group.deleteOne({
    key: req.params.id,
  })

  res.json({ ok: true })
})

export default r
