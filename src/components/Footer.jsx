import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Globe, MapPin, Phone, Mail } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Marketing Strategy', path: '/strategy' },
  { label: 'Pre-Launch Phase', path: '/pre-launch' },
  { label: 'Launch Phase', path: '/launch' },
  { label: 'Ongoing Strategy', path: '/ongoing' },
  { label: 'All Techniques', path: '/techniques' },
];

const CONTACT_INFO = [
  { Icon: MapPin, text: 'Fine Dining Experience · Coming 2026' },
  { Icon: Phone, text: '+1 (555) BSD-DINE' },
  { Icon: Mail, text: 'hello@bosssignaturedining.com' },
];

const HOURS = [
  ['Monday – Thursday', '12pm – 10pm'],
  ['Friday – Saturday', '12pm – 11pm'],
  ['Sunday',            '1pm – 9pm'],
];

const SOCIAL = [
  { Icon: Camera, label: 'Instagram' },
  { Icon: Globe, label: 'Facebook' },
];

export default function Footer() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  /* ── Hover helpers ─────────────────────────────────────────────────────── */
  const socialEnter = (e) => {
    e.currentTarget.style.background = 'rgba(212,168,67,0.18)';
    e.currentTarget.style.borderColor = 'rgba(212,168,67,0.5)';
    e.currentTarget.style.color = '#d4a843';
  };
  const socialLeave = (e) => {
    e.currentTarget.style.background = 'rgba(212,168,67,0.08)';
    e.currentTarget.style.borderColor = 'rgba(212,168,67,0.2)';
    e.currentTarget.style.color = '#9a9ab0';
  };

  /* ── Shared styles ─────────────────────────────────────────────────────── */
  const colHeader = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '15px',
    fontWeight: 700,
    color: '#f0ece8',
    marginBottom: '20px',
    paddingBottom: '12px',
    borderBottom: '1px solid rgba(212,168,67,0.15)',
    letterSpacing: '0.5px',
  };

  return (
    <footer style={{
      background: '#0d0d18',
      borderTop: '1px solid rgba(212,168,67,0.15)',
      fontFamily: "'Inter', sans-serif",
    }}>

      {/* ── Main 3-column grid ────────────────────────────────────────────── */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '60px 40px 48px',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr 1fr',
        gap: isMobile ? '48px' : '48px',
        boxSizing: 'border-box',
      }}>

        {/* ── Col 1: Brand ───────────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Logo row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/boss-logo.png"
              alt="Boss Signature Dining"
              style={{ width: '56px', height: '56px', objectFit: 'contain', borderRadius: '10px', flexShrink: 0 }}
            />
            <div style={{ lineHeight: 1.15 }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700, fontSize: '18px', color: '#f0ece8', letterSpacing: '0.5px',
              }}>Boss</div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600, fontSize: '11px', color: '#d4a843',
                letterSpacing: '2px', textTransform: 'uppercase',
              }}>Signature Dining</div>
            </div>
          </div>

          {/* Tagline */}
          <p style={{
            fontSize: '14px', color: '#9a9ab0', lineHeight: 1.6, fontStyle: 'italic',
            borderLeft: '2px solid rgba(212,168,67,0.4)', paddingLeft: '14px', margin: 0,
          }}>
            Where Every Dish Tells a Story
          </p>

          {/* Description */}
          <p style={{ fontSize: '13px', color: '#6a6080', lineHeight: 1.7, maxWidth: '300px', margin: 0 }}>
            Premium fine dining establishment targeting affluent diners seeking culinary excellence. Operational launch: June 20, 2026.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {SOCIAL.map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label}
                style={{
                  width: '38px', height: '38px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(212,168,67,0.08)',
                  border: '1px solid rgba(212,168,67,0.2)',
                  borderRadius: '8px',
                  color: '#9a9ab0',
                  transition: 'all 0.25s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={socialEnter}
                onMouseLeave={socialLeave}
              >
                <Icon size={16} />
              </a>
            ))}
            {/* TikTok */}
            <a href="#" aria-label="TikTok"
              style={{
                width: '38px', height: '38px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(212,168,67,0.08)',
                border: '1px solid rgba(212,168,67,0.2)',
                borderRadius: '8px',
                color: '#9a9ab0',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={socialEnter}
              onMouseLeave={socialLeave}
            >
              <span style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1 }}>Tt</span>
            </a>
          </div>
        </div>

        {/* ── Col 2: Quick Links ──────────────────────────────────────────── */}
        <div>
          <div style={colHeader}>Quick Links</div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {QUICK_LINKS.map(({ label, path }) => (
              <li key={path}>
                <Link to={path}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '7px 0',
                    fontSize: '13px', color: '#9a9ab0',
                    textDecoration: 'none',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#d4a843'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#9a9ab0'; }}
                >
                  <span style={{
                    width: '4px', height: '4px', borderRadius: '50%',
                    background: '#d4a843', opacity: 0.6, flexShrink: 0,
                    display: 'inline-block',
                  }} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Contact & Hours ──────────────────────────────────────── */}
        <div>
          <div style={colHeader}>Contact &amp; Hours</div>

          {CONTACT_INFO.map(({ Icon, text }) => (
            <div key={text} style={{
              display: 'flex', alignItems: 'flex-start', gap: '12px',
              padding: '10px 0',
              borderBottom: '1px solid rgba(255,255,255,0.03)',
            }}>
              <div style={{
                width: '30px', height: '30px', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(212,168,67,0.08)', borderRadius: '6px',
              }}>
                <Icon size={14} color="#d4a843" />
              </div>
              <span style={{ fontSize: '13px', color: '#9a9ab0', lineHeight: 1.5 }}>{text}</span>
            </div>
          ))}

          {/* Opening hours box */}
          <div style={{
            marginTop: '20px',
            background: 'rgba(212,168,67,0.06)',
            border: '1px solid rgba(212,168,67,0.15)',
            borderRadius: '10px',
            padding: '14px 16px',
          }}>
            <div style={{
              fontSize: '11px', color: '#d4a843', letterSpacing: '1.5px',
              textTransform: 'uppercase', fontWeight: 600, marginBottom: '10px',
            }}>Opening Hours</div>
            {HOURS.map(([day, time]) => (
              <div key={day} style={{
                display: 'flex', justifyContent: 'space-between',
                fontSize: '12px', color: '#9a9ab0', padding: '3px 0',
              }}>
                <span>{day}</span>
                <span style={{ color: '#d4a843', fontWeight: 500 }}>{time}</span>
              </div>
            ))}
            <div style={{
              marginTop: '10px', paddingTop: '10px',
              borderTop: '1px solid rgba(212,168,67,0.15)',
              fontSize: '11px', color: '#d4a843', fontStyle: 'italic', textAlign: 'center',
            }}>
              🗓 Grand Opening · June 20, 2026
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <div style={{ borderTop: '1px solid rgba(212,168,67,0.1)' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          padding: '20px 40px',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          boxSizing: 'border-box',
        }}>
          <p style={{
            fontSize: '12px', color: '#6a6080', margin: 0,
            textAlign: isMobile ? 'center' : 'left',
          }}>
            © 2026{' '}
            <span style={{ color: '#d4a843', fontWeight: 500 }}>Boss Signature Dining</span>.
            {' '}All rights reserved.{' '}
            <span style={{ color: '#4a4060' }}>|</span>{' '}
            Marketing Strategy by{' '}
            <span style={{ color: '#d4a843', fontWeight: 500 }}>[BSD Team]</span>
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Terms of Use'].map((label) => (
              <a key={label} href="#"
                style={{ fontSize: '12px', color: '#6a6080', textDecoration: 'none', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#d4a843'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#6a6080'; }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
