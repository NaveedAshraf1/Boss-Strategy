import { useState, useEffect } from 'react';

/* Emoji fallback map for iconName values */
const ICON_MAP = {
  Rocket: '🚀',
  Sparkles: '✨',
  TrendingUp: '📈',
};

/* ─────────────────────────────────────────────────────────────────────────────
   Individual phase node
───────────────────────────────────────────────────────────────────────────── */
function PhaseNode({ phase, isActive, isLast, onClick, layout }) {
  const [hovered, setHovered] = useState(false);
  const active = isActive || hovered;

  const circleSize = isActive ? 64 : 52;
  const emoji = ICON_MAP[phase.iconName] || '⭐';

  /* ── Shared node ── */
  const nodeStyle = {
    display: 'flex',
    flexDirection: layout === 'horizontal' ? 'column' : 'row',
    alignItems: 'center',
    gap: layout === 'horizontal' ? '14px' : '20px',
    cursor: 'pointer',
    flex: layout === 'horizontal' ? '1 1 0' : 'none',
    minWidth: layout === 'horizontal' ? '140px' : undefined,
    position: 'relative',
    userSelect: 'none',
  };

  const circleStyle = {
    width: `${circleSize}px`,
    height: `${circleSize}px`,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: isActive ? '24px' : '18px',
    flexShrink: 0,
    position: 'relative',
    transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
    transform: isActive ? 'scale(1.08)' : hovered ? 'scale(1.04)' : 'scale(1)',
    background: isActive
      ? `radial-gradient(circle at 35% 35%, ${phase.gradientTo}, ${phase.gradientFrom})`
      : `rgba(${hexToRgb(phase.color)}, 0.12)`,
    border: isActive
      ? `2px solid ${phase.color}`
      : `2px solid rgba(${hexToRgb(phase.color)}, 0.35)`,
    boxShadow: isActive
      ? `0 0 28px rgba(${hexToRgb(phase.color)}, 0.45), 0 0 8px rgba(${hexToRgb(phase.color)}, 0.2)`
      : hovered
      ? `0 0 16px rgba(${hexToRgb(phase.color)}, 0.25)`
      : 'none',
  };

  const textBlock = (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: layout === 'horizontal' ? 'center' : 'flex-start',
      gap: '4px',
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: isActive ? '15px' : '14px',
        color: isActive ? phase.color : hovered ? '#f0ece8' : '#9a9ab0',
        transition: 'color 0.25s ease',
        textAlign: layout === 'horizontal' ? 'center' : 'left',
        lineHeight: 1.2,
      }}>
        {phase.shortName}
      </div>
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '11px',
        color: isActive ? 'rgba(240,236,232,0.7)' : '#6a6080',
        textAlign: layout === 'horizontal' ? 'center' : 'left',
        lineHeight: 1.3,
        maxWidth: layout === 'horizontal' ? '130px' : undefined,
        transition: 'color 0.25s ease',
      }}>
        {phase.period}
      </div>
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        color: isActive ? phase.color : '#4a4060',
        background: isActive ? `rgba(${hexToRgb(phase.color)}, 0.1)` : 'transparent',
        padding: isActive ? '2px 8px' : '0',
        borderRadius: '10px',
        transition: 'all 0.25s ease',
      }}>
        {phase.daysLabel}
      </div>
    </div>
  );

  return (
    <div
      style={nodeStyle}
      onClick={() => onClick(phase.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onKeyDown={(e) => e.key === 'Enter' && onClick(phase.id)}
    >
      {layout === 'horizontal' ? (
        <>
          {/* Circle */}
          <div style={circleStyle}>
            <span style={{ lineHeight: 1 }}>{emoji}</span>
            {/* Active pulse ring */}
            {isActive && (
              <div style={{
                position: 'absolute',
                inset: '-6px',
                borderRadius: '50%',
                border: `1.5px solid rgba(${hexToRgb(phase.color)}, 0.35)`,
                animation: 'none',
              }} />
            )}
          </div>
          {textBlock}
        </>
      ) : (
        <>
          {/* Vertical: circle on left, text on right */}
          <div style={circleStyle}>
            <span style={{ lineHeight: 1 }}>{emoji}</span>
          </div>
          {textBlock}
        </>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Connecting line between phase nodes
───────────────────────────────────────────────────────────────────────────── */
function Connector({ fromColor, toColor, layout, isCompleted }) {
  if (layout === 'horizontal') {
    return (
      <div style={{
        flex: '0 0 60px',
        height: '2px',
        background: isCompleted
          ? `linear-gradient(90deg, ${fromColor}, ${toColor})`
          : 'rgba(255,255,255,0.08)',
        alignSelf: 'flex-start',
        marginTop: '32px', // align with circle centre
        borderRadius: '2px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {isCompleted && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)`,
          }} />
        )}
      </div>
    );
  }
  return (
    <div style={{
      width: '2px',
      height: '36px',
      background: isCompleted
        ? `linear-gradient(180deg, ${fromColor}, ${toColor})`
        : 'rgba(255,255,255,0.08)',
      marginLeft: '31px', // align with circle centre (52/2 - 1)
      borderRadius: '2px',
    }} />
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Helper: hex string → "r, g, b" string
───────────────────────────────────────────────────────────────────────────── */
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

/* ─────────────────────────────────────────────────────────────────────────────
   PhaseTimeline — main export
   Props: { phases, activePhase, onPhaseChange }
───────────────────────────────────────────────────────────────────────────── */
export default function PhaseTimeline({ phases, activePhase, onPhaseChange }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 700);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const layout = isMobile ? 'vertical' : 'horizontal';

  const wrapperStyle = {
    display: 'flex',
    flexDirection: layout === 'horizontal' ? 'row' : 'column',
    alignItems: layout === 'horizontal' ? 'flex-start' : 'stretch',
    justifyContent: 'center',
    gap: 0,
    padding: layout === 'horizontal' ? '32px 24px 24px' : '24px 20px',
    background: 'rgba(19, 19, 32, 0.7)',
    border: '1px solid rgba(212, 168, 67, 0.12)',
    borderRadius: '20px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  };

  const activeIndex = phases.findIndex((p) => p.id === activePhase);

  return (
    <div style={wrapperStyle}>
      {phases.map((phase, idx) => {
        const isActive = phase.id === activePhase;
        const isLast = idx === phases.length - 1;
        const nextPhase = phases[idx + 1];
        const isConnectorCompleted = idx < activeIndex;

        return (
          <div
            key={phase.id}
            style={{
              display: 'flex',
              flexDirection: layout === 'horizontal' ? 'row' : 'column',
              alignItems: layout === 'horizontal' ? 'flex-start' : 'stretch',
              flex: layout === 'horizontal' ? '1 1 0' : 'none',
            }}
          >
            <PhaseNode
              phase={phase}
              isActive={isActive}
              isLast={isLast}
              onClick={onPhaseChange}
              layout={layout}
            />
            {!isLast && (
              <Connector
                fromColor={phase.color}
                toColor={nextPhase.color}
                layout={layout}
                isCompleted={isConnectorCompleted}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
