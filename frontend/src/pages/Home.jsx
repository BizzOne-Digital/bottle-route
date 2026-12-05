import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Package, Zap, Clock, Star } from 'lucide-react';
import Hero from '../components/sections/Hero';
import ProductCard from '../components/ui/ProductCard';
import Reveal from '../components/ui/Reveal';
import { productsApi } from '../utils/api';
import { useOrderNowModal } from '../context/OrderNowModalContext';
import './Home.css';
import Seo from '../components/Seo';
import { FaqList, MembershipBanner } from '../components/ui/SeoBlocks';
import { CITY_PAGES, HOME_FAQS } from '../seo/seoData';

const HOW_IT_WORKS = [
  { step: '01', title: 'Choose', desc: 'Browse our wide selection of drinks & essentials.', icon: Package },
  { step: '02', title: 'Order', desc: 'Place your order quickly & securely online.', icon: Zap },
  { step: '03', title: 'Delivered', desc: 'We deliver your order right to your door.', icon: Clock },
];

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [regularsFavourites, setRegularsFavourites] = useState([]);
  const [premiumProducts, setPremiumProducts] = useState([]);
  const { openOrderNowModal } = useOrderNowModal();

  useEffect(() => {
    productsApi.getAll()
      .then(({ data }) => setFeaturedProducts(data.data))
      .catch(() => {});
    productsApi.getAll({ regularsFavourite: true })
      .then(({ data }) => setRegularsFavourites(data.data))
      .catch(() => {});
    productsApi.getAll({ premium: true })
      .then(({ data }) => setPremiumProducts(data.data))
      .catch(() => {});
  }, []);

  return (
    <main className="home">
      <Seo path="/" />
      <Hero />

      {/* How it works */}
      <section className="section home__how">
        <div className="container">
          <Reveal>
            <div className="home__how-header">
              <p className="section-eyebrow">Simple Process</p>
              <h2 className="section-title">HOW IT WORKS</h2>
            </div>
          </Reveal>
          <div className="home__how-grid">
            {HOW_IT_WORKS.map(({ step, title, desc, icon: Icon }, i) => (
              <Reveal key={step} delay={i * 80}>
                <div className="home__how-card">
                  <div className="home__how-step">{step}</div>
                  <div className="home__how-icon"><Icon size={24} /></div>
                  <h3 className="home__how-title">{title}</h3>
                  <p className="home__how-desc">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="section home__featured">
          <div className="container">
            <Reveal>
              <div className="home__featured-header">
                <div>
                  <p className="section-eyebrow">Full Selection</p>
                  <h2 className="section-title">OUR PRODUCTS</h2>
                </div>
                <Link to="/shop" className="btn btn-outline-green">
                  View All <ChevronRight size={16} />
                </Link>
              </div>
            </Reveal>
            <div className="home__products-grid">
              {featuredProducts.map((p, i) => (
                <Reveal key={p._id} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regulars' Favourite */}
      {regularsFavourites.length > 0 && (
        <section className="section home__regulars">
          <div className="container">
            <Reveal>
              <div className="home__regulars-header">
                <div>
                  <p className="section-eyebrow">Customer Favourites</p>
                  <h2 className="section-title">OUR REGULARS' FAVOURITE</h2>
                  <p className="home__regulars-sub">We keep favourite products for our regular customers.</p>
                </div>
              </div>
            </Reveal>
            <div className="home__products-grid">
              {regularsFavourites.map((p, i) => (
                <Reveal key={p._id} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Premium Selection */}
      {premiumProducts.length > 0 && (
        <section className="section home__premium">
          <div className="container">
            <Reveal>
              <div className="home__premium-header">
                <div>
                  <p className="section-eyebrow">Top Shelf</p>
                  <h2 className="section-title">PREMIUM SELECTION</h2>
                </div>
              </div>
            </Reveal>
            <div className="home__products-grid">
              {premiumProducts.map((p, i) => (
                <Reveal key={p._id} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SEO: what we deliver, areas, pricing */}
      <section className="section home__seo">
        <div className="container home__seo-grid">
          <div>
            <p className="section-eyebrow">Local Alcohol Delivery</p>
            <h2 className="section-title">Late night alcohol delivery in Mississauga and nearby</h2>
            <p>
              Bottle Route is a local alcohol and convenience delivery service for Mississauga, Oakville, Milton and
              Etobicoke. When the store is closed or you simply do not want to leave home, order beer, wine, spirits,
              mixers and snacks online and we bring everything to your door in one delivery. Our team knows the area,
              from Port Credit and Erin Mills to Glen Abbey, Hawthorne Village and Mimico.
            </p>
            <p>
              Ordering is simple: pick your drinks, check out, and show valid government photo ID when the driver
              arrives. Every delivery is 19+ only, and the person receiving the order must be the adult who shows ID.
            </p>
          </div>
          <div>
            <h2 className="section-title">What we deliver</h2>
            <ul className="home__seo-list">
              <li><Link to="/beer-delivery">Beer delivery</Link>: lagers, IPAs, tall cans, cases and coolers.</li>
              <li><Link to="/wine-delivery">Wine delivery</Link>: red, white, rosé and sparkling for dinners and celebrations.</li>
              <li><Link to="/liquor-delivery">Liquor delivery</Link>: whisky, vodka, tequila, rum, gin and brandy.</li>
              <li><Link to="/services">Snacks and convenience</Link>: mixers, soft drinks, ice, chips and party supplies.</li>
            </ul>
          </div>
        </div>

        <div className="container home__seo-areas">
          <h2 className="section-title">Areas we serve</h2>
          <p>We currently deliver to four areas. Choose yours to see local neighbourhoods, fees and FAQs.</p>
          <div className="home__seo-links">
            {CITY_PAGES.map((c) => (
              <Link key={c.path} to={c.path} className="btn btn-outline-green">Alcohol delivery {c.label}</Link>
            ))}
          </div>
        </div>

        <div className="container home__seo-areas">
          <h2 className="section-title">Pricing and membership</h2>
          <p>
            Standard delivery is a flat $5.99 per order. If you order often, the Bottle Route membership gives you free
            delivery for $9.99 a month. Product prices are shown in the <Link to="/shop">shop</Link>, and full details are on
            our <Link to="/pricing">pricing page</Link>.
          </p>
          <MembershipBanner />
        </div>

        <div className="container home__seo-areas">
          <FaqList faqs={HOME_FAQS} title="Alcohol delivery FAQs" />
          <p className="home__seo-more">More answers on our <Link to="/faq">alcohol delivery FAQ</Link> page, or read the latest <Link to="/blog">local guides</Link>.</p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home__cta-banner">
        <div className="home__cta-banner-bg" />
        <Reveal className="container home__cta-content">
          <div>
            <h2 className="home__cta-headline">
              THE NIGHT<br />
              <span className="text-accent">DOESN'T HAVE TO STOP.</span>
            </h2>
            <p>We bring the good stuff. You keep the night going.</p>
          </div>
          <div className="home__cta-right">
            <div className="home__cta-badge">
              <Star size={20} fill="currentColor" />
              <div>
                <p className="home__cta-badge-title">Fast Delivery</p>
                <p className="home__cta-badge-sub">Top Shelf. Your Route.</p>
              </div>
            </div>
            <button type="button" onClick={openOrderNowModal} className="btn btn-accent">Order Now →</button>
          </div>
        </Reveal>
      </section>

      {/* Trust pillars */}
      <section className="section-sm home__pillars">
        <div className="container home__pillars-grid">
          {[
            { icon: '⚡', title: 'Fast Delivery', desc: 'Quick delivery right to your door.' },
            { icon: '🍾', title: 'Wide Selection', desc: 'Top brands & local favourites.' },
            { icon: '📱', title: 'Easy Ordering', desc: 'Simple, secure & hassle-free.' },
            { icon: '🍔', title: 'Food Delivery', desc: 'Order food alongside your drinks.' },
            { icon: '📍', title: 'Local Service', desc: 'Proudly serving Mississauga, Oakville, Milton & Etobicoke.' },
          ].map(({ icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="home__pillar">
                <span className="home__pillar-icon">{icon}</span>
                <h4 className="home__pillar-title">{title}</h4>
                <p className="home__pillar-desc">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
