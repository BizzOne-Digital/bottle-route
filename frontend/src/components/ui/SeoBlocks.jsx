import { Link } from 'react-router-dom';
import { ShoppingBag, Phone, Star, ChevronRight } from 'lucide-react';
import { useOrderNowModal } from '../../context/OrderNowModalContext';
import usePhone from '../../hooks/usePhone';
import { telHref, formatPhone, track } from '../../utils/track';
import './SeoBlocks.css';

export function Breadcrumbs({ name }) {
  return (
    <nav className="seo-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  );
}

// Order Now / Call / Join for $9.99/month buttons, shown above the fold.
export function CtaButtons({ location = 'page' }) {
  const { openOrderNowModal } = useOrderNowModal();
  const phone = usePhone();
  return (
    <div className="seo-cta">
      <button type="button" className="btn btn-accent" onClick={openOrderNowModal}>
        <ShoppingBag size={16} /> Order Now
      </button>
      {phone && (
        <a className="btn btn-outline" href={telHref(phone)} onClick={() => track('click_to_call', { location })}>
          <Phone size={16} /> Call {formatPhone(phone)}
        </a>
      )}
      <Link className="btn btn-outline-green" to="/pricing">
        <Star size={16} /> Join for $9.99/month
      </Link>
    </div>
  );
}

export function TrustStrip() {
  return (
    <ul className="seo-trust">
      <li>Local team</li>
      <li>$5.99 delivery</li>
      <li>19+ ID checked</li>
      <li>Mississauga, Oakville, Milton, Etobicoke</li>
    </ul>
  );
}

export function MembershipBanner() {
  return (
    <Link to="/pricing" className="seo-member">
      <span><strong>Free delivery for $9.99/month.</strong> Join the Bottle Route membership.</span>
      <ChevronRight size={18} />
    </Link>
  );
}

// FAQ list: H2 heading + H3 per question. Text must match the FAQPage schema.
export function FaqList({ faqs, title = 'Frequently Asked Questions' }) {
  return (
    <div className="seo-faq">
      {title && <h2 className="section-title">{title}</h2>}
      {faqs.map(({ q, a }) => (
        <details key={q} className="seo-faq__item">
          <summary><h3>{q}</h3></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
