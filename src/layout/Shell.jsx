import { useLocation } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';
import SesameBar from '../sections/explorations/navbarOverlay/SesameBar.jsx';
import { newYearNav } from '../sections/explorations/navbarOverlay/navData.js';
import '../sections/explorations/navbarOverlay/header.css';

// Mirrors layout/theme.liquid: header-group, <main>, footer-group, cart-drawer-group.
export default function Shell({ children }) {
  // The navbar overlay exploration shows the announcement bar and menu live in production; other pages are unchanged.
  const live = useLocation().pathname.startsWith('/explorations/navbar-overlay');
  return (
    <>
      {live ? <SesameBar /> : <AnnouncementBar />}
      {live ? (
        <div className="navbar-overlay-header" style={{ display: 'contents' }}>
          <Header key="live" {...newYearNav} />
        </div>
      ) : (
        <Header />
      )}
      <main id="MainContent" className="content-for-layout focus-none" role="main" tabIndex="-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
