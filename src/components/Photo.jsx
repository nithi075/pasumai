
import { useData } from './Data'

export default function Photo({ id, alt = '', className = '' }) {
  const { uploaded = [] } = useData()

  // Admin upload செய்த படமா என்று பார்க்கவும்
  const uploadedPhoto = uploaded.find(
    (photo) => String(photo.id) === String(id)
  )

  // Upload photo என்றால் API URL, இல்லையென்றால் default image
  const src = uploadedPhoto?.src || `/images/${id}.webp`

  return (
    <img
      className={className}
      src={src}
      alt={alt || uploadedPhoto?.alt || ''}
      loading="lazy"
    />
  )
}
