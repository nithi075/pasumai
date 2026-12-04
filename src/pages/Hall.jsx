import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import Photo from '../components/Photo'
import T from '../components/T'
import { useOrder } from '../components/Order'
import { site, hall, events } from '../data/site'
import { menuText, openWhatsApp, today } from '../utils/whatsapp'

const highlights = [
  { icon: '🍽️', en: 'In-house catering', ta: 'ஹாலிலேயே கேட்டரிங்', dEn: `Full menu cooked and served by ${site.name}.`, dTa: `${site.nameTa} தயாரித்து பரிமாறும் முழு மெனு.` },
  { icon: '🎈', en: 'Decor & arrangements', ta: 'அலங்காரம் & ஏற்பாடுகள்', dEn: 'Stage, welcome, fun stalls and every arrangement for your function.', dTa: 'மேடை, வரவேற்பு, ஸ்டால்கள் மற்றும் விழாவுக்கான அனைத்து ஏற்பாடுகள்.' },
  { icon: '🧑‍🤝‍🧑', en: 'Staff & support', ta: 'பணியாளர்கள் & உதவி', dEn: 'Reception girls, welcome boys, bouncers and drivers on request.', dTa: 'ரிசப்ஸன் கேர்ள்ஸ், வெல்கம் பாய்ஸ், பவுன்சர்ஸ், டிரைவர்ஸ் தேவைப்பட்டால்.' },
]

const sessions = ['Morning (Muhurtham)', 'Evening (Reception)', 'Full day']
const foodOptions = ['Catering by Pasumai Caterers', 'Hall only (no catering)', 'Not decided yet']

export default function Hall() {
  const { sections, count } = useOrder()
  const [f, setF] = useState({
    name: '', phone: '', event: events[0], date: '', session: sessions[0],
    guests: '', food: foodOptions[0], attach: true, note: '',
  })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const send = (e) => {
    e.preventDefault()
    const withMenu = f.attach && count > 0 && f.food === foodOptions[0]
    const text = [
      `Hello ${site.name}, I would like to book *${hall.name}*.`,
      '',
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Event: ${f.event}`,
      `Date: ${f.date}`,
      `Session: ${f.session}`,
      f.guests ? `Guests: ${f.guests}` : null,
      `Food: ${f.food}`,
      f.note ? `Note: ${f.note}` : null,
      withMenu ? `\n*My customised menu* (${count} dishes)\n${menuText(sections)}` : null,
    ].filter((x) => x !== null).join('\n')
    openWhatsApp(text)
  }

  return (
    <>
      <PageTitle
        en={hall.name} ta={hall.nameTa}
        subEn="Book our hall for weddings, receptions and every function"
        subTa="திருமணம், வரவேற்பு மற்றும் அனைத்து விழாக்களுக்கும் எங்கள் ஹாலை முன்பதிவு செய்யுங்கள்"
      />

      <section className="section">
        <div className="container hall">
          <div className="hall__photos" aria-hidden="true">
            {hall.photos.map((id, i) => <Photo key={id} id={id} className={`h${i + 1}`} />)}
          </div>
          <div className="hall__info">
            <h2 className="section__title hall__title"><T en={`About ${hall.name}`} ta={`${hall.nameTa} பற்றி`} /></h2>
            <p className="hall__lead">
              <T
                en={`${hall.name} is the function hall of ${site.name} - book the hall and the food together from one place.`}
                ta={`${hall.nameTa} ${site.nameTa}-ன் விழா அரங்கம் - ஹாலையும் உணவையும் ஒரே இடத்தில் முன்பதிவு செய்யுங்கள்.`}
              />
            </p>
            {(hall.capacity || hall.hallAddress) && (
              <ul className="hall__facts">
                {hall.capacity && <li>👥 {hall.capacity}</li>}
                {hall.hallAddress && <li>📍 {hall.hallAddress}</li>}
              </ul>
            )}
            <div className="hall__features">
              {highlights.map((h) => (
                <div className="feature" key={h.en}>
                  <span className="feature__icon">{h.icon}</span>
                  <h3><T en={h.en} ta={h.ta} /></h3>
                  <p><T en={h.dEn} ta={h.dTa} /></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="book">
        <div className="container">
          <h2 className="section__title"><T en={`Book ${hall.name}`} ta={`${hall.nameTa} முன்பதிவு`} /></h2>
          <p className="section__sub">
            <T
              en="Send your request on WhatsApp. Our team will confirm the date availability and rates with you."
              ta="வாட்ஸ்அப்பில் கோரிக்கையை அனுப்புங்கள். தேதி கிடைப்பதையும் கட்டணத்தையும் எங்கள் குழு உறுதிப்படுத்தும்."
            />
          </p>
          <form className="form form--center" onSubmit={send}>
            <div className="form__row">
              <label>Name / பெயர்<input required value={f.name} onChange={set('name')} /></label>
              <label>Phone / தொலைபேசி<input required inputMode="tel" value={f.phone} onChange={set('phone')} /></label>
            </div>
            <div className="form__row">
              <label>Event / விழா
                <select value={f.event} onChange={set('event')}>{events.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label>Date / தேதி<input required type="date" min={today()} value={f.date} onChange={set('date')} /></label>
            </div>
            <div className="form__row">
              <label>Session / நேரம்
                <select value={f.session} onChange={set('session')}>{sessions.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label>Guests / விருந்தினர்கள்<input inputMode="numeric" value={f.guests} onChange={set('guests')} /></label>
            </div>
            <label>Food / உணவு
              <select value={f.food} onChange={set('food')}>{foodOptions.map((x) => <option key={x}>{x}</option>)}</select>
            </label>

            {f.food === foodOptions[0] && (
              count > 0 ? (
                <label className="check">
                  <input type="checkbox" checked={f.attach} onChange={(e) => setF({ ...f, attach: e.target.checked })} />
                  <span>Include my customised menu ({count} dishes) <Link to="/menu">edit</Link></span>
                </label>
              ) : (
                <p className="form__hint">
                  <T en="Want a custom menu too?" ta="மெனுவும் தேர்வு செய்ய வேண்டுமா?" as="span" className="inline" />{' '}
                  <Link to="/menu"><T en="Build your menu" ta="மெனு தேர்வு செய்ய" as="span" className="inline" /></Link>
                </p>
              )
            )}

            <label>Message / செய்தி<textarea rows="3" value={f.note} onChange={set('note')} /></label>
            <button className="btn btn--magenta" type="submit">
              <T en="Book on WhatsApp" ta="வாட்ஸ்அப்பில் முன்பதிவு" />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
