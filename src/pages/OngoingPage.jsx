import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, ArrowRight, TrendingUp, ChevronDown,
  MapPin, Heart, Crown, Star, BarChart2, Users,
} from 'lucide-react';
import { phases, techniques } from '../data/marketingData';
import ContentBlock from '../components/ContentBlock';
import ScrollReveal from '../components/ScrollReveal';

const phase = phases.find((p) => p.id === 'ongoing');

// Monthly activity calendar data
const MONTHLY_ACTIVITIES = [
  { month: 'January', activities: ["Valentine's prep campaign", 'Winter menu launch', 'Email to loyalty members'] },
  { month: 'February', activities: ["Valentine's Day premium dining event", "Couples' experience package promotion", 'Instagram Reels campaign'] },
  { month: 'March', activities: ['Spring menu unveiling', 'Local press feature pitch', 'Customer return rate review'] },
  { month: 'April', activities: ['Easter premium dining event', 'SEO blog: spring dining guide', 'Loyalty reward redemption push'] },
  { month: 'May', activities: ['Community sponsorship activation', 'TikTok trending challenge', 'Mid-year data review'] },
  { month: 'June', activities: ['1-year anniversary campaign', 'Grand event + press coverage', 'Annual report to stakeholders'] },
  { month: 'July', activities: ['Summer cocktail menu launch', 'Rooftop/terrace promotion (if applicable)', 'Google Ads refresh'] },
  { month: 'August', activities: ['Corporate dining outreach', 'Late summer dining event', 'Influencer refresh — new voices'] },
  { month: 'September', activities: ['Autumn menu teaser campaign', 'Back-to-business corporate push', 'SEO review & content calendar'] },
  { month: 'October', activities: ['Halloween-themed experiential event', 'Local food festival sponsorship', 'Retargeting ads to lapsed guests'] },
  { month: 'November', activities: ['Christmas booking campaign', "Private dining / corporate Xmas", 'Gift card promotion launch'] },
  { month: 'December', activities: ["New Year's Eve signature gala", 'Christmas menu campaign rollout', 'Year-end email to all subscribers'] },
];

// Growth pillars data
const GROWTH_PILLARS = [
  {
    icon: TrendingUp,
    color: '#4caf8a',
    title: 'SEO Dominance',
    description: 'Claim and defend top-3 local search rankings for "fine dining [city]", "best restaurant [city]", and "private dining [city]" through consistent content, Google My Business optimisation, and link building.',
  },
  {
    icon: Users,
    color: '#3b82f6',
    title: 'Community Embedding',
    description: 'Become the heartbeat of the local community through charity partnerships, sponsorships, local supplier features, and civic event presence. A community restaurant retains guests for life.',
  },
  {
    icon: Heart,
    color: '#e91e8c',
    title: 'Customer Lifetime Value',
    description: 'Progress customer segments from acquisition to VIP status. Implement tiered loyalty mechanics: personalized offers, milestone experiences, and exclusive events to drive repeat frequency and AOV growth.',
  },
  {
    icon: Crown,
    color: '#d4a843',
    title: 'Brand Authority',
    description: 'Position Boss Signature Dining as the definitive fine dining authority: chef media features, hospitality award entries, food blogger partnerships, national press coverage, and curated social content that cements luxury brand status.',
  },
];

// ─── Vision Statement ──────────────────────────────────────────────────────────
function VisionStatement() {
  return (
    <ScrollReveal>
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(76,175,138,0.12) 0%, rgba(76,175,138,0.04) 100%)',
          border: '1px solid rgba(76,175,138,0.3)',
          borderLeft: '5px solid #4caf8a',
          borderRadius: '12px',
          padding: '36px 40px',
          marginBottom: '56px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '24px',
            fontFamily: "'Playfair Display', serif",
            fontSize: '80px',
            color: 'rgba(76,175,138,0.15)',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          "
        </div>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(18px,2.5vw,24px)',
            color: '#f0ece8',
            lineHeight: 1.6,
            margin: '0 0 16px',
            fontStyle: 'italic',
            position: 'relative',
            zIndex: 1,
            paddingLeft: '16px',
          }}
        >
          This is how Boss Signature Dining becomes the city's definitive fine dining institution — not through a single campaign, but through relentless excellence, community presence, and an unbreakable bond with our guests.
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#4caf8a', margin: 0, paddingLeft: '16px', fontWeight: 600 }}>
          — The Ongoing Strategy Manifesto
        </p>
      </div>
    </ScrollReveal>
  );
}

