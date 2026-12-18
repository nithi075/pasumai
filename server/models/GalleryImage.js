import mongoose from 'mongoose'

// Photos live in MongoDB (resized WebP), so they survive redeploys on any host.
export default mongoose.model('GalleryImage', new mongoose.Schema({
  alt: { type: String, default: '', trim: true },
  order: { type: Number, default: 0 },
  data: { type: Buffer, required: true },
  contentType: { type: String, default: 'image/webp' },
}, { timestamps: true }))
