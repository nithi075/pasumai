// Decorative border strip inspired by the ornament on the menu card
export default function Pattern({ flip = false }) {
  return <div className={`pattern ${flip ? 'pattern--flip' : ''}`} aria-hidden="true" />
}
