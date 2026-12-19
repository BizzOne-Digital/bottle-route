import { useState } from 'react';
import { X } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import './Gallery.css';
import Seo from '../components/Seo';
import { useOrderNowModal } from '../context/OrderNowModalContext';

// Placeholder gallery items — replace with real Cloudinary URLs once uploaded
const GALLERY = [
  { id: 1, category: 'products', src: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80', alt: 'Premium whisky bottles ready for delivery' },
  { id: 2, category: 'products', src: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=600&q=80', alt: 'A selection of vodka for home delivery' },
  { id: 3, category: 'lifestyle', src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', alt: 'Drinks for a night in with friends' },
  { id: 4, category: 'products', src: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80', alt: 'Tequila bottles delivered to your door' },
  { id: 5, category: 'delivery', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', alt: 'A Bottle Route order on its way' },
  { id: 6, category: 'lifestyle', src: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80', alt: 'Party drinks delivered for a celebration' },
  { id: 7, category: 'products', src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80', alt: 'Craft spirits from our shop' },
  { id: 8, category: 'delivery', src: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80', alt: 'Fast local delivery across Mississauga and nearby' },
  { id: 9, category: 'lifestyle', src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80', alt: 'A home bar setup with mixers and glasses' },
];

const TABS = ['all', 'products', 'lifestyle', 'delivery'];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const { openOrderNowModal } = useOrderNowModal();

  const filtered = activeTab === 'all' ? GALLERY : GALLERY.filter(g => g.category === activeTab);

  return (
    <main className="gallery-page">
      <Seo path="/gallery" />
      {/* Hero */}
      <section className="gallery-page__hero">
        <div className="gallery-page__hero-bg" />
        <Reveal className="container gallery-page__hero-content">
          <p className="section-eyebrow">Our World</p>
          <h1 className="section-title">BOTTLE ROUTE GALLERY</h1>
          <p className="gallery-page__sub">A look inside Bottle Route — our products, our deliveries, our vibe.</p>
        </Reveal>
      </section>

      <section className="section gallery-page__main">
        <div className="container">
          <h2 className="section-title gallery-page__h2">Products, parties and deliveries</h2>
          <p className="gallery-page__intro">
            A look at the drinks, snacks and deliveries from Bottle Route, serving Mississauga, Oakville,
            Milton and Etobicoke. Like what you see?{' '}
            <button type="button" className="btn btn-accent gallery-page__order" onClick={openOrderNowModal}>Order Now</button>
          </p>
          {/* Filter tabs */}
          <div className="gallery-page__tabs">
            {TABS.map(t => (
              <button
                key={t}
                className={`gallery-page__tab${activeTab === t ? ' gallery-page__tab--active' : ''}`}
                onClick={() => setActiveTab(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <Reveal>
            <div className="gallery-page__grid">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="gallery-page__item"
                  onClick={() => setLightbox(item)}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <p className="gallery-page__caption">{item.alt}</p>
                  <div className="gallery-page__item-overlay">
                    <span>{item.alt}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="gallery-lightbox" onClick={() => setLightbox(null)}>
          <button className="gallery-lightbox__close" onClick={() => setLightbox(null)}>
            <X size={22} />
          </button>
          <img
            src={lightbox.src.replace('w=600', 'w=1200')}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="gallery-lightbox__caption">{lightbox.alt}</p>
        </div>
      )}
    </main>
  );
}
