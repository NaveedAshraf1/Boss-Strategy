import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Star, ArrowRight, Sparkles, Calendar, MapPin,
  ChevronDown, BarChart2,
} from 'lucide-react';
import { phases, techniques } from '../data/marketingData';
import ContentBlock from '../components/ContentBlock';
import ScrollReveal from '../components/ScrollReveal';

const phase = phases.find((p) => p.id === 'launch');

const SIXTY_DAY_PLAN = [
  {
    week: 'Week 1',
    color: '#e07b39',
    tasks: [
      'Grand Opening Celebration — June 20, full-venue event',
      'Live stream the opening on Instagram & Facebook',
      'Activate review request strategy via Google',
      'Publish professional opening-night photography',
      'Activate WhatsApp broadcast to subscribers',
    ],
  },
  {
    week: 'Week 2',
    color: '#f5a065',
    tasks: [
      'First paid social ads go live (Meta & Google)',
      'Influencer content peaks — Stories & Reels published',
      'Launch "Review Drive" — QR codes on every table',
      'First email newsletter to subscriber list',
    ],
  },
  {
    week: 'Week 3',
    color: '#d4a843',
    tasks: [
      'Loyalty programme officially launched — app/card sign-ups',
      'First themed dining event (e.g. Jazz Night)',
      'Google Ads campaign targeting local searches goes live',
      'First PR follow-up with media contacts',
    ],
  },
  {
    week: 'Month 2',
    color: '#4caf8a',
    tasks: [
      'Data review: identify top-performing channels',
      'Optimise ad budgets based on first-month performance',
      'Second major event (e.g. Wine & Dine evening)',
      'Push loyalty rewards to early members',
      'Begin SEO content blog (first 2 posts published)',
    ],
  },
];

// ─── Grand Opening Spotlight ───────────────────────────────────────────────────
function GrandOpeningSpotlight() {
  const event = phase.event;
  if (!event) return null;
  return (
    <ScrollReveal>
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(224,123,57,0.14) 0%, rgba(212,168,67,0.06) 100%)',
          border: '1px solid rgba(224,123,57,0.35)',
          borderRadius: '20px',
          padding: '48px',
          marginBottom: '56px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left */}
        <div>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: '#e07b39', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}>
            The Main Event
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px,4vw,40px)', color: '#f0ece8', margin: '10px 0 12px', fontWeight: 700, lineHeight: 1.2 }}>
            {event.name}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={14} color="#9a9ab0" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>{event.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={14} color="#9a9ab0" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>{event.venue}</span>
            </div>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', lineHeight: 1.8, marginBottom: '24px' }}>
            {event.description}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {event.highlights.map((h, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Sparkles size={13} color="#e07b39" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13.5px', color: '#c8c4bc', lineHeight: 1.6 }}>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Save the Date */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(224,123,57,0.2) 0%, rgba(212,168,67,0.12) 100%)',
            border: '1px solid rgba(212,168,67,0.35)',
            borderRadius: '16px',
            padding: '40px 32px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#e07b39', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}>
            Grand Opening Event Specifications
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '52px', color: '#d4a843', fontWeight: 700, lineHeight: 1 }}>
            20
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: '#f0ece8', fontWeight: 600 }}>
            June 2026
          </div>
          <div
            style={{
              width: '60px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #d4a843, transparent)',
              margin: '4px 0',
            }}
          />
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', lineHeight: 1.6 }}>
            Opening: 6:00 PM | Advance reservations advised
          </div>
          <Star size={24} color="#d4a843" fill="#d4a84360" style={{ marginTop: '4px' }} />
        </div>
      </div>
    </ScrollReveal>
  );
}

