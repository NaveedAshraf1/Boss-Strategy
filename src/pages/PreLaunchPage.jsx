import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Check, Calendar, Star, ArrowRight, Rocket,
  ChevronDown, MapPin, Users, Camera,
} from 'lucide-react';
import { phases, techniques } from '../data/marketingData';
import ContentBlock from '../components/ContentBlock';
import ScrollReveal from '../components/ScrollReveal';

const phase = phases.find((p) => p.id === 'pre-launch');

// Pre-launch checklist items
const CHECKLIST_ITEMS = [
  { id: 'gmb', category: 'Digital Setup', label: 'Create & verify Google My Business listing' },
  { id: 'ig', category: 'Digital Setup', label: 'Set up Instagram Business account (@BossSignatureDining)' },
  { id: 'fb', category: 'Digital Setup', label: 'Create Facebook Business page' },
  { id: 'tt', category: 'Digital Setup', label: 'Set up TikTok account with branded bio' },
  { id: 'res', category: 'Digital Setup', label: 'Set up online reservation system (Google/OpenTable)' },
  { id: 'flyer', category: 'Physical Marketing', label: 'Print and distribute 5,000 flyers in 5km radius' },
  { id: 'signage', category: 'Physical Marketing', label: 'Install grand opening banner outside venue' },
  { id: 'poster', category: 'Physical Marketing', label: 'Place posters in local businesses and community boards' },
  { id: 'teaser', category: 'Content', label: 'Post 3 teaser images/Reels across all platforms' },
  { id: 'countdown', category: 'Content', label: 'Publish countdown Stories to grand opening' },
  { id: 'press', category: 'PR & Influencers', label: 'Send press release to 10+ local media outlets' },
  { id: 'influ', category: 'PR & Influencers', label: 'Send 20+ personalised influencer invitations for preview' },
  { id: 'email', category: 'Operations', label: 'Build 300+ email & WhatsApp subscriber list pre-launch' },
  { id: 'staff', category: 'Operations', label: 'Train front-of-house staff on brand voice & social media protocols' },
  { id: 'photo', category: 'Operations', label: 'Conduct professional food & interior photo shoot' },
];

const CATEGORIES = ['Digital Setup', 'Physical Marketing', 'Content', 'PR & Influencers', 'Operations'];

const CAT_COLORS = {
  'Digital Setup': '#e91e8c',
  'Physical Marketing': '#3b82f6',
  'Content': '#8b5cf6',
  'PR & Influencers': '#e07b39',
  'Operations': '#4caf8a',
};

// ─── Urgency Banner ────────────────────────────────────────────────────────────
function UrgencyBanner() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(212,168,67,0.18) 0%, rgba(240,200,102,0.08) 100%)',
        border: '1px solid rgba(212,168,67,0.4)',
        borderRadius: '12px',
        padding: '18px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
        marginBottom: '40px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Rocket size={22} color="#d4a843" />
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', color: '#f0c866', fontWeight: 700 }}>
            LAUNCH IN 5 DAYS
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', marginTop: '2px' }}>
            The runway is active — every hour counts before June 20.
          </div>
        </div>
      </div>
      <div
        style={{
          background: '#d4a843',
          color: '#0a0a0f',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: '12px',
          padding: '8px 18px',
          borderRadius: '8px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
        }}
      >
        June 15–19, 2026
      </div>
    </div>
  );
}

