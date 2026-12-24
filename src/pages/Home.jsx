import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Pattern from '../components/Pattern'
import T from '../components/T'
import Bento from '../components/Bento'
import { useData } from '../components/Data'
import { site, hall } from '../data/site'
import { countItems, services, staff } from '../data/menus'

const features = [
  { icon: '⭐', en: 'Best Quality', ta: 'சிறந்த தரம்', dEn: 'Fresh ingredients and traditional recipes in every dish.', dTa: 'ஒவ்வொரு உணவிலும் புதிய பொருட்கள் மற்றும் பாரம்பரிய சுவை.' },
  { icon: '🧼', en: 'Hygienic Food', ta: 'சுகாதாரமான உணவு', dEn: 'Cooked and served with strict cleanliness.', dTa: 'சுத்தம் மற்றும் சுகாதாரத்துடன் தயாரித்து பரிமாறப்படுகிறது.' },
  { icon: '🎉', en: 'Complete Arrangements', ta: 'முழு ஏற்பாடுகள்', dEn: 'We also undertake orders to make all arrangements for your functions.', dTa: 'உங்கள் விழாக்களுக்கான அனைத்து ஏற்பாடுகளையும் நாங்கள் ஏற்றுக்கொள்கிறோம்.' },
]

export default function Home() {
  const { groups, gallery } = useData()
  const ref = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  const toggleSound = () => {
    const v = ref.current
    if (muted) {
      v.currentTime = 0 // voiceover-a mudhalla irundhu
      v.play().catch(() => {})
    }
    v.muted = !muted
    setMuted(!muted)
  }

  const togglePlay = () => {
    const v = ref.current
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <>
      <section className="hv">
        <Pattern />
        <div className="hv__stage">
          <div className="hv__player">
            <video
              ref={ref}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/hero-poster.jpg"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Pasumai Caterers promotional video"
            >
              <source src="/hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hv__controls">
            <button type="button" onClick={togglePlay}>
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button type="button" onClick={toggleSound}>
              {muted ? '🔊 Sound on' : '🔇 Sound off'}
            </button>
          </div>
        </div>

        <div className="container hv__text">
          <p className="eyebrow">
            <T en="Catering · Annur, Coimbatore" ta="கேட்டரிங் · அன்னூர், கோயம்புத்தூர்" />
          </p>
          <h1>
            <span className="en">We Provide Best Quality and Hygienic Food</span>
            <span className="ta" lang="ta">சிறந்த தரமான மற்றும் சுகாதாரமான உணவு</span>
          </h1>
          <p className="hv__sub">
            <T en={site.taglineEn} ta={site.taglineTa} />
          </p>
          <div className="hv__cta">
            <Link className="btn btn--yellow" to="/menu">
              <T en="Build Your Menu" ta="மெனு தேர்வு செய்ய" />
            </Link>
            <Link className="btn btn--ghost" to="/hall">
              <T en={`Book ${hall.name}`} ta="ஹால் முன்பதிவு" />
            </Link>
            <a className="btn btn--ghost" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              <T en="WhatsApp Us" ta="வாட்ஸ்அப்" />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid3">
          {features.map((f) => (
            <div className="feature" key={f.en}>
              <span className="feature__icon">{f.icon}</span>
              <h3><T en={f.en} ta={f.ta} /></h3>
              <p><T en={f.dEn} ta={f.dTa} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <h2 className="section__title">
            <T en="Our Menu" ta="எங்கள் மெனு" />
          </h2>
          <p className="section__sub">
            <T
              en="Sweets, snacks, tiffin, lunch and dinner for every kind of function."
              ta="ஒவ்வொரு விழாவிற்கும் ஸ்வீட்ஸ், சிற்றுண்டி, டிபன், மதிய மற்றும் இரவு உணவு."
            />
          </p>
          <div className="cards">
            {groups.map((g) => (
              <Link to={`/menu?tab=${g.id}`} className="gcard" key={g.id}>
                {g.photos?.[0] ? (
                  <div>
                    <img src={`/images/${g.photos[0]}`} alt={g.en} />
                  </div>
                ) : (
                  <div className="gcard__ph" aria-hidden="true">🍽️</div>
                )}
                <div className="gcard__body">
                  <h3><T en={g.en} ta={g.ta} /></h3>
                  <p>
                    {countItems(g)}{' '}
                    <T
                      en={g.menus.length > 1 ? `items in ${g.menus.length} menus` : 'items'}
                      ta={g.menus.length > 1 ? `உணவுகள் · ${g.menus.length} மெனுக்கள்` : 'உணவுகள்'}
                    />
                  </p>
                  <span className="more">
                    <T en="See menu →" ta="மெனு பார்க்க →" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="center mt">
            <Link className="btn btn--magenta" to="/menu">
              <T en="Customise & Order on WhatsApp" ta="மெனுவை மாற்றி வாட்ஸ்அப்பில் ஆர்டர் செய்" />
            </Link>
          </p>
        </div>
      </section>

      <section className="hallband">
        <Pattern />
        <div className="container hallband__in">
          <div>
            <p className="eyebrow">
              <T en="Function Hall" ta="விழா அரங்கம்" />
            </p>
            <h2>
              <T en={hall.name} ta={hall.nameTa} />
            </h2>
            <p>
              <T
                en="Book the hall and the catering together for your wedding, reception or any family function."
                ta="உங்கள் திருமணம், வரவேற்பு அல்லது எந்த குடும்ப விழாவிற்கும் ஹாலையும் கேட்டரிங்கையும் சேர்த்து முன்பதிவு செய்யுங்கள்."
              />
            </p>
            <div className="hero__cta">
              <Link className="btn btn--yellow" to="/hall#book">
                <T en={`Book ${hall.name}`} ta="ஹால் முன்பதிவு" />
              </Link>
              <Link className="btn btn--ghost" to="/hall">
                <T en="Know More" ta="மேலும் அறிய" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">
            <T en="Other Services" ta="இதர சேவைகள்" />
          </h2>
          <p className="section__sub">
            <T en="Everything your function needs, under one roof." ta="உங்கள் விழாவிற்குத் தேவையான அனைத்தும் ஒரே இடத்தில்." />
          </p>
          <div className="chips">
            {[...services.items, ...staff].map((s) => (
              <span className="chip chip--big" key={s.en}>
                <T en={s.en} ta={s.ta} />
              </span>
            ))}
          </div>
          <p className="center">
            <Link className="btn btn--magenta" to="/services">
              <T en="All Services" ta="அனைத்து சேவைகள்" />
            </Link>
          </p>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <h2 className="section__title">
              <T en="Moments We Served" ta="நாங்கள் சேவை செய்த தருணங்கள்" />
            </h2>
            <Bento items={gallery} />
          </div>
        </section>
      )}

      <section className="cta">
        <Pattern />
        <div className="container cta__in">
          <h2>
            <T en="Planning a function?" ta="விழா ஏற்பாடு செய்கிறீர்களா?" />
          </h2>
          <p>
            <T
              en="Call us or send an enquiry and we will plan the perfect menu with you."
              ta="எங்களை அழைக்கவும் அல்லது விசாரிக்கவும், சரியான மெனுவை நாங்கள் திட்டமிடுகிறோம்."
            />
          </p>
          <div className="hero__cta">
            {site.phones.map((p) => (
              <a className="btn btn--yellow" key={p.tel} href={`tel:${p.tel}`}>
                📞 {p.label}
              </a>
            ))}
            <Link className="btn btn--ghost" to="/contact">
              <T en="Send Enquiry" ta="விசாரணை அனுப்பு" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}