import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, ChevronRight, Layers, GitBranch, TrendingUp,
  Star, ArrowRight, Crown, Sparkles, MapPin,
} from 'lucide-react';
import { LAUNCH_DATE, RESTAURANT_NAME, RESTAURANT_TAGLINE, phases, techniques, quickStats } from '../data/marketingData';
import CountdownTimer from '../components/CountdownTimer';
import ScrollReveal from '../components/ScrollReveal';

// Icon map for quickStats
const STAT_ICONS = { Layers, GitBranch, Calendar, TrendingUp };

// Icon map for phases
const PHASE_ICONS = { Rocket: Sparkles, Sparkles, TrendingUp };

const phaseRoutes = { 'pre-launch': '/pre-launch', launch: '/launch', ongoing: '/ongoing' };

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const [hoveredBtn, setHoveredBtn] = useState(null);
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '90px 24px 64px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(ellipse at center, rgba(212,168,67,0.10) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      {/* Animated floating dots */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#d4a843',
            opacity: 0.3 + i * 0.05,
            top: `${15 + i * 12}%`,
            left: `${8 + i * 14}%`,
            animation: `float-dot-${i} ${3 + i}s ease-in-out infinite alternate`,
            pointerEvents: 'none',
          }}
        />
      ))}
      <style>{`
        @keyframes float { 0%{transform:translateY(0)} 100%{transform:translateY(-12px)} }
      `}</style>

      {/* Grand Opening label */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(212,168,67,0.1)',
          border: '1px solid rgba(212,168,67,0.3)',
          borderRadius: '24px',
          padding: '6px 18px',
          marginBottom: '28px',
          position: 'relative',
        }}
      >
        <Crown size={13} color="#d4a843" />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            color: '#d4a843',
            textTransform: 'uppercase',
            letterSpacing: '3px',
            fontWeight: 600,
          }}
        >
          Grand Opening
        </span>
        <Crown size={13} color="#d4a843" />
      </div>

      {/* Main Heading */}
      <h1
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(52px, 9vw, 92px)',
          fontWeight: 700,
          color: '#ffffff',
          margin: '0 0 8px',
          lineHeight: 1.08,
          letterSpacing: '-1px',
        }}
      >
        Boss Signature<br />
        <span style={{ color: '#f0c866' }}>Dining</span>
      </h1>

      {/* Tagline */}
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(17px, 2.5vw, 22px)',
          color: '#d4a843',
          fontStyle: 'italic',
          margin: '12px 0 28px',
          letterSpacing: '0.5px',
        }}
      >
        {RESTAURANT_TAGLINE}
      </p>

      {/* Launch info */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(212,168,67,0.06)',
          border: '1px solid rgba(212,168,67,0.18)',
          borderRadius: '10px',
          padding: '8px 18px',
          marginBottom: '36px',
        }}
      >
        <Calendar size={14} color="#9a9ab0" />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>
          Launching{' '}
          <strong style={{ color: '#d4a843', fontWeight: 600 }}>June 20, 2026</strong>
        </span>
      </div>

      {/* Countdown */}
      <div style={{ marginBottom: '44px' }}>
        <CountdownTimer targetDate={LAUNCH_DATE} />
      </div>

      {/* CTA Buttons */}
      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          to="/strategy"
          onMouseEnter={() => setHoveredBtn('strategy')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: hoveredBtn === 'strategy' ? '#c49635' : '#d4a843',
            color: '#0a0a0f',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: '14px',
            padding: '14px 28px',
            borderRadius: '10px',
            textDecoration: 'none',
            transition: 'background 0.2s ease, transform 0.2s ease',
            transform: hoveredBtn === 'strategy' ? 'translateY(-2px)' : 'none',
            letterSpacing: '0.3px',
          }}
        >
          Explore Strategy <ArrowRight size={16} />
        </Link>
        <Link
          to="/techniques"
          onMouseEnter={() => setHoveredBtn('tech')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            color: hoveredBtn === 'tech' ? '#d4a843' : '#f0ece8',
            border: `1.5px solid ${hoveredBtn === 'tech' ? '#d4a843' : 'rgba(240,236,232,0.25)'}`,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '14px',
            padding: '14px 28px',
            borderRadius: '10px',
            textDecoration: 'none',
            transition: 'all 0.2s ease',
            transform: hoveredBtn === 'tech' ? 'translateY(-2px)' : 'none',
            letterSpacing: '0.3px',
          }}
        >
          View Techniques <ChevronRight size={16} />
        </Link>
      </div>

      {/* Decorative gold rule */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '120px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #d4a843, transparent)',
        }}
      />
    </section>
  );
}