// ─── Phase Overview ────────────────────────────────────────────────────────────
function PhaseOverview() {
  return (
    <div style={{ marginBottom: '48px' }}>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', lineHeight: 1.8, marginBottom: '28px' }}>
        {phase.description}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: '16px' }}>
        {phase.kpis.map((kpi) => (
          <div
            key={kpi.label}
            style={{
              background: '#1c1c2e',
              border: '1px solid rgba(212,168,67,0.15)',
              borderRadius: '12px',
              padding: '18px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#d4a843', fontWeight: 700 }}>
              {kpi.value}
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9a9ab0', marginTop: '4px', lineHeight: 1.4 }}>
              {kpi.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Interactive Checklist ─────────────────────────────────────────────────────
function PreLaunchChecklist({ checkedItems, onToggle }) {
  const completedCount = checkedItems.size;
  const totalCount = CHECKLIST_ITEMS.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <div style={{ marginBottom: '56px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: 0, fontWeight: 700 }}>
          Pre-Launch Checklist
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '120px',
              height: '6px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            <div style={{ width: `${pct}%`, height: '100%', background: '#d4a843', borderRadius: '3px', transition: 'width 0.3s ease' }} />
          </div>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#d4a843', fontWeight: 600 }}>
            {completedCount}/{totalCount}
          </span>
        </div>
      </div>

      {CATEGORIES.map((cat) => {
        const items = CHECKLIST_ITEMS.filter((i) => i.category === cat);
        const color = CAT_COLORS[cat];
        return (
          <div key={cat} style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color, textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
                {cat}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {items.map((item) => {
                const done = checkedItems.has(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => onToggle(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      background: done ? `${color}10` : '#1c1c2e',
                      border: `1px solid ${done ? color + '40' : 'rgba(255,255,255,0.06)'}`,
                      borderRadius: '10px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        border: `2px solid ${done ? color : 'rgba(255,255,255,0.2)'}`,
                        background: done ? color : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s',
                      }}
                    >
                      {done && <Check size={11} color="#fff" strokeWidth={3} />}
                    </div>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '13.5px',
                        color: done ? '#9a9ab0' : '#c8c4bc',
                        textDecoration: done ? 'line-through' : 'none',
                        lineHeight: 1.5,
                        transition: 'all 0.2s',
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Techniques Explorer ───────────────────────────────────────────────────────
function TechniquesExplorer({ phaseTechniques }) {
  const [activeTechId, setActiveTechId] = useState(null);
  const [activeSubId, setActiveSubId] = useState(null);

  const activeTech = phaseTechniques.find((t) => t.id === activeTechId);
  const activeSub = activeTech?.subTechniques?.find((s) => s.id === activeSubId);

  const handleTechClick = (techId) => {
    if (activeTechId === techId) {
      setActiveTechId(null);
      setActiveSubId(null);
    } else {
      setActiveTechId(techId);
      setActiveSubId(null);
    }
  };

  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 8px', fontWeight: 700 }}>
        Relevant Techniques
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', marginBottom: '24px' }}>
        Click a technique to explore its sub-techniques and detailed content.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {phaseTechniques.map((tech) => {
          const isOpen = activeTechId === tech.id;
          return (
            <div key={tech.id} style={{ border: `1.5px solid ${isOpen ? tech.color + '50' : 'rgba(255,255,255,0.06)'}`, borderRadius: '14px', overflow: 'hidden', transition: 'border-color 0.2s' }}>
              {/* Technique header */}
              <button
                onClick={() => handleTechClick(tech.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  background: isOpen ? `${tech.color}10` : '#1c1c2e',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: tech.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '17px', color: isOpen ? tech.color : '#f0ece8', fontWeight: 700, textAlign: 'left' }}>
                    {tech.name}
                  </span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9a9ab0' }}>
                    ({tech.subTechniques?.length || 0} sub-techniques)
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  color="#9a9ab0"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s', flexShrink: 0 }}
                />
              </button>

              {/* Expanded: sub-technique list */}
              {isOpen && (
                <div style={{ background: '#131320', padding: '16px 22px 20px' }}>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', marginBottom: '14px', lineHeight: 1.7 }}>
                    {tech.description}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(tech.subTechniques || []).map((sub) => {
                      const isSubOpen = activeSubId === sub.id;
                      return (
                        <div key={sub.id}>
                          <button
                            onClick={() => setActiveSubId(isSubOpen ? null : sub.id)}
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '12px 16px',
                              background: isSubOpen ? `${tech.color}12` : 'rgba(255,255,255,0.03)',
                              border: `1px solid ${isSubOpen ? tech.color + '40' : 'rgba(255,255,255,0.05)'}`,
                              borderRadius: '10px',
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: isSubOpen ? tech.color : '#c8c4bc', fontWeight: isSubOpen ? 600 : 400, textAlign: 'left' }}>
                                {sub.name}
                              </span>
                              {sub.badge && (
                                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: tech.color, background: `${tech.color}18`, border: `1px solid ${tech.color}40`, borderRadius: '20px', padding: '2px 8px', flexShrink: 0 }}>
                                  {sub.badge}
                                </span>
                              )}
                            </div>
                            <ChevronDown size={14} color="#9a9ab0" style={{ transform: isSubOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
                          </button>

                          {/* Sub-technique content blocks */}
                          {isSubOpen && (
                            <div style={{ padding: '16px 16px 4px', background: 'rgba(255,255,255,0.02)', borderRadius: '0 0 10px 10px', border: `1px solid ${tech.color}20`, borderTop: 'none', marginTop: '-4px' }}>
                              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', lineHeight: 1.7, marginBottom: '16px' }}>
                                {sub.description}
                              </p>
                              {(sub.content || []).map((block, bi) => (
                                <ContentBlock key={bi} block={block} />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Soft Opening Event ────────────────────────────────────────────────────────
function SoftOpeningEvent() {
  const event = phase.event;
  if (!event) return null;
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 20px', fontWeight: 700 }}>
        Pre-Launch Event
      </h2>
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(212,168,67,0.12) 0%, rgba(212,168,67,0.04) 100%)',
          border: '1px solid rgba(212,168,67,0.3)',
          borderRadius: '16px',
          padding: '36px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))',
          gap: '32px',
          alignItems: 'start',
        }}
      >
        <div>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}>
            Invitation Only
          </span>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: '#f0ece8', margin: '8px 0 12px', fontWeight: 700 }}>
            {event.name}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={14} color="#9a9ab0" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>{event.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={14} color="#9a9ab0" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>{event.venue}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={14} color="#9a9ab0" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>30–50 influencers, bloggers & press</span>
            </div>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13.5px', color: '#9a9ab0', lineHeight: 1.8, margin: 0 }}>
            {event.description}
          </p>
        </div>

        <div>
          <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '16px', color: '#f0ece8', margin: '0 0 14px', fontWeight: 700 }}>
            Event Highlights
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {event.highlights.map((h, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Star size={13} color="#d4a843" fill="#d4a843" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#c8c4bc', lineHeight: 1.6 }}>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PreLaunchPage() {
  const [checkedItems, setCheckedItems] = useState(new Set());

  const toggleItem = (id) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const phaseTechniques = techniques.filter((t) => t.phases.includes('pre-launch'));

  return (
    <div style={{ background: '#0a0a0f', paddingTop: '90px' }}>
      {/* Page Header */}
      <section style={{ padding: '48px 24px 0', background: '#0a0a0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
            <Link to="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={12} color="#6a6080" />
            <Link to="/strategy" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Strategy</Link>
            <ChevronRight size={12} color="#6a6080" />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#d4a843' }}>Pre-Launch</span>
          </div>

          <ScrollReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(212,168,67,0.12)',
                border: '1px solid rgba(212,168,67,0.35)',
                borderRadius: '24px',
                padding: '5px 16px',
                marginBottom: '18px',
              }}
            >
              <Rocket size={13} color="#d4a843" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}>
                Pre-Launch Phase
              </span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px,5vw,56px)', color: '#f0ece8', margin: '0 0 10px', fontWeight: 700, lineHeight: 1.1 }}>
              5 Days to <span style={{ color: '#d4a843' }}>Launch</span>
            </h1>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '17px', color: '#d4a843', margin: '0 0 8px' }}>
              {phase.tagline}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: 0 }}>{phase.period}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <ScrollReveal delay={80}>
            <UrgencyBanner />
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <PhaseOverview />
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <PreLaunchChecklist checkedItems={checkedItems} onToggle={toggleItem} />
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <TechniquesExplorer phaseTechniques={phaseTechniques} />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <SoftOpeningEvent />
          </ScrollReveal>

          {/* Next button */}
          <ScrollReveal delay={60}>
            <div style={{ textAlign: 'center', paddingTop: '20px' }}>
              <Link
                to="/launch"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#e07b39',
                  color: '#fff',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '14px 30px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                Next: Launch Phase <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
