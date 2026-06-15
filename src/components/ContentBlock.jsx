/* ─────────────────────────────────────────────────────────────────────────────
   ContentBlock.jsx
   Renders a single content block based on its `type` prop.
   Props: { block }
   Supports: overview | checklist | tips | strategy | schedule | metrics | callout
───────────────────────────────────────────────────────────────────────────── */

/* ── Shared base card style ─────────────────────────────────────────────── */
const BASE_CARD = {
  background: '#1c1c2e',
  border: '1px solid rgba(255, 255, 255, 0.06)',
  borderRadius: '12px',
  padding: '24px',
  marginBottom: '0',
  fontFamily: "'Inter', sans-serif",
  boxSizing: 'border-box',
};

const CARD_TITLE = {
  fontFamily: "'Playfair Display', serif",
  fontSize: '17px',
  fontWeight: 700,
  color: '#f0ece8',
  marginBottom: '14px',
  lineHeight: 1.3,
};

const BODY_TEXT = {
  fontSize: '14px',
  color: '#9a9ab0',
  lineHeight: 1.75,
};

/* ══════════════════════════════════════════════════════════════════════════
   1. OVERVIEW
══════════════════════════════════════════════════════════════════════════ */
function OverviewBlock({ block }) {
  return (
    <div style={{
      ...BASE_CARD,
      borderLeft: '4px solid rgba(212, 168, 67, 0.6)',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
        <span style={{ fontSize: '20px', lineHeight: 1, flexShrink: 0, marginTop: '1px' }}>ℹ️</span>
        <h3 style={{ ...CARD_TITLE, marginBottom: 0 }}>{block.title}</h3>
      </div>
      <p style={{ ...BODY_TEXT, paddingLeft: '32px' }}>{block.body}</p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   2. CHECKLIST
══════════════════════════════════════════════════════════════════════════ */
function ChecklistBlock({ block }) {
  return (
    <div style={BASE_CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <div style={{
          width: '28px',
          height: '28px',
          borderRadius: '7px',
          background: 'rgba(212, 168, 67, 0.15)',
          border: '1px solid rgba(212, 168, 67, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          flexShrink: 0,
        }}>✓</div>
        <h3 style={{ ...CARD_TITLE, marginBottom: 0 }}>{block.title}</h3>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {block.items.map((item, i) => (
          <li key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '8px 12px',
            background: 'rgba(255,255,255,0.02)',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.04)',
          }}>
            <span style={{
              color: '#d4a843',
              fontSize: '14px',
              fontWeight: 700,
              flexShrink: 0,
              lineHeight: '20px',
            }}>✓</span>
            <span style={{ ...BODY_TEXT, lineHeight: '20px' }}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   3. TIPS
══════════════════════════════════════════════════════════════════════════ */
function TipsBlock({ block }) {
  return (
    <div style={{
      ...BASE_CARD,
      borderLeft: '4px solid #d4a843',
      background: 'linear-gradient(135deg, rgba(28,28,46,1) 0%, rgba(32,28,48,1) 100%)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <span style={{ fontSize: '20px', lineHeight: 1 }}>💡</span>
        <h3 style={{ ...CARD_TITLE, marginBottom: 0, color: '#f0c866' }}>{block.title}</h3>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {block.items.map((item, i) => (
          <li key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
          }}>
            <span style={{
              color: '#d4a843',
              fontSize: '14px',
              flexShrink: 0,
              lineHeight: '22px',
            }}>💡</span>
            <span style={BODY_TEXT}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   4. STRATEGY
══════════════════════════════════════════════════════════════════════════ */
function StrategyBlock({ block }) {
  return (
    <div style={{
      ...BASE_CARD,
      background: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e38 50%, #1c1c2e 100%)',
      border: '1px solid rgba(212,168,67,0.15)',
    }}>
      {/* Header accent bar */}
      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, #d4a843, #f0c866, transparent)',
        borderRadius: '2px',
        marginBottom: '18px',
        marginLeft: '-24px',
        marginRight: '-24px',
        marginTop: '-24px',
        borderRadius: '12px 12px 0 0',
      }} />
      <h3 style={{ ...CARD_TITLE, color: '#f0c866' }}>{block.title}</h3>
      {block.body && <p style={{ ...BODY_TEXT, marginBottom: '16px' }}>{block.body}</p>}
      <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {block.points.map((point, i) => (
          <li key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
          }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              background: 'rgba(212, 168, 67, 0.15)',
              border: '1px solid rgba(212, 168, 67, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '11px',
              fontWeight: 700,
              color: '#d4a843',
              flexShrink: 0,
              fontFamily: "'Inter', sans-serif",
            }}>
              {i + 1}
            </div>
            <span style={{ ...BODY_TEXT, lineHeight: '24px' }}>{point}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   5. SCHEDULE
══════════════════════════════════════════════════════════════════════════ */
function ScheduleBlock({ block }) {
  const hasPlatform = block.schedule.some((row) => row.platform);

  return (
    <div style={BASE_CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <span style={{ fontSize: '18px' }}>🗓</span>
        <h3 style={{ ...CARD_TITLE, marginBottom: 0 }}>{block.title}</h3>
      </div>
      <div style={{ overflowX: 'auto', marginLeft: '-4px', marginRight: '-4px' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: "'Inter', sans-serif",
          minWidth: hasPlatform ? '480px' : '360px',
        }}>
          <thead>
            <tr>
              {['Day', 'Time', 'Content', hasPlatform && 'Platform'].filter(Boolean).map((h) => (
                <th key={h} style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#d4a843',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  borderBottom: '1px solid rgba(212, 168, 67, 0.2)',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.schedule.map((row, i) => (
              <tr key={i} style={{
                background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent',
              }}>
                <td style={{
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#f0c866',
                  fontWeight: 600,
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  whiteSpace: 'nowrap',
                }}>{row.day}</td>
                <td style={{
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#9a9ab0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  whiteSpace: 'nowrap',
                }}>{row.time}</td>
                <td style={{
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#f0ece8',
                  lineHeight: 1.5,
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>{row.content}</td>
                {hasPlatform && (
                  <td style={{
                    padding: '10px 12px',
                    fontSize: '12px',
                    color: '#6a6080',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    whiteSpace: 'nowrap',
                  }}>{row.platform || '—'}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   6. METRICS
══════════════════════════════════════════════════════════════════════════ */
function MetricsBlock({ block }) {
  const TREND_COLOR = { up: '#4caf8a', down: '#e07b39', neutral: '#9a9ab0' };

  return (
    <div style={BASE_CARD}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <span style={{ fontSize: '18px' }}>📊</span>
        <h3 style={{ ...CARD_TITLE, marginBottom: 0 }}>{block.title}</h3>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: '12px',
      }}>
        {block.metrics.map((metric, i) => (
          <div key={i} style={{
            background: 'rgba(212, 168, 67, 0.05)',
            border: '1px solid rgba(212, 168, 67, 0.15)',
            borderRadius: '10px',
            padding: '16px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            alignItems: 'flex-start',
          }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '26px',
              fontWeight: 700,
              color: '#d4a843',
              lineHeight: 1,
              letterSpacing: '-0.5px',
            }}>
              {metric.value}
            </div>
            <div style={{
              fontSize: '12px',
              color: '#9a9ab0',
              lineHeight: 1.4,
            }}>
              {metric.label}
            </div>
            {metric.trend && (
              <div style={{
                fontSize: '11px',
                fontWeight: 600,
                color: TREND_COLOR[metric.trend] || TREND_COLOR.neutral,
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
              }}>
                {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
                {metric.trend}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   7. CALLOUT
══════════════════════════════════════════════════════════════════════════ */
const CALLOUT_VARIANTS = {
  info: {
    border: 'rgba(59, 130, 246, 0.5)',
    bg: 'rgba(59, 130, 246, 0.07)',
    iconBg: 'rgba(59, 130, 246, 0.15)',
    titleColor: '#93c5fd',
    icon: 'ℹ️',
    accentBar: '#3b82f6',
  },
  warning: {
    border: 'rgba(224, 123, 57, 0.5)',
    bg: 'rgba(224, 123, 57, 0.07)',
    iconBg: 'rgba(224, 123, 57, 0.15)',
    titleColor: '#f5a065',
    icon: '⚠️',
    accentBar: '#e07b39',
  },
  success: {
    border: 'rgba(76, 175, 138, 0.5)',
    bg: 'rgba(76, 175, 138, 0.07)',
    iconBg: 'rgba(76, 175, 138, 0.15)',
    titleColor: '#6dd5ab',
    icon: '✅',
    accentBar: '#4caf8a',
  },
  gold: {
    border: 'rgba(212, 168, 67, 0.5)',
    bg: 'rgba(212, 168, 67, 0.07)',
    iconBg: 'rgba(212, 168, 67, 0.15)',
    titleColor: '#d4a843',
    icon: '⭐',
    accentBar: '#d4a843',
  },
};

function CalloutBlock({ block }) {
  const v = CALLOUT_VARIANTS[block.variant] || CALLOUT_VARIANTS.gold;

  return (
    <div style={{
      background: v.bg,
      border: `1px solid ${v.border}`,
      borderRadius: '12px',
      padding: '20px 24px',
      fontFamily: "'Inter', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left accent bar */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '4px',
        background: v.accentBar,
        borderRadius: '12px 0 0 12px',
      }} />
      <div style={{ paddingLeft: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: v.iconBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            flexShrink: 0,
          }}>
            {v.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '16px',
              fontWeight: 700,
              color: v.titleColor,
              marginBottom: '8px',
              lineHeight: 1.3,
            }}>
              {block.title}
            </div>
            <p style={{ ...BODY_TEXT, margin: 0 }}>{block.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   MAIN EXPORT — ContentBlock router
══════════════════════════════════════════════════════════════════════════ */
export default function ContentBlock({ block }) {
  if (!block || !block.type) return null;

  switch (block.type) {
    case 'overview':   return <OverviewBlock block={block} />;
    case 'checklist':  return <ChecklistBlock block={block} />;
    case 'tips':       return <TipsBlock block={block} />;
    case 'strategy':   return <StrategyBlock block={block} />;
    case 'schedule':   return <ScheduleBlock block={block} />;
    case 'metrics':    return <MetricsBlock block={block} />;
    case 'callout':    return <CalloutBlock block={block} />;
    default:
      return (
        <div style={{
          ...BASE_CARD,
          border: '1px dashed rgba(212,168,67,0.3)',
          color: '#6a6080',
          fontSize: '13px',
          textAlign: 'center',
        }}>
          Unknown block type: <strong style={{ color: '#d4a843' }}>{block.type}</strong>
        </div>
      );
  }
}
