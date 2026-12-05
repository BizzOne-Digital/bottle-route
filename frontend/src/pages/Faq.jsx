import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Breadcrumbs, CtaButtons, FaqList } from '../components/ui/SeoBlocks';
import { GENERAL_FAQS, CITY_PAGES } from '../seo/seoData';
import './LandingPage.css';

export default function Faq() {
  return (
    <main className="landing">
      <Seo path="/faq" />
      <section className="landing__hero">
        <div className="container">
          <Breadcrumbs name="FAQ" />
          <p className="section-eyebrow">Help Centre</p>
          <h1 className="section-title">Alcohol Delivery Questions and Answers</h1>
          <p className="landing__intro">
            Everything you need to know about ordering alcohol for delivery with Bottle Route in Mississauga,
            Oakville, Milton and Etobicoke: ID rules, fees, membership and delivery areas.
          </p>
          <CtaButtons location="faq" />
        </div>
      </section>
      <section className="section landing__section">
        <div className="container">
          <FaqList faqs={GENERAL_FAQS} title="Common questions" />
          <p className="landing__note">
            Still have a question? <Link to="/contact">Contact our team</Link> or see <Link to="/pricing">delivery pricing</Link>.
          </p>
          <div className="landing__links landing__links--small">
            {CITY_PAGES.map((c) => <Link key={c.path} to={c.path}>Alcohol delivery {c.label}</Link>)}
          </div>
        </div>
      </section>
    </main>
  );
}
