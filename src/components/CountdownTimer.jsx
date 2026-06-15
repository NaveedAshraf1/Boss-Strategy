import { useState, useEffect, useRef } from 'react';

function getTimeLeft(targetDate) {
  const total = targetDate - Date.now();
  if (total <= 0) return null;
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / 1000 / 60) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

/* Track viewport width so the timer can scale down on small screens */
function useIsMobile(breakpoint = 520) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= breakpoint
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);

  return isMobile;
}

/* ─────────────────────────────────────────────────────────────────────────────
   Individual unit box — animates when the value changes
───────────────────────────────────────────────────────────────────────────── */
function UnitBox({ value, label, isMobile }) {
  const prevValueRef = useRef(value);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setAnimate(true);
      const t = setTimeout(() => setAnimate(false), 300);
      prevValueRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const boxStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#1c1c2e',
    border: '1px solid rgba(212, 168, 67, 0.3)',
    borderRadius: isMobile ? '10px' : '12px',
    padding: isMobile ? '12px 6px' : '20px 16px',
    minWidth: isMobile ? '58px' : '80px',
    flex: '0 0 auto',
    position: 'relative',
    overflow: 'hidden',
  };

  const shimmer = {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(212,168,67,0.06) 0%, transparent 60%)',
    pointerEvents: 'none',
  };

  const numberStyle = {
    fontFamily: "'Playfair Display', serif",
    fontSize: isMobile ? '32px' : '48px',
    fontWeight: 700,
    color: '#d4a843',
    lineHeight: 1,
    letterSpacing: '-1px',
    transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease',
    transform: animate ? 'scale(1.18)' : 'scale(1)',
    opacity: animate ? 0.7 : 1,
    display: 'block',
    textShadow: '0 0 20px rgba(212, 168, 67, 0.4)',
  };

  const labelStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: isMobile ? '9px' : '11px',
    color: '#9a9ab0',
    textTransform: 'uppercase',
    letterSpacing: isMobile ? '1px' : '2px',
    marginTop: isMobile ? '6px' : '8px',
    fontWeight: 500,
  };

  return (
    <div style={boxStyle}>
      <div style={shimmer} />
      <span style={numberStyle}>{pad(value)}</span>
      <span style={labelStyle}>{label}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Separator colon between units
───────────────────────────────────────────────────────────────────────────── */
function Colon({ isMobile }) {
  const dotSize = isMobile ? '4px' : '5px';
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: isMobile ? '5px' : '8px',
      alignItems: 'center',
      paddingBottom: isMobile ? '18px' : '24px',
      flexShrink: 0,
    }}>
      <div style={{ width: dotSize, height: dotSize, borderRadius: '50%', background: 'rgba(212,168,67,0.5)' }} />
      <div style={{ width: dotSize, height: dotSize, borderRadius: '50%', background: 'rgba(212,168,67,0.5)' }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main CountdownTimer component
───────────────────────────────────────────────────────────────────────────── */
export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));
  const isMobile = useIsMobile();

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(targetDate));
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  /* ── Launched state ──────────────────────────────────────────────────────── */
  if (!timeLeft) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '40px 32px',
        background: 'linear-gradient(135deg, rgba(212,168,67,0.12) 0%, rgba(240,200,102,0.06) 100%)',
        border: '1px solid rgba(212,168,67,0.35)',
        borderRadius: '20px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '40px' }}>🎉</div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '28px',
          fontWeight: 700,
          color: '#d4a843',
          margin: 0,
          textShadow: '0 0 30px rgba(212,168,67,0.4)',
        }}>
          Launch Complete
        </h2>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '16px',
          color: '#f0ece8',
          margin: 0,
          letterSpacing: '0.5px',
        }}>
          Boss Signature Dining is now operational
        </p>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px',
          color: '#9a9ab0',
          margin: 0,
          fontStyle: 'italic',
        }}>
          Where Every Dish Tells a Story
        </p>
      </div>
    );
  }

  /* ── Countdown boxes ─────────────────────────────────────────────────────── */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      {/* Label above */}
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '11px',
        color: '#6a6080',
        letterSpacing: '2.5px',
        textTransform: 'uppercase',
        margin: 0,
        fontWeight: 500,
      }}>
        Grand Opening Countdown
      </p>

      {/* Units row */}
      <div style={{
        display: 'flex',
        flexWrap: 'nowrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: isMobile ? '6px' : '10px',
        maxWidth: '100%',
      }}>
        <UnitBox value={timeLeft.days} label="Days" isMobile={isMobile} />
        <Colon isMobile={isMobile} />
        <UnitBox value={timeLeft.hours} label="Hours" isMobile={isMobile} />
        <Colon isMobile={isMobile} />
        <UnitBox value={timeLeft.minutes} label="Minutes" isMobile={isMobile} />
        <Colon isMobile={isMobile} />
        <UnitBox value={timeLeft.seconds} label="Seconds" isMobile={isMobile} />
      </div>

      {/* Date badge below */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(212,168,67,0.07)',
        border: '1px solid rgba(212,168,67,0.18)',
        borderRadius: '20px',
        padding: '6px 16px',
      }}>
        <span style={{ fontSize: '13px' }}>📅</span>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          color: '#d4a843',
          fontWeight: 500,
          letterSpacing: '0.5px',
        }}>
          June 20, 2026 at 6:00 PM
        </span>
      </div>
    </div>
  );
}