// ─── Monthly Calendar ──────────────────────────────────────────────────────────
function MonthlyCalendar() {
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 8px', fontWeight: 700 }}>
        12-Month Activity Calendar
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', marginBottom: '28px' }}>
        A structured annual marketing rhythm to keep Boss Signature Dining top-of-mind year-round.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px,1fr))', gap: '16px' }}>
        {MONTHLY_ACTIVITIES.map((m, i) => (
          <ScrollReveal key={m.month} delay={(i % 4) * 60}>
            <div
              style={{
                background: '#1c1c2e',
                border: '1px solid rgba(76,175,138,0.12)',
                borderTop: '3px solid #4caf8a',
                borderRadius: '12px',
                padding: '18px 16px',
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '15px', color: '#4caf8a', fontWeight: 700, marginBottom: '12px' }}>
                {m.month}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {m.activities.map((activity, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4caf8a', marginTop: '8px', flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#c8c4bc', lineHeight: 1.6 }}>{activity}</span>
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

// ─── Growth Pillars ────────────────────────────────────────────────────────────
function GrowthPillars() {
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 28px', fontWeight: 700 }}>
        Four Growth Pillars
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: '20px' }}>
        {GROWTH_PILLARS.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <ScrollReveal key={pillar.title} delay={i * 80}>
              <div
                style={{
                  background: '#1c1c2e',
                  border: `1.5px solid ${pillar.color}25`,
                  borderTop: `4px solid ${pillar.color}`,
                  borderRadius: '14px',
                  padding: '28px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: `${pillar.color}18`,
                    border: `1.5px solid ${pillar.color}40`,
                  }}
                >
                  <Icon size={22} color={pillar.color} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '19px', color: '#f0ece8', margin: 0, fontWeight: 700 }}>
                  {pillar.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: 0, lineHeight: 1.75 }}>
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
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
        Ongoing Techniques
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', marginBottom: '24px' }}>
        The evergreen marketing disciplines that sustain long-term growth and brand authority.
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

// ─── Long-Term KPIs ────────────────────────────────────────────────────────────
function LongTermKPIs() {
  const colors = ['#4caf8a', '#d4a843', '#3b82f6', '#e91e8c'];
  return (
    <div style={{ marginBottom: '56px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#f0ece8', margin: '0 0 24px', fontWeight: 700 }}>
        Long-Term KPI Targets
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
export default function OngoingPage() {
  const phaseTechniques = techniques.filter((t) => t.phases.includes('ongoing'));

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
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#4caf8a' }}>Ongoing</span>
          </div>

          <ScrollReveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(76,175,138,0.12)',
                border: '1px solid rgba(76,175,138,0.35)',
                borderRadius: '24px',
                padding: '5px 16px',
                marginBottom: '18px',
              }}
            >
              <TrendingUp size={13} color="#4caf8a" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#4caf8a', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}>
                Ongoing Strategy
              </span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px,5vw,56px)', color: '#f0ece8', margin: '0 0 10px', fontWeight: 700, lineHeight: 1.1 }}>
              The Long <span style={{ color: '#4caf8a' }}>Game</span>
            </h1>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '17px', color: '#4caf8a', margin: '0 0 8px' }}>
              {phase.tagline}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: 0 }}>
              August 21, 2026 Onwards · ∞ Evergreen
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: '48px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <VisionStatement />

          <ScrollReveal delay={80}>
            <MonthlyCalendar />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <GrowthPillars />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <TechniquesExplorer phaseTechniques={phaseTechniques} />
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <LongTermKPIs />
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal delay={60}>
            <div style={{ textAlign: 'center', paddingTop: '20px' }}>
              <Link
                to="/techniques"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#d4a843',
                  color: '#0a0a0f',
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
                Review All Techniques <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
