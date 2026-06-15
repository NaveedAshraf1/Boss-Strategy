import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Check, Calendar, Star, ArrowRight, Target,
  BarChart2, Rocket, Sparkles, TrendingUp,
} from 'lucide-react';
import { phases, techniques } from '../data/marketingData';
import PhaseTimeline from '../components/PhaseTimeline';
import ScrollReveal from '../components/ScrollReveal';

const phaseRoutes = { 'pre-launch': '/pre-launch', launch: '/launch', ongoing: '/ongoing' };

const MILESTONES = [
  { date: 'June 15', label: 'Campaign Begins', color: '#d4a843' },
  { date: 'June 19', label: 'Influencer Preview', color: '#d4a843' },
  { date: 'June 20', label: 'Grand Opening', color: '#e07b39' },
  { date: 'Week 2', label: 'Review Drive', color: '#e07b39' },
  { date: 'Month 2', label: 'Loyalty Push', color: '#e07b39' },
  { date: 'Month 3+', label: 'SEO Dominance', color: '#4caf8a' },
];

// ─── Phase Detail Panel ────────────────────────────────────────────────────────
function PhaseDetailPanel({ phase }) {
  if (!phase) return null;

  const phaseTechs = techniques.filter((t) => t.phases.includes(phase.id));

  return (
    <div
      style={{
        background: '#131320',
        border: `1.5px solid ${phase.color}30`,
        borderTop: `4px solid ${phase.color}`,
        borderRadius: '16px',
        padding: '36px',
        marginTop: '32px',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            color: phase.color,
            textTransform: 'uppercase',
            letterSpacing: '3px',
            fontWeight: 600,
          }}
        >
          {phase.daysLabel}
        </span>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(24px,3.5vw,36px)',
            color: '#f0ece8',
            margin: '8px 0 6px',
            fontWeight: 700,
          }}
        >
          {phase.name}
        </h2>
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '15px', color: phase.color, margin: '0 0 6px' }}>
          {phase.tagline}
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', margin: 0 }}>{phase.period}</p>
      </div>

      {/* Description */}
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', lineHeight: 1.8, marginBottom: '32px' }}>
        {phase.description}
      </p>

      {/* Objectives + KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: '32px', marginBottom: '32px' }}>
        {/* Objectives */}
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', color: '#f0ece8', margin: '0 0 16px', fontWeight: 700 }}>
            Phase Objectives
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {phase.objectives.map((obj, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '20px', height: '20px', borderRadius: '50%',
                    background: `${phase.color}20`, border: `1.5px solid ${phase.color}60`,
                    flexShrink: 0, marginTop: '1px',
                  }}
                >
                  <Check size={11} color={phase.color} />
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13.5px', color: '#c8c4bc', lineHeight: 1.6 }}>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* KPIs */}
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', color: '#f0ece8', margin: '0 0 16px', fontWeight: 700 }}>
            Key Performance Indicators
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {phase.kpis.map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  background: '#1c1c2e',
                  border: `1px solid ${phase.color}20`,
                  borderRadius: '12px',
                  padding: '16px',
                }}
              >
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', color: phase.color, fontWeight: 700 }}>
                  {kpi.value}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9a9ab0', marginTop: '4px', lineHeight: 1.4 }}>
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technique pills */}
      <div style={{ marginBottom: '28px' }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '17px', color: '#f0ece8', margin: '0 0 14px', fontWeight: 700 }}>
          Key Marketing Techniques
        </h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {phaseTechs.map((t) => (
            <span
              key={t.id}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                color: t.color,
                background: `${t.color}15`,
                border: `1px solid ${t.color}40`,
                borderRadius: '20px',
                padding: '5px 14px',
                fontWeight: 500,
              }}
            >
              {t.name}
            </span>
          ))}
        </div>
      </div>

      {/* Event card */}
      {phase.event && (
        <div
          style={{
            background: '#1c1c2e',
            border: `1px solid ${phase.color}25`,
            borderRadius: '12px',
            padding: '20px 24px',
            marginBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Star size={15} color={phase.color} fill={phase.color} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '16px', color: '#f0ece8', fontWeight: 700 }}>
              {phase.event.name}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0' }}>
              📅 {phase.event.date}
            </span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0' }}>
              📍 {phase.event.venue}
            </span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: '0 0 12px', lineHeight: 1.7 }}>
            {phase.event.description}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {phase.event.highlights.map((h, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ color: phase.color, fontSize: '12px', marginTop: '2px' }}>✦</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12.5px', color: '#c8c4bc', lineHeight: 1.6 }}>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Deep dive button */}
      <Link
        to={phaseRoutes[phase.id]}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: phase.color,
          color: phase.id === 'ongoing' ? '#fff' : '#0a0a0f',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: '14px',
          padding: '12px 24px',
          borderRadius: '10px',
          textDecoration: 'none',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        Deep Dive into {phase.name} <ArrowRight size={15} />
      </Link>
    </div>
  );
}

