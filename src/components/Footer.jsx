
import { Link } from 'react-router-dom'
import Logo from './Logo'
import Pattern from './Pattern'
import T from './T'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <Pattern />

      <div className="container footer__in">

        {/* Company Details */}
        <div>
          <Logo light />
          <p className="footer__tag">
            <T en={site.taglineEn} ta={site.taglineTa} />
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4>
            <T en="Quick Links" ta="விரைவு இணைப்புகள்" />
          </h4>
          <ul>
            <li><Link to="/menu"><T en="Menu" ta="மெனு" /></Link></li>
            <li><Link to="/order"><T en="My Order" ta="என் ஆர்டர்" /></Link></li>
            <li><Link to="/hall"><T en="Book Inno Hall" ta="இன்னோ ஹால் முன்பதிவு" /></Link></li>
            <li><Link to="/services"><T en="Other Services" ta="இதர சேவைகள்" /></Link></li>
            <li><Link to="/contact"><T en="Contact" ta="தொடர்பு" /></Link></li>
          </ul>
        </div>

        {/* Updated Contact Details */}
        <div>
          <h4>
            <T en="Contact" ta="தொடர்பு" />
          </h4>

          <ul>
            <li>
              📍 {site.address}
            </li>

            <li>
              📞 {site.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && ' / '}
                  <a href={`tel:${p.tel}`}>
                    {p.label}
                  </a>
                </span>
              ))}
            </li>

            <li>
              ✉️ <a href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>

            <li>
              🌐 {site.web}
            </li>
          </ul>
        </div>

      </div>

      <div className="footer__bar">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
