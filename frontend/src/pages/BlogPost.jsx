import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BlogContent from '../components/ui/BlogContent';
import { blogsApi } from '../utils/api';
import { formatDate } from './Blog';
import Seo from '../components/Seo';
import { SITE_URL, CITY_PAGES } from '../seo/seoData';
import { useOrderNowModal } from '../context/OrderNowModalContext';
import './Blog.css';

const withBrand = (t = '') => `${String(t).replace(/(\s*\|\s*Bottle Route)+\s*$/i, '').trim()} | Bottle Route`;

// Pick the city/category landing pages a post should link to, based on its title/slug.
function relatedPages(post) {
  const text = `${post.title} ${post.slug}`.toLowerCase();
  const links = [];
  CITY_PAGES.forEach((c) => { if (text.includes(c.label.toLowerCase())) links.push({ to: c.path, label: `Alcohol delivery in ${c.label}` }); });
  if (text.includes('wine')) links.push({ to: '/wine-delivery', label: 'Wine delivery' });
  if (text.includes('beer')) links.push({ to: '/beer-delivery', label: 'Beer delivery' });
  if (/liquor|whisky|vodka|tequila|spirit/.test(text)) links.push({ to: '/liquor-delivery', label: 'Liquor delivery' });
  return links.length ? links : CITY_PAGES.map((c) => ({ to: c.path, label: `Alcohol delivery in ${c.label}` }));
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState('loading');
  const { openOrderNowModal } = useOrderNowModal();

  useEffect(() => {
    setStatus('loading');
    blogsApi.getBySlug(slug)
      .then(({ data }) => {
        setPost(data.data);
        setStatus('ok');
      })
      .catch(() => setStatus('missing'));
  }, [slug]);

  if (status !== 'ok') {
    return (
      <main className="blog">
        {status === 'missing' && <Seo title="Post Not Found | Bottle Route" noindex />}
        <section className="blog__hero">
          <div className="container">
            <p className="blog__empty">{status === 'loading' ? 'Loading...' : 'This post could not be found.'}</p>
            {status === 'missing' && <Link to="/blog" className="blog-post__back"><ArrowLeft size={16} /> Back to blog</Link>}
          </div>
        </section>
      </main>
    );
  }

  const path = `/blog/${post.slug || slug}`;
  const published = post.publishedAt || post.createdAt;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription || post.excerpt || '',
        datePublished: published,
        dateModified: post.updatedAt || published,
        author: { '@type': 'Person', name: post.author || 'Bottle Route' },
        publisher: { '@id': `${SITE_URL}/#business` },
        ...(post.coverImage ? { image: post.coverImage } : {}),
        mainEntityOfPage: `${SITE_URL}${path}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <main className="blog">
      <Seo
        path={path}
        title={withBrand(post.metaTitle || post.title)}
        description={post.metaDescription || post.excerpt}
        image={post.coverImage && post.coverImage.startsWith('/') ? post.coverImage : undefined}
        schema={schema}
      />
      <article className="blog-post container">
        <Link to="/blog" className="blog-post__back"><ArrowLeft size={16} /> Back to blog</Link>
        <p className="blog-card__date">{formatDate(post.publishedAt || post.createdAt)} · {post.author}</p>
        <h1 className="blog-post__title">{post.title}</h1>
        {post.coverImage && <img className="blog-post__cover" src={post.coverImage} alt={post.title} />}
        <BlogContent content={post.content} />
        <aside className="blog-post__related">
          <h2>Order alcohol delivery near you</h2>
          <ul>
            {relatedPages(post).map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
            <li><Link to="/pricing">Delivery pricing</Link></li>
          </ul>
          <button type="button" className="btn btn-accent" onClick={openOrderNowModal}>Order now</button>
        </aside>
      </article>
    </main>
  );
}
