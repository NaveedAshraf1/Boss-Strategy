import { useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   Icon emoji map  (iconName → emoji)
───────────────────────────────────────────────────────────────────────────── */
const ICON_MAP = {
  Share2:      '📱',
  MapPin:      '📍',
  FileText:    '📄',
  Calendar:    '📅',
  Users:       '👥',
  Target:      '🎯',
  Camera:      '📸',
  Mail:        '📧',
  Heart:       '❤️',
  Handshake:   '🤝',
};

/* ─────────────────────────────────────────────────────────────────────────────
   Phase badge config
───────────────────────────────────────────────────────────────────────────── */
const PHASE_CONFIG = {
  'pre-launch': { label: 'Pre-Launch', color: '#d4a843', bg: 'rgba(212,168,67,0.12)', border: 'rgba(212,168,67,0.3)' },
  'launch':     { label: 'Launch',     color: '#e07b39', bg: 'rgba(224,123,57,0.12)', border: 'rgba(224,123,57,0.3)' },
  'ongoing':    { label: 'Ongoing',    color: '#4caf8a', bg: 'rgba(76,175,138,0.12)', border: 'rgba(76,175,138,0.3)' },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Helper: hex → "r, g, b"
───────────────────────────────────────────────────────────────────────────── */
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(', ');
}

/* ─────────────────────────────────────────────────────────────────────────────
   PhaseBadge
───────────────────────────────────────────────────────────────────────────── */
function PhaseBadge({ phaseId }) {
  const cfg = PHASE_CONFIG[phaseId];
  if (!cfg) return null;
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '2px 8px',
      borderRadius: '10px',
      fontSize: '10px',
      fontWeight: 600,
      fontFamily: "'Inter', sans-serif",
      color: cfg.color,
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      letterSpacing: '0.3px',
      whiteSpace: 'nowrap',
    }}>
      {cfg.label}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   TechniqueCard — main export
   Props: { technique, isActive, onClick }
───────────────────────────────────────────────────────────────────────────── */
export default function TechniqueCard({ technique, isActive, onClick }) {
  const [hovered, setHovered] = useState(false);

  const rgb = hexToRgb(technique.color);
  const emoji = ICON_MAP[technique.iconName] || '⭐';
  const subCount = technique.subTechniques?.length ?? 0;

  /* ── Dynamic styles based on state ──────────────────────────────────────── */
  const cardStyle = {
    position: 'relative',
    background: isActive
      ? `rgba(${rgb}, 0.07)`
      : hovered
      ? 'rgba(28, 28, 48, 1)'
      : '#1c1c2e',
    border: isActive
      ? `1px solid rgba(${rgb}, 0.55)`
      : hovered
      ? `1px solid rgba(${rgb}, 0.3)`
      : `1px solid rgba(255,255,255,0.06)`,
    borderLeft: `4px solid ${isActive || hovered ? technique.color : `rgba(${rgb}, 0.35)`}`,
    borderRadius: '16px',
    padding: '24px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    transform: hovered && !isActive ? 'translateY(-4px)' : 'translateY(0)',
    boxShadow: isActive
      ? `0 8px 32px rgba(${rgb}, 0.25), 0 2px 8px rgba(${rgb}, 0.12), inset 0 1px 0 rgba(${rgb}, 0.1)`
      : hovered
      ? `0 8px 24px rgba(${rgb}, 0.15), 0 2px 8px rgba(0,0,0,0.3)`
      : '0 2px 8px rgba(0,0,0,0.2)',
    fontFamily: "'Inter', sans-serif",
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    userSelect: 'none',
  };

  /* ── Active indicator top-right glow dot ─────────────────────────────── */
  const activeDot = isActive ? (
    <div style={{
      position: 'absolute',
      top: '16px',
      right: '16px',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: technique.color,
      boxShadow: `0 0 8px rgba(${rgb}, 0.8)`,
    }} />
  ) : null;

  return (
    <div
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      {activeDot}

      {/* ── Top row: icon + name ──────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        {/* Icon circle */}
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          background: isActive
            ? `rgba(${rgb}, 0.2)`
            : `rgba(${rgb}, 0.1)`,
          border: `1px solid rgba(${rgb}, ${isActive ? 0.4 : 0.2})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px',
          flexShrink: 0,
          transition: 'all 0.3s ease',
          boxShadow: isActive ? `0 0 12px rgba(${rgb}, 0.25)` : 'none',
        }}>
          {emoji}
        </div>

        {/* Name + sub-technique pill */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '15px',
            fontWeight: 700,
            color: isActive ? technique.color : '#f0ece8',
            lineHeight: 1.25,
            marginBottom: '6px',
            transition: 'color 0.3s ease',
          }}>
            {technique.name}
          </div>
          {subCount > 0 && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '2px 8px',
              borderRadius: '10px',
              fontSize: '10px',
              fontWeight: 600,
              color: technique.color,
              background: `rgba(${rgb}, 0.1)`,
              border: `1px solid rgba(${rgb}, 0.25)`,
              letterSpacing: '0.3px',
            }}>
              {subCount} sub-technique{subCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* ── Description ───────────────────────────────────────────────────── */}
      <p style={{
        fontSize: '13px',
        color: '#9a9ab0',
        lineHeight: 1.65,
        margin: 0,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {technique.description}
      </p>

      {/* ── Phase badges ──────────────────────────────────────────────────── */}
      {technique.phases?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {technique.phases.map((phaseId) => (
            <PhaseBadge key={phaseId} phaseId={phaseId} />
          ))}
        </div>
      )}

      {/* ── Divider ───────────────────────────────────────────────────────── */}
      <div style={{
        height: '1px',
        background: `linear-gradient(90deg, rgba(${rgb}, 0.25), rgba(255,255,255,0.04), transparent)`,
        borderRadius: '1px',
      }} />

      {/* ── Stats row ─────────────────────────────────────────────────────── */}
      {technique.stats?.length > 0 && (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4px 16px',
        }}>
          {technique.stats.map((stat, i) => (
            <div key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1px',
            }}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '15px',
                fontWeight: 700,
                color: technique.color,
                lineHeight: 1,
              }}>
                {stat.value}
              </span>
              <span style={{
                fontSize: '10px',
                color: '#6a6080',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontWeight: 500,
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* ── Bottom CTA hint ───────────────────────────────────────────────── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '4px',
        marginTop: '-4px',
      }}>
        <span style={{
          fontSize: '11px',
          color: isActive ? technique.color : '#6a6080',
          fontWeight: 500,
          transition: 'color 0.3s ease',
          letterSpacing: '0.3px',
        }}>
          {isActive ? 'Viewing details' : 'View details'}
        </span>
        <span style={{
          fontSize: '13px',
          color: isActive ? technique.color : '#6a6080',
          transition: 'color 0.3s ease, transform 0.3s ease',
          transform: hovered ? 'translateX(3px)' : 'translateX(0)',
          display: 'inline-block',
        }}>
          →
        </span>
      </div>
    </div>
  );
}
