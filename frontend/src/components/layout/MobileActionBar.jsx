import { ShoppingBag, Phone } from 'lucide-react';
import { useOrderNowModal } from '../../context/OrderNowModalContext';
import usePhone from '../../hooks/usePhone';
import { telHref, track } from '../../utils/track';
import '../ui/SeoBlocks.css';

export default function MobileActionBar() {
  const { openOrderNowModal } = useOrderNowModal();
  const phone = usePhone();
  return (
    <div className="mobile-bar">
      <button type="button" className="btn btn-accent" onClick={openOrderNowModal}>
        <ShoppingBag size={16} /> Order
      </button>
      {phone ? (
        <a className="btn btn-outline" href={telHref(phone)} onClick={() => track('click_to_call', { location: 'mobile_bar' })}>
          <Phone size={16} /> Call
        </a>
      ) : (
        <a className="btn btn-outline" href="/contact">Contact</a>
      )}
    </div>
  );
}
