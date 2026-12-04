import Pattern from './Pattern'
import T from './T'

export default function PageTitle({ en, ta, subEn, subTa }) {
  return (
    <section className="pagetitle">
      <Pattern />
      <div className="container">
        <h1><T en={en} ta={ta} /></h1>
        {subEn && <p><T en={subEn} ta={subTa} /></p>}
      </div>
    </section>
  )
}
