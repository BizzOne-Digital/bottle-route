import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import MobileActionBar from './MobileActionBar';

export default function PublicLayout() {
  return (
    <div className="site">
      <Navbar />
      <Outlet />
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
    </div>
  );
}
