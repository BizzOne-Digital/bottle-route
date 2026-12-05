import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo';
import Reveal from '../components/ui/Reveal';
import { Breadcrumbs, CtaButtons, TrustStrip, MembershipBanner, FaqList } from '../components/ui/SeoBlocks';
import { LANDING_PAGES, CITY_PAGES, CATEGORY_PAGES } from '../seo/seoData';
import './LandingPage.css';

const HOW = [
  { t: 'Choose', d: 'Browse beer, wine, spirits, mixers and snacks online, or call us to order.' },
  { t: 'Pay', d: 'Check out securely. Delivery is a flat $5.99, or free with a membership.' },
  { t: 'Show ID', d: 'Show valid government photo ID at the door. Every delivery is 19+ only.' },
];

const DELIVER = [
  { to: '/beer-delivery', t: 'Beer', d: 'Cases, tall cans, craft beer and coolers.' },
  { to: '/wine-delivery', t: 'Wine', d: 'Red, white, rosé and sparkling.' },
  { to: '/liquor-delivery', t: 'Liquor', d: 'Whisky, vodka, tequila, rum, gin and brandy.' },
  { to: '/services', t: 'Snacks & mixers', d: 'Soft drinks, ice, chips and party supplies.' },
];

export default function LandingPage() {
  const { pathname } = useLocation();
  const page = LANDING_PAGES[pathname];
  if (!page) return null;
  const isCity = page.type === 'city';
  const otherCities = CITY_PAGES.filter((c) => c.path !== pathname);

  return (
    <main className="landing">
      <Seo path={pathname} />

      <section className="landing__hero">
        <div className="container">
          <Breadcrumbs name={page.h1} />
          <p className="section-eyebrow">{page.eyebrow}</p>
          <h1 className="section-title">{page.h1}</h1>
          <p className="landing__value">$5.99 delivery · Free with $9.99/month membership · 19+ ID required at delivery</p>
          <p className="landing__intro">{page.intro}</p>
          <CtaButtons location={pathname} />
          <TrustStrip />
        </div>
      </section>

      {isCity ? (
        <section className="section landing__section">
          <div className="container">
            <h2 className="section-title">What we deliver in {page.city}</h2>
            <div className="landing__cards">
              {DELIVER.map((c) => (
                <Link key={c.to} to={c.to} className="landing__card">
                  <h3>{c.t} delivery</h3>
                  <p>{c.d}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="section landing__section">
          <div className="container">
            <h2 className="section-title">What you can order</h2>
            <ul className="landing__chips">
              {page.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="landing__links">
              {(page.shopLinks || [{ label: `Shop ${page.h1.toLowerCase().replace(' delivery', '')}`, href: page.shopLink }]).map((l) => (
                <Link key={l.href} to={l.href} className="btn btn-outline-green">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section landing__section landing__section--alt">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <ol className="landing__steps">
            {HOW.map((s, i) => (
              <li key={s.t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {isCity ? (
        <section className="section landing__section">
          <div className="container">
            <h2 className="section-title">Neighbourhoods we serve in {page.city}</h2>
            <ul className="landing__chips">
              {page.neighbourhoods.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <p className="landing__note">{page.localNote}</p>
          </div>
        </section>
      ) : (
        <section className="section landing__section">
          <div className="container">
            <h2 className="section-title">Delivery areas</h2>
            <div className="landing__links">
              {CITY_PAGES.map((c) => (
                <Link key={c.path} to={c.path} className="btn btn-outline-green">Alcohol delivery {c.label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section landing__section landing__section--alt">
        <div className="container">
          <h2 className="section-title">Delivery fees{isCity ? ` in ${page.city}` : ''}</h2>
          <table className="landing__table">
            <tbody>
              <tr><th scope="row">Standard delivery</th><td>$5.99 per order</td></tr>
              <tr><th scope="row">Membership</th><td>$9.99/month, free delivery</td></tr>
              <tr><th scope="row">Age requirement</th><td>19+ with valid government photo ID</td></tr>
              <tr><th scope="row">Areas</th><td>Mississauga, Oakville, Milton, Etobicoke</td></tr>
            </tbody>
          </table>
          <p className="landing__note">See full details on our <Link to="/pricing">delivery pricing page</Link> or read the <Link to="/faq">alcohol delivery FAQ</Link>.</p>
        </div>
      </section>

      <section className="section landing__section">
        <div className="container">
          <h2 className="section-title">Why order from Bottle Route</h2>
          <ul className="landing__why">
            <li>Flat $5.99 delivery fee, or free delivery with a $9.99/month membership.</li>
            <li>One local team serving Mississauga, Oakville, Milton and Etobicoke.</li>
            <li>Beer, wine, spirits, snacks and mixers in a single order.</li>
            <li>Responsible service: every order is ID-checked at the door.</li>
          </ul>
          <MembershipBanner />
        </div>
      </section>

      {isCity && page.guide && (
        <section className="section-sm landing__section">
          <div className="container">
            <h2 className="section-title">Guides for {page.city}</h2>
            <p className="landing__note">Read our local guide: <Link to={page.guide.href}>{page.guide.label}</Link>.</p>
          </div>
        </section>
      )}

      <section className="section landing__section landing__section--alt">
        <div className="container">
          <FaqList faqs={page.faqs} title={isCity ? `FAQs about alcohol delivery in ${page.city}` : `${page.h1} FAQs`} />
        </div>
      </section>

      <section className="section landing__section landing__bottom">
        <Reveal className="container">
          <h2 className="section-title">Ready to order?</h2>
          <CtaButtons location={`${pathname}-bottom`} />
          <div className="landing__links landing__links--small">
            {(isCity ? otherCities : CITY_PAGES).map((c) => (
              <Link key={c.path} to={c.path}>Alcohol delivery {c.label}</Link>
            ))}
            {CATEGORY_PAGES.filter((c) => c.path !== pathname).map((c) => (
              <Link key={c.path} to={c.path}>{c.label}</Link>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
