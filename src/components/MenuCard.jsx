import T from './T'
import { useOrder } from './Order'

export default function MenuCard({ menu, items, wide = false }) {
  const { has, toggle, selectAll, clearMenu, countFor } = useOrder()
  const list = items || menu.items
  const picked = countFor(menu.id)
  return (
    <article className={`mcard ${wide ? 'mcard--wide' : ''}`} id={menu.id}>
      <h3 className="mcard__title">
        <T en={menu.en} ta={menu.ta} />
      </h3>

      {!items && (
        <div className="mcard__tools">
          <span className="mcard__count">
            {picked}/{menu.items.length} <T en="selected" ta="தேர்வு" as="span" className="inline" />
          </span>
          <button type="button" onClick={() => selectAll(menu.id)}>
            <T en="Select all" ta="அனைத்தும்" as="span" className="inline" />
          </button>
          {picked > 0 && (
            <button type="button" onClick={() => clearMenu(menu.id)}>
              <T en="Clear" ta="நீக்கு" as="span" className="inline" />
            </button>
          )}
        </div>
      )}

      {menu.starters?.length > 0 && !items && (
        <div className="mcard__starters">
          <span className="chip-label"><T en="Welcome" ta="வரவேற்பு" /></span>
          {menu.starters.map((s) => (
            <span className="chip" key={s.en}><T en={s.en} ta={s.ta} /></span>
          ))}
        </div>
      )}

      <ol className={`mlist ${wide ? 'mlist--cols' : ''}`}>
        {list.map((it, i) => {
          const on = has(menu.id, it.en)
          return (
            <li key={it.en + i} className={on ? 'is-picked' : ''}>
              <label className="pick">
                <input type="checkbox" checked={on} onChange={() => toggle(menu.id, it.en)} />
                <span className="pick__box" aria-hidden="true">✓</span>
                <T en={it.en} ta={it.ta} />
              </label>
              {it.sub && (
                <ul className="msub">
                  {it.sub.map((s) => <li key={s.en}><T en={s.en} ta={s.ta} /></li>)}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </article>
  )
}