// ─── Quick Stats Bar ───────────────────────────────────────────────────────────
function QuickStatsBar() {
  return (
    <section style={{ background: '#131320', padding: '40px 24px', borderTop: '1px solid rgba(212,168,67,0.1)', borderBottom: '1px solid rgba(212,168,67,0.1)' }}>
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
        }}
      >
        {quickStats.map((stat, i) => {
          const Icon = STAT_ICONS[stat.icon] || Star;
          return (
            <ScrollReveal key={stat.label} delay={i * 80}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '24px 16px',
                  background: '#1c1c2e',
                  border: '1px solid rgba(212,168,67,0.1)',
                  borderRadius: '14px',
                  textAlign: 'center',
                }}
              >
                <Icon size={22} color="#d4a843" />
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '36px',
                    fontWeight: 700,
                    color: '#d4a843',
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    color: '#9a9ab0',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

// ─── Three Phases Overview ─────────────────────────────────────────────────────
function PhasesOverview() {
  const [hoveredPhase, setHoveredPhase] = useState(null);
  return (
    <section style={{ padding: '80px 24px', background: '#0a0a0f' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px' }}>
              Complete Strategy
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px,4vw,46px)', color: '#f0ece8', margin: '0 0 12px', fontWeight: 700 }}>
              The Complete Strategy
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#9a9ab0', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              A three-phase marketing plan designed to launch, ignite, and sustain Boss Signature Dining's dominance.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {phases.map((phase, i) => {
            const isHovered = hoveredPhase === phase.id;
            return (
              <ScrollReveal key={phase.id} delay={i * 120}>
                <div
                  onMouseEnter={() => setHoveredPhase(phase.id)}
                  onMouseLeave={() => setHoveredPhase(null)}
                  style={{
                    background: isHovered ? phase.bgColor : '#1c1c2e',
                    border: `1.5px solid ${isHovered ? phase.color : 'rgba(255,255,255,0.06)'}`,
                    borderTop: `4px solid ${phase.color}`,
                    borderRadius: '16px',
                    padding: '28px 24px',
                    transition: 'all 0.25s ease',
                    transform: isHovered ? 'translateY(-4px)' : 'none',
                    boxShadow: isHovered ? `0 16px 40px ${phase.color}20` : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  {/* Phase header */}
                  <div>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '10px',
                        color: phase.color,
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        fontWeight: 600,
                      }}
                    >
                      {phase.daysLabel}
                    </span>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '22px',
                        color: '#f0ece8',
                        margin: '6px 0 4px',
                        fontWeight: 700,
                      }}
                    >
                      {phase.name}
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', margin: 0 }}>
                      {phase.period}
                    </p>
                  </div>

                  {/* Tagline */}
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: 'italic',
                      fontSize: '14px',
                      color: phase.color,
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    {phase.tagline}
                  </p>

                  {/* KPIs */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {phase.kpis.slice(0, 4).map((kpi) => (
                      <div
                        key={kpi.label}
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          borderRadius: '10px',
                          padding: '10px 12px',
                          border: '1px solid rgba(255,255,255,0.05)',
                        }}
                      >
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', color: phase.color, fontWeight: 700 }}>
                          {kpi.value}
                        </div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: '#9a9ab0', marginTop: '2px' }}>
                          {kpi.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    to={phaseRoutes[phase.id]}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: phase.color,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '13px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      marginTop: '4px',
                      transition: 'gap 0.2s',
                    }}
                  >
                    Explore Phase <ChevronRight size={14} />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Marketing Arsenal Preview ────────────────────────────────────────────────
function MarketingArsenal() {
  const preview = techniques.slice(0, 6);
  return (
    <section style={{ padding: '80px 24px', background: '#131320' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px' }}>
              The Playbook
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px,4vw,42px)', color: '#f0ece8', margin: '0 0 12px', fontWeight: 700 }}>
              10 Marketing Pillars
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#9a9ab0', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
              Every angle covered — from social media dominance to community partnerships.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {preview.map((tech, i) => (
            <ScrollReveal key={tech.id} delay={i * 70}>
              <div
                style={{
                  background: '#1c1c2e',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderLeft: `3px solid ${tech.color}`,
                  borderRadius: '12px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '15px', color: '#f0ece8', fontWeight: 600 }}>
                  {tech.name}
                </span>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12.5px', color: '#9a9ab0', margin: 0, lineHeight: 1.6 }}>
                  {tech.description.slice(0, 100)}…
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: '2px' }}>
                  {tech.phases.map((ph) => {
                    const pc = ph === 'pre-launch' ? '#d4a843' : ph === 'launch' ? '#e07b39' : '#4caf8a';
                    return (
                      <span key={ph} style={{ fontSize: '10px', color: pc, background: `${pc}15`, border: `1px solid ${pc}30`, borderRadius: '20px', padding: '2px 7px', fontFamily: "'Inter', sans-serif" }}>
                        {ph}
                      </span>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link
              to="/techniques"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#d4a843',
                border: '1.5px solid rgba(212,168,67,0.4)',
                borderRadius: '10px',
                padding: '12px 24px',
                textDecoration: 'none',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '14px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(212,168,67,0.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              Explore All Techniques <ArrowRight size={15} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Grand Opening Feature ─────────────────────────────────────────────────────
function GrandOpeningFeature() {
  const launchPhase = phases.find((p) => p.id === 'launch');
  const event = launchPhase?.event;
  if (!event) return null;

  return (
    <section style={{ padding: '80px 24px', background: '#0a0a0f' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <ScrollReveal>
          <div
            style={{
              background: '#1c1c2e',
              border: '1px solid rgba(212,168,67,0.2)',
              borderRadius: '20px',
              padding: '48px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            {/* Left: details */}
            <div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '10px',
                  color: '#e07b39',
                  textTransform: 'uppercase',
                  letterSpacing: '3px',
                  fontWeight: 600,
                }}
              >
                Featured Event
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(24px,3.5vw,38px)',
                  color: '#f0ece8',
                  margin: '10px 0 16px',
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                {event.name}
              </h2>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} color="#9a9ab0" />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0' }}>{event.date}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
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
                    <Star size={13} color="#d4a843" fill="#d4a843" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13.5px', color: '#c8c4bc', lineHeight: 1.6 }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: decorative */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(224,123,57,0.15) 0%, rgba(212,168,67,0.08) 100%)',
                border: '1px solid rgba(212,168,67,0.25)',
                borderRadius: '16px',
                padding: '40px 32px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <Crown size={40} color="#d4a843" />
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '26px',
                  color: '#f0c866',
                  margin: 0,
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {event.name}
              </h3>
              <div
                style={{
                  background: 'rgba(224,123,57,0.15)',
                  border: '1px solid rgba(224,123,57,0.35)',
                  borderRadius: '10px',
                  padding: '12px 20px',
                }}
              >
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: '#e07b39', fontWeight: 700 }}>
                  {event.date}
                </span>
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', lineHeight: 1.6, margin: 0 }}>
                An evening of fine dining, live entertainment, and unforgettable memories.
              </p>
              <Link
                to="/launch"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#e07b39',
                  color: '#fff',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '13px',
                  padding: '10px 22px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  marginTop: '8px',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                View Launch Phase <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── CTA Section ───────────────────────────────────────────────────────────────
function CTASection() {
  const [hovered, setHovered] = useState(false);
  return (
    <section
      style={{
        padding: '80px 24px',
        background: 'linear-gradient(180deg, #131320 0%, #0a0a0f 100%)',
        textAlign: 'center',
      }}
    >
      <ScrollReveal>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px,4vw,44px)', color: '#f0ece8', margin: '0 0 16px', fontWeight: 700 }}>
            Ready to{' '}
            <span style={{ color: '#d4a843' }}>Launch?</span>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#9a9ab0', lineHeight: 1.8, marginBottom: '36px' }}>
            The strategy is ready. The plan is in place. Every technique, every phase, every milestone — meticulously crafted for Boss Signature Dining's success.
          </p>
          <Link
            to="/pre-launch"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: hovered ? '#c49635' : '#d4a843',
              color: '#0a0a0f',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              padding: '15px 32px',
              borderRadius: '12px',
              textDecoration: 'none',
              transform: hovered ? 'translateY(-2px)' : 'none',
              transition: 'all 0.2s ease',
              boxShadow: hovered ? '0 12px 28px rgba(212,168,67,0.35)' : 'none',
            }}
          >
            Start with Pre-Launch <ArrowRight size={16} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ background: '#0a0a0f' }}>
      <HeroSection />
      <QuickStatsBar />
      <PhasesOverview />
      <MarketingArsenal />
      <GrandOpeningFeature />
      <CTASection />
    </div>
  );
}
