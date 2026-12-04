import PageTitle from '../components/PageTitle'
import Photo from '../components/Photo'
import T from '../components/T'
import { services, staff } from '../data/menus'
import { gallery } from '../data/site'

const icons = ['🍿', '🍭', '🎈', '🤸', '🪔', '🍫', '🎭', '🌿', '💍', '✨', '🎨', '🦜', '🎯']

export default function Services() {
  return (
    <>
      <PageTitle
        en="Other Services" ta="இதர சேவைகள்"
        subEn="Fun, décor and helping hands for your function" subTa="உங்கள் விழாவிற்கான பொழுதுபோக்கு, அலங்காரம் மற்றும் உதவி"
      />
      <section className="section">
        <div className="container">
          <div className="svc">
            {services.items.map((s, i) => (
              <div className="svc__item" key={s.en}>
                <span>{icons[i] || '⭐'}</span>
                <T en={s.en} ta={s.ta} />
              </div>
            ))}
          </div>
          <h2 className="section__title mt"><T en="Staff & Support" ta="பணியாளர்கள் & உதவி" /></h2>
          <div className="svc svc--staff">
            {staff.map((s) => (
              <div className="svc__item" key={s.en}><span>🧑‍🤝‍🧑</span><T en={s.en} ta={s.ta} /></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <h2 className="section__title"><T en="Gallery" ta="படத்தொகுப்பு" /></h2>
          <div className="gallery">
            {gallery.map(([id, alt]) => <Photo key={id} id={id} alt={alt} />)}
          </div>
        </div>
      </section>
    </>
  )
}