// ─── 60-Day Plan ──────────────────────────────────────────────────────────────
function SixtyDayPlan() {
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 28px', fontWeight: 700 }}>
        The 60-Day Launch Plan
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: '20px' }}>
        {SIXTY_DAY_PLAN.map((week, i) => (
          <ScrollReveal key={week.week} delay={i * 80}>
            <div
              style={{
                background: '#1c1c2e',
                border: `1.5px solid ${week.color}30`,
                borderTop: `4px solid ${week.color}`,
                borderRadius: '14px',
                padding: '24px 20px',
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '17px', color: week.color, fontWeight: 700, marginBottom: '14px' }}>
                {week.week}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {week.tasks.map((task, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: week.color, marginTop: '7px', flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12.5px', color: '#c8c4bc', lineHeight: 1.6 }}>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

// ─── Techniques Explorer ───────────────────────────────────────────────────────
function TechniquesExplorer({ phaseTechniques }) {
  const [activeTechId, setActiveTechId] = useState(null);
  const [activeSubId, setActiveSubId] = useState(null);

  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 8px', fontWeight: 700 }}>
        Launch Phase Techniques
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', marginBottom: '24px' }}>
        The full marketing arsenal activated during the 60-day launch window.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {phaseTechniques.map((tech) => {
          const isOpen = activeTechId === tech.id;
          return (
            <div key={tech.id} style={{ border: `1.5px solid ${isOpen ? tech.color + '50' : 'rgba(255,255,255,0.06)'}`, borderRadius: '14px', overflow: 'hidden' }}>
              <button
                onClick={() => { setActiveTechId(isOpen ? null : tech.id); setActiveSubId(null); }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', background: isOpen ? `${tech.color}10` : '#1c1c2e', border: 'none', cursor: 'pointer', gap: '12px' }}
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
                <ChevronDown size={18} color="#9a9ab0" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s', flexShrink: 0 }} />
              </button>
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
                            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: isSubOpen ? `${tech.color}12` : 'rgba(255,255,255,0.03)', border: `1px solid ${isSubOpen ? tech.color + '40' : 'rgba(255,255,255,0.05)'}`, borderRadius: '10px', cursor: 'pointer', gap: '10px' }}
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

// ─── KPI Dashboard ────────────────────────────────────────────────────────────
function KPIDashboard() {
  const colors = ['#e07b39', '#d4a843', '#f5a065', '#4caf8a'];
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 24px', fontWeight: 700 }}>
        Launch Phase KPIs
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '20px' }}>
        {phase.kpis.map((kpi, i) => (
          <ScrollReveal key={kpi.label} delay={i * 70}>
            <div
              style={{
                background: '#1c1c2e',
                border: `1.5px solid ${colors[i]}30`,
                borderTop: `4px solid ${colors[i]}`,
                borderRadius: '14px',
                padding: '28px 20px',
                textAlign: 'center',
              }}
            >
              <BarChart2 size={20} color={colors[i]} style={{ marginBottom: '12px' }} />
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', color: colors[i], fontWeight: 700, lineHeight: 1 }}>
                {kpi.value}
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', marginTop: '8px', lineHeight: 1.5 }}>
                {kpi.label}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LaunchPhasePage() {
  const phaseTechniques = techniques.filter((t) => t.phases.includes('launch'));

  return (
    <div style={{ background: '#0a0a0f', paddingTop: '90px' }}>
      {/* Header */}
      <section style={{ padding: '48px 24px 0', background: '#0a0a0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
            <Link to="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={12} color="#6a6080" />
            <Link to="/strategy" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Strategy</Link>
            <ChevronRight size={12} color="#6a6080" />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#e07b39' }}>Launch Phase</span>
          </div>

          <ScrollReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(224,123,57,0.12)',
                border: '1px solid rgba(224,123,57,0.35)',
                borderRadius: '24px',
                padding: '5px 16px',
                marginBottom: '18px',
              }}
            >
              <Sparkles size={13} color="#e07b39" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#e07b39', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}>
                Launch Phase
              </span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px,5vw,56px)', color: '#f0ece8', margin: '0 0 10px', fontWeight: 700, lineHeight: 1.1 }}>
              The 60-Day <span style={{ color: '#e07b39' }}>Blitz</span>
            </h1>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '17px', color: '#e07b39', margin: '0 0 8px' }}>
              {phase.tagline}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: 0 }}>{phase.period}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '48px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <GrandOpeningSpotlight />

          <ScrollReveal delay={80}>
            <SixtyDayPlan />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <TechniquesExplorer phaseTechniques={phaseTechniques} />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <KPIDashboard />
          </ScrollReveal>

          {/* Next button */}
          <ScrollReveal delay={60}>
            <div style={{ textAlign: 'center', paddingTop: '20px' }}>
              <Link
                to="/ongoing"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#4caf8a',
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
                Next: Ongoing Strategy <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