// ─── Comparison Table ──────────────────────────────────────────────────────────
function ComparisonTable() {
  return (
    <section style={{ padding: '72px 24px', background: '#0a0a0f' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <ScrollReveal>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px,3.5vw,36px)', color: '#f0ece8', marginBottom: '32px', fontWeight: 700 }}>
            All Phases — Side by Side
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0', fontFamily: "'Inter', sans-serif" }}>
              <thead>
                <tr>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', color: '#9a9ab0', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    Metric
                  </th>
                  {phases.map((ph) => (
                    <th key={ph.id} style={{ padding: '12px 16px', textAlign: 'center', fontSize: '13px', color: ph.color, fontWeight: 600, borderBottom: `2px solid ${ph.color}` }}>
                      {ph.name}
                      <div style={{ fontSize: '10px', color: '#9a9ab0', fontWeight: 400, marginTop: '2px' }}>{ph.daysLabel}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Period */}
                <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#9a9ab0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>Period</td>
                  {phases.map((ph) => (
                    <td key={ph.id} style={{ padding: '14px 16px', textAlign: 'center', fontSize: '13px', color: '#f0ece8', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      {ph.period}
                    </td>
                  ))}
                </tr>
                {/* KPIs */}
                {[0, 1, 2, 3].map((kpiIdx) => (
                  <tr key={kpiIdx} style={{ background: kpiIdx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: '#9a9ab0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      {phases[0].kpis[kpiIdx]?.label || '—'}
                    </td>
                    {phases.map((ph) => (
                      <td key={ph.id} style={{ padding: '14px 16px', textAlign: 'center', fontSize: '14px', color: ph.color, fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.04)', fontFamily: "'Playfair Display', serif" }}>
                        {ph.kpis[kpiIdx]?.value || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
                {/* Techniques count */}
                <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#9a9ab0' }}>Techniques Active</td>
                  {phases.map((ph) => (
                    <td key={ph.id} style={{ padding: '14px 16px', textAlign: 'center', fontSize: '14px', color: ph.color, fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>
                      {ph.keyTechniques.length}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Milestones Timeline ───────────────────────────────────────────────────────
function MilestonesTimeline() {
  return (
    <section style={{ padding: '72px 24px', background: '#131320' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <ScrollReveal>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px,3.5vw,36px)', color: '#f0ece8', marginBottom: '8px', fontWeight: 700 }}>
            Strategy at a Glance
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', marginBottom: '44px' }}>
            Key milestones in the Boss Signature Dining journey.
          </p>
        </ScrollReveal>

        {/* Horizontal timeline */}
        <div style={{ position: 'relative', overflowX: 'auto', paddingBottom: '16px' }}>
          {/* Line */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: '0', minWidth: '600px' }}>
            {MILESTONES.map((m, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  {/* Connector */}
                  {i < MILESTONES.length - 1 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '17px',
                        left: '50%',
                        width: '100%',
                        height: '2px',
                        background: 'linear-gradient(90deg, rgba(212,168,67,0.4), rgba(212,168,67,0.1))',
                      }}
                    />
                  )}
                  {/* Dot */}
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: `${m.color}20`,
                      border: `2px solid ${m.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      zIndex: 1,
                      flexShrink: 0,
                    }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: m.color }} />
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '12px', padding: '0 4px' }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '13px', color: m.color, fontWeight: 700 }}>
                      {m.date}
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11.5px', color: '#9a9ab0', marginTop: '3px', lineHeight: 1.4 }}>
                      {m.label}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function StrategyPage() {
  const [activePhase, setActivePhase] = useState('pre-launch');
  const currentPhase = phases.find((p) => p.id === activePhase);

  return (
    <div style={{ background: '#0a0a0f', paddingTop: '90px' }}>
      {/* Page Header */}
      <section style={{ padding: '48px 24px 32px', background: '#0a0a0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
            <Link to="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={12} color="#6a6080" />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#d4a843' }}>Strategy</span>
          </div>

          <ScrollReveal>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '10px' }}>
              Overview
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px,5vw,56px)', color: '#f0ece8', margin: '0 0 14px', fontWeight: 700 }}>
              Marketing Strategy<br />
              <span style={{ color: '#d4a843' }}>Overview</span>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#9a9ab0', maxWidth: '560px', lineHeight: 1.8, margin: 0 }}>
              A comprehensive three-phase marketing plan covering pre-launch, the 60-day launch blitz, and an evergreen ongoing strategy.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Phase Timeline */}
      <section style={{ padding: '0 24px 0', background: '#0a0a0f' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <ScrollReveal delay={80}>
            <PhaseTimeline phases={phases} activePhase={activePhase} onPhaseChange={setActivePhase} />
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <PhaseDetailPanel phase={currentPhase} />
          </ScrollReveal>
        </div>
      </section>

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Milestones */}
      <MilestonesTimeline />
    </div>
  );
}
