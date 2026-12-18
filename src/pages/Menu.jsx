import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import MenuCard from '../components/MenuCard'
import Photo from '../components/Photo'
import T from '../components/T'
import { useOrder } from '../components/Order'
import { useData } from '../components/Data'
import { countItems } from '../data/menus'

const norm = (s) => s.toLowerCase()

const matches = (it, q) =>
  norm(it.en).includes(q) || it.ta.includes(q) ||
  (it.sub || []).some((s) => norm(s.en).includes(q) || s.ta.includes(q))

export default function Menu() {
  const { groups } = useData()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const { count } = useOrder()
  const active = groups.find((g) => g.id === params.get('tab')) || groups[0]
  const q = norm(query.trim())

  const results = useMemo(() => {
    if (!q) return []
    return groups.flatMap((g) =>
      g.menus
        .map((m) => ({ menu: m, items: m.items.filter((it) => matches(it, q)) }))
        .filter((r) => r.items.length),
    )
  }, [q, groups])

  return (
    <>
      <PageTitle
        en="Our Menu" ta="எங்கள் மெனு"
        subEn="Pick your dishes, customise the menu and order on WhatsApp" subTa="உணவுகளைத் தேர்ந்தெடுத்து, மெனுவை மாற்றி, வாட்ஸ்அப்பில் ஆர்டர் செய்யுங்கள்"
      />
      <section className="section menu">
        <div className="container">
          <ol className="howto">
            <li><b>1</b><T en="Tick the dishes you want" ta="விரும்பிய உணவுகளைத் தேர்ந்தெடுக்கவும்" /></li>
            <li><b>2</b><T en="Review in My Order" ta="என் ஆர்டரில் சரிபார்க்கவும்" /></li>
            <li><b>3</b><T en="Send it on WhatsApp" ta="வாட்ஸ்அப்பில் அனுப்பவும்" /></li>
          </ol>
          <div className="menu__tools">
            <div className="tabs" role="tablist">
              {groups.map((g) => (
                <button
                  key={g.id} role="tab" aria-selected={!q && active.id === g.id}
                  className={!q && active.id === g.id ? 'is-on' : ''}
                  onClick={() => { setQuery(''); setParams({ tab: g.id }) }}
                >
                  <T en={g.en} ta={g.ta} />
                  <small>{countItems(g)}</small>
                </button>
              ))}
            </div>
            <label className="search">
              <span className="sr-only">Search the menu</span>
              <input
                type="search" value={query} placeholder="Search dish / உணவு தேடு…"
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          {q ? (
            results.length ? (
              <div className="mgrid">
                {results.map((r) => <MenuCard key={r.menu.id} menu={r.menu} items={r.items} />)}
              </div>
            ) : (
              <p className="empty"><T en="No dishes found." ta="உணவு எதுவும் கிடைக்கவில்லை." /></p>
            )
          ) : (
            <>
              {active.photos?.length > 0 && (
                <div className="strip">
                  {active.photos.map((id) => <Photo key={id} id={id} alt="" />)}
                </div>
              )}
              <div className={active.cols ? 'mgrid mgrid--one' : 'mgrid'}>
                {active.menus.map((m) => <MenuCard key={m.id} menu={m} wide={active.cols} />)}
              </div>
            </>
          )}
          <p className="note">
            <T
              en="Tick or untick any dish to customise the menu for your function. We will confirm rates on WhatsApp."
              ta="உங்கள் விழாவிற்கேற்ப எந்த உணவையும் சேர்க்கலாம் / நீக்கலாம். விலையை வாட்ஸ்அப்பில் உறுதிப்படுத்துவோம்."
            />
          </p>
        </div>
      </section>

      {count > 0 && (
        <div className="orderbar" role="status">
          <span>🛒 <b>{count}</b> <T en={count === 1 ? 'dish selected' : 'dishes selected'} ta="உணவுகள் தேர்வு" as="span" className="inline" /></span>
          <Link className="btn btn--yellow" to="/order"><T en="Review & Order →" ta="பார்த்து ஆர்டர் →" as="span" className="inline" /></Link>
        </div>
      )}
    </>
  )
}
