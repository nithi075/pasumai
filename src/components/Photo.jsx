export default function Photo({ id, alt = '', className = '' }) {
  return <img className={className} src={`/images/${id}.webp`} alt={alt} loading="lazy" />
}
