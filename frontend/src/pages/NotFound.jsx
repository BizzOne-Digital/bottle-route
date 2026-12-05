import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import './LandingPage.css';

export default function NotFound() {
  return (
    <main className="landing">
      <Seo title="Page Not Found | Bottle Route" description="This page could not be found." noindex />
      <section className="landing__hero">
        <div className="container">
          <h1 className="section-title">Page not found</h1>
          <p className="landing__intro">The page you are looking for does not exist or has moved.</p>
          <div className="landing__links">
            <Link to="/" className="btn btn-accent">Go to homepage</Link>
            <Link to="/shop" className="btn btn-outline-green">Shop products</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
