
import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import PageTitle from '../components/PageTitle'
import T from '../components/T'
import { site, events } from '../data/site'
import { openWhatsApp } from '../utils/whatsapp'
import { useData } from '../components/Data'

export default function Contact() {
  const { groups } = useData()

  const [f, setF] = useState({
    name: '',
    phone: '',
    event: events[0],
    date: '',
    guests: '',
    menu: '',
    note: ''
  })

  const set = (k) => (e) =>
    setF({ ...f, [k]: e.target.value })

  const send = (e) => {
    e.preventDefault()

    const text = [
      `Hello ${site.name}, I would like to enquire about catering.`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Event: ${f.event}`,
      f.date && `Date: ${f.date}`,
      f.guests && `Guests: ${f.guests}`,
      f.menu && `Menu interest: ${f.menu}`,
      f.note && `Note: ${f.note}`,
    ].filter(Boolean).join('\n')

    openWhatsApp(text)
  }

  // Updated Google Maps URL
  const mapUrl = 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3913.388615554421!2d77.09389997504852!3d11.232796588945165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDEzJzU4LjEiTiA3N8KwMDUnNDcuMyJF!5e0!3m2!1sen!2sin!4v1798089781490!5m2!1sen!2sin'

  // Google Maps directions URL for QR code
  const directionsUrl = 'https://www.google.com/maps?q=11.232806,77.096472'

  return (
    <>
      <PageTitle
        en="Contact Us"
        ta="எங்களைத் தொடர்பு கொள்ள"
        subEn="Tell us about your function"
        subTa="உங்கள் விழாவைப் பற்றி கூறுங்கள்"
      />

      <section className="section">
        <div className="container contact">

          <div className="contact__info">

            <div className="infocard">
              <h3>
                <T en="Address" ta="முகவரி" />
              </h3>
              <p>{site.address}</p>
            </div>

            <div className="infocard">
              <h3>
                <T en="Call" ta="அழைக்க" />
              </h3>
              <p>
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    {p.label}
                  </a>
                ))}
              </p>
            </div>

            <div className="infocard">
              <h3>
                <T en="Email & Web" ta="மின்னஞ்சல் & இணையம்" />
              </h3>
              <p>
                <a href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <span>{site.web}</span>
              </p>
            </div>

            {/* Updated Google Maps */}
            <div className="mapwrap">
              <iframe
                title="Pasumai Caterers Location - Annur"
                loading="lazy"
                className="map"
                src={mapUrl}
                allowFullScreen=""
                referrerPolicy="strict-origin-when-cross-origin"
              />

              <a
                className="mapqr"
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open location in Google Maps"
              >
                <QRCodeSVG
                  value={directionsUrl}
                  size={84}
                  level="M"
                />
                <span>
                  <T
                    en="Scan for directions"
                    ta="வழி அறிய ஸ்கேன் செய்க"
                  />
                </span>
              </a>
            </div>

          </div>

          <form className="form" onSubmit={send}>

            <h3>
              <T en="Send an Enquiry" ta="விசாரணை அனுப்புக" />
            </h3>

            <div className="form__row">
              <label>
                Name / பெயர்
                <input
                  required
                  value={f.name}
                  onChange={set('name')}
                />
              </label>

              <label>
                Phone / தொலைபேசி
                <input
                  required
                  inputMode="tel"
                  value={f.phone}
                  onChange={set('phone')}
                />
              </label>
            </div>

            <div className="form__row">
              <label>
                Event / விழா
                <select
                  value={f.event}
                  onChange={set('event')}
                >
                  {events.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>

              <label>
                Date / தேதி
                <input
                  type="date"
                  value={f.date}
                  onChange={set('date')}
                />
              </label>
            </div>

            <div className="form__row">
              <label>
                Guests / விருந்தினர்கள்
                <input
                  inputMode="numeric"
                  value={f.guests}
                  onChange={set('guests')}
                />
              </label>

              <label>
                Menu / மெனு
                <select
                  value={f.menu}
                  onChange={set('menu')}
                >
                  <option value="">Not decided</option>
                  {groups.flatMap((g) => g.menus).map((m) => (
                    <option key={m.id} value={m.en}>
                      {m.en}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              Message / செய்தி
              <textarea
                rows="4"
                value={f.note}
                onChange={set('note')}
              />
            </label>

            <button className="btn btn--magenta" type="submit">
              <T
                en="Send on WhatsApp"
                ta="வாட்ஸ்அப்பில் அனுப்பு"
              />
            </button>

          </form>
        </div>
      </section>
    </>
  )
}
