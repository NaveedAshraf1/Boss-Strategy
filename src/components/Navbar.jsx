import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChefHat } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Strategy', path: '/strategy' },
  { label: 'Pre-Launch', path: '/pre-launch' },
  { label: 'Launch Phase', path: '/launch' },
  { label: 'Ongoing', path: '/ongoing' },
  { label: 'All Techniques', path: '/techniques' },
];

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: '70px',
    background: 'rgba(10, 10, 15, 0.95)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(212, 168, 67, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    boxSizing: 'border-box',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    flexShrink: 0,
  },
  logoImg: {
    width: '44px',
    height: '44px',
    objectFit: 'contain',
    borderRadius: '8px',
    flexShrink: 0,
  },
  logoText: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1,
  },
  logoMain: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
    fontSize: '15px',
    color: '#ffffff',
    letterSpacing: '0.5px',
  },
  logoSub: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 600,
    fontSize: '11px',
    color: '#d4a843',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginTop: '2px',
  },
  desktopLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  link: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
    fontWeight: 500,
    color: '#9a9ab0',
    textDecoration: 'none',
    padding: '6px 14px',
    borderRadius: '6px',
    position: 'relative',
    transition: 'color 0.2s ease, background 0.2s ease',
    letterSpacing: '0.3px',
    whiteSpace: 'nowrap',
  },
  linkActive: {
    color: '#d4a843',
    background: 'rgba(212, 168, 67, 0.08)',
  },
  activeUnderline: {
    position: 'absolute',
    bottom: '-2px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '20px',
    height: '2px',
    background: 'linear-gradient(90deg, #d4a843, #f0c866)',
    borderRadius: '2px',
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: '1px solid rgba(212, 168, 67, 0.3)',
    borderRadius: '8px',
    padding: '8px',
    cursor: 'pointer',
    color: '#d4a843',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s ease',
  },
  mobileMenu: {
    position: 'fixed',
    top: '70px',
    left: 0,
    right: 0,
    background: 'rgba(10, 10, 15, 0.98)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(212, 168, 67, 0.2)',
    padding: '16px 24px 24px',
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  mobileLink: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '15px',
    fontWeight: 500,
    color: '#9a9ab0',
    textDecoration: 'none',
    padding: '12px 16px',
    borderRadius: '8px',
    transition: 'color 0.2s ease, background 0.2s ease',
    display: 'block',
  },
  mobileLinkActive: {
    color: '#d4a843',
    background: 'rgba(212, 168, 67, 0.08)',
    borderLeft: '3px solid #d4a843',
  },
  mobileDivider: {
    height: '1px',
    background: 'rgba(212, 168, 67, 0.1)',
    margin: '8px 0',
  },
};

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav style={styles.nav}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <img src="/boss-logo.png" alt="Boss Signature Dining" style={styles.logoImg} />
          <div style={styles.logoText}>
            <span style={styles.logoMain}>Boss</span>
            <span style={styles.logoSub}>Signature Dining</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        {!isMobile && (
          <ul style={styles.desktopLinks}>
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <li key={link.path} style={{ position: 'relative' }}>
                  <Link
                    to={link.path}
                    style={{
                      ...styles.link,
                      ...(active ? styles.linkActive : {}),
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.color = '#f0ece8';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.color = '#9a9ab0';
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    {link.label}
                    {active && <span style={styles.activeUnderline} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button
            style={{ ...styles.hamburger, display: 'flex' }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </nav>

      {/* Mobile Dropdown */}
      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <div style={styles.mobileDivider} />
          {NAV_LINKS.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  ...styles.mobileLink,
                  ...(active ? styles.mobileLinkActive : {}),
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <div style={styles.mobileDivider} />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
          }}>
            <ChefHat size={14} color="#6a6080" />
            <span style={{ fontSize: '12px', color: '#6a6080', fontFamily: "'Inter', sans-serif" }}>
              Boss Signature Dining · 2026
            </span>
          </div>
        </div>
      )}
    </>
  );
}
