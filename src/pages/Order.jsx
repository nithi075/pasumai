import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import T from '../components/T'
import { useOrder } from '../components/Order'
import { site, events } from '../data/site'
import { menuText, openWhatsApp, today } from '../utils/whatsapp'

export default function Order() {
  const { sections, count, toggle, clearMenu, clearAll } = useOrder()
  const [f, setF] = useState({ name: '', phone: '', event: events[0], date: '', guests: '', venue: '', note: '' })
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // null = skip the line, '' = blank line
  const buildMessage = () =>
    [
      `Hello ${site.name}, I would like to place a catering order.`,
      '',
      '*Customer details*',
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Event: ${f.event}`,
      f.date ? `Date: ${f.date}` : null,
      f.guests ? `Guests: ${f.guests}` : null,
      f.venue ? `Venue: ${f.venue}` : null,
      '',
      `*My customised menu* (${count} dishes)`,
      menuText(sections),
      f.note ? `\nNote: ${f.note}` : null,
    ].filter((x) => x !== null).join('\n')

  const send = (e) => {
    e.preventDefault()
    if (!count) return
    openWhatsApp(buildMessage())
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard not available */ }
  }

  return (
    <>
      <PageTitle
        en="My Order" ta="என் ஆர்டர்"
        subEn="Your customised menu goes straight to us on WhatsApp" subTa="நீங்கள் தேர்ந்தெடுத்த மெனு நேரடியாக வாட்ஸ்அப்பில் எங்களுக்கு வரும்"
      />
      <section className="section">
        <div className="container">
          {count === 0 ? (
            <div className="emptyorder">
              <span>🛒</span>
              <h3><T en="Your order is empty" ta="உங்கள் ஆர்டர் காலியாக உள்ளது" /></h3>
              <p><T en="Go to the menu and tick the dishes you want." ta="மெனுவுக்குச் சென்று விரும்பிய உணவுகளைத் தேர்ந்தெடுக்கவும்." /></p>
              <Link className="btn btn--magenta" to="/menu"><T en="Browse Menu" ta="மெனு பார்க்க" /></Link>
            </div>
          ) : (
            <div className="order">
              <div className="order__list">
                <div className="order__head">
                  <h2 className="order__count">
                    <T en={`${count} dishes selected`} ta={`${count} உணவுகள் தேர்வு`} />
                  </h2>
                  <button type="button" className="linkbtn" onClick={clearAll}><T en="Clear all" ta="அனைத்தும் நீக்கு" as="span" className="inline" /></button>
                </div>
                {sections.map(({ menu, items }) => (
                  <article className="mcard" key={menu.id}>
                    <h3 className="mcard__title"><T en={menu.en} ta={menu.ta} /></h3>
                    <div className="mcard__tools">
                      <span className="mcard__count">{items.length}</span>
                      <button type="button" onClick={() => clearMenu(menu.id)}><T en="Remove menu" ta="மெனுவை நீக்கு" as="span" className="inline" /></button>
                    </div>
                    <ol className="mlist mlist--order">
                      {items.map((it) => (
                        <li key={it.en}>
                          <div>
                            <T en={it.en} ta={it.ta} />
                            {it.sub && (
                              <ul className="msub">
                                {it.sub.map((s) => <li key={s.en}><T en={s.en} ta={s.ta} /></li>)}
                              </ul>
                            )}
                          </div>
                          <button type="button" className="rm" aria-label={`Remove ${it.en}`} onClick={() => toggle(menu.id, it.en)}>✕</button>
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
                <p><Link className="btn btn--magenta" to="/menu"><T en="+ Add more dishes" ta="+ மேலும் உணவுகள் சேர்க்க" /></Link></p>
              </div>

              <form className="form" onSubmit={send}>
                <h3><T en="Your Details" ta="உங்கள் விவரங்கள்" /></h3>
                <div className="form__row">
                  <label>Name / பெயர்<input required value={f.name} onChange={set('name')} /></label>
                  <label>Phone / தொலைபேசி<input required inputMode="tel" value={f.phone} onChange={set('phone')} /></label>
                </div>
                <div className="form__row">
                  <label>Event / விழா
                    <select value={f.event} onChange={set('event')}>{events.map((x) => <option key={x}>{x}</option>)}</select>
                  </label>
                  <label>Date / தேதி<input type="date" min={today()} value={f.date} onChange={set('date')} /></label>
                </div>
                <div className="form__row">
                  <label>Guests / விருந்தினர்கள்<input inputMode="numeric" value={f.guests} onChange={set('guests')} /></label>
                  <label>Venue / இடம்<input value={f.venue} onChange={set('venue')} /></label>
                </div>
                <label>Message / செய்தி<textarea rows="3" value={f.note} onChange={set('note')} /></label>
                <button className="btn btn--magenta" type="submit">
                  <T en="Place Order on WhatsApp" ta="வாட்ஸ்அப்பில் ஆர்டர் செய்" />
                </button>
                <button type="button" className="form__alt" onClick={copy}>
                  {copied ? '✓ Copied' : 'Copy order text'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
