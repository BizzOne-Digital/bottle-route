import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { settingsApi } from '../../utils/api';
import { CITY_PAGES, CATEGORY_PAGES } from '../../seo/seoData';
import { telHref, formatPhone, track } from '../../utils/track';
import './Footer.css';

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    settingsApi.get().then(({ data }) => setSettings(data.data)).catch(() => {});
  }, []);

  const phone = settings?.phone || '';
  const email = settings?.email || 'info@bottleroute.ca';

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src="/logo.png" alt="Bottle Route" style={{ height: 64, width: 'auto', objectFit: 'contain' }} />
            </Link>
            <p className="footer__tagline">Drinks Delivered. Good Times Guaranteed.</p>
            <div className="footer__social">
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul>
              {[
                ['Home', '/'], ['Shop', '/shop'], ['Services', '/services'], ['Pricing', '/pricing'],
                ['About', '/about'], ['Gallery', '/gallery'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Delivery areas & categories */}
          <div className="footer__col">
            <h4 className="footer__col-title">Delivery Areas</h4>
            <ul>
              {CITY_PAGES.map(({ path, label }) => (
                <li key={path}><Link to={path}>Alcohol delivery {label}</Link></li>
              ))}
              {CATEGORY_PAGES.map(({ path, label }) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact">
              {phone && <li><span>Phone:</span> <a href={telHref(phone)} onClick={() => track('click_to_call', { location: 'footer' })}>{formatPhone(phone)}</a></li>}
              <li><span>Email:</span> <a href={`mailto:${email}`}>{email}</a></li>
              <li><span>Hours:</span> Open Anytime</li>
              <li><span>Areas:</span> Mississauga, Oakville, Milton &amp; Etobicoke</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__legal">
            🍁 Proudly Canadian &nbsp;|&nbsp; 19+ ID Required on Delivery &nbsp;|&nbsp; © {new Date().getFullYear()} Bottle Route. All rights reserved.
          </p>
          <p className="footer__age-warning">
            You must be 19 years of age or older to order. Please have valid ID ready upon delivery.
          </p>
        </div>
      </div>
    </footer>
  );
}
