import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, X, ChevronRight, ChevronDown, Filter,
  Layers, Star,
} from 'lucide-react';
import { techniques } from '../data/marketingData';
import ContentBlock from '../components/ContentBlock';
import ScrollReveal from '../components/ScrollReveal';

const PHASE_FILTERS = [
  { label: 'All', value: 'all', color: '#d4a843' },
  { label: 'Pre-Launch', value: 'pre-launch', color: '#d4a843' },
  { label: 'Launch', value: 'launch', color: '#e07b39' },
  { label: 'Ongoing', value: 'ongoing', color: '#4caf8a' },
];

const PHASE_COLOR = { 'pre-launch': '#d4a843', launch: '#e07b39', ongoing: '#4caf8a' };

// ─── Sidebar Technique Item ────────────────────────────────────────────────────
function SidebarItem({ technique, isActive, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        background: isActive
          ? `${technique.color}14`
          : hovered
          ? 'rgba(255,255,255,0.03)'
          : 'transparent',
        border: `1px solid ${isActive ? technique.color + '45' : 'transparent'}`,
        borderRadius: '10px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.18s ease',
      }}
    >
      {/* Color dot */}
      <div
        style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          background: technique.color,
          flexShrink: 0,
        }}
      />
      {/* Name + count */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13.5px',
            fontWeight: isActive ? 600 : 400,
            color: isActive ? technique.color : '#c8c4bc',
            lineHeight: 1.3,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {technique.name}
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#6a6080', marginTop: '2px' }}>
          {technique.subTechniques?.length || 0} sub-techniques
        </div>
      </div>
      {isActive && <ChevronRight size={14} color={technique.color} />}
    </button>
  );
}

// ─── Sub-Technique Tab ─────────────────────────────────────────────────────────
function SubTechTab({ sub, isActive, color, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        background: isActive ? `${color}18` : hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
        border: `1.5px solid ${isActive ? color + '60' : 'rgba(255,255,255,0.08)'}`,
        borderBottom: isActive ? `2px solid ${color}` : '2px solid transparent',
        borderRadius: '8px 8px 0 0',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
        fontFamily: "'Inter', sans-serif",
        fontSize: '13px',
        fontWeight: isActive ? 600 : 400,
        color: isActive ? color : '#9a9ab0',
        whiteSpace: 'nowrap',
      }}
    >
      {sub.name}
      {sub.badge && (
        <span
          style={{
            fontSize: '10px',
            color,
            background: `${color}20`,
            border: `1px solid ${color}40`,
            borderRadius: '20px',
            padding: '1px 7px',
          }}
        >
          {sub.badge}
        </span>
      )}
    </button>
  );
}

// ─── Right Panel Content ───────────────────────────────────────────────────────
function TechniqueDetail({ technique, activeSubId, onSubChange }) {
  const activeSub = technique.subTechniques?.find((s) => s.id === activeSubId)
    || technique.subTechniques?.[0];

  return (
    <div>
      {/* Technique Header */}
      <div
        style={{
          background: '#131320',
          border: `1.5px solid ${technique.color}30`,
          borderTop: `4px solid ${technique.color}`,
          borderRadius: '16px',
          padding: '28px 32px',
          marginBottom: '24px',
        }}
      >
        {/* Name + phase badges */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', marginBottom: '12px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(22px,3vw,30px)', color: '#f0ece8', margin: 0, fontWeight: 700 }}>
            {technique.name}
          </h2>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {technique.phases.map((ph) => {
              const pc = PHASE_COLOR[ph] || '#d4a843';
              return (
                <span key={ph} style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: pc, background: `${pc}15`, border: `1px solid ${pc}40`, borderRadius: '20px', padding: '3px 10px', fontWeight: 500, textTransform: 'capitalize' }}>
                  {ph}
                </span>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', lineHeight: 1.8, margin: '0 0 20px' }}>
          {technique.description}
        </p>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {technique.stats?.map((stat) => (
            <div
              key={stat.label}
              style={{
                background: '#1c1c2e',
                border: `1px solid ${technique.color}20`,
                borderRadius: '10px',
                padding: '12px 18px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: technique.color, fontWeight: 700 }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9a9ab0', marginTop: '3px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-technique tabs */}
      {technique.subTechniques && technique.subTechniques.length > 0 && (
        <>
          <div
            style={{
              display: 'flex',
              gap: '4px',
              flexWrap: 'wrap',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '0',
              paddingBottom: '0',
            }}
          >
            {technique.subTechniques.map((sub) => (
              <SubTechTab
                key={sub.id}
                sub={sub}
                isActive={activeSub?.id === sub.id}
                color={technique.color}
                onClick={() => onSubChange(sub.id)}
              />
            ))}
          </div>

          {/* Active sub content */}
          {activeSub && (
            <div
              style={{
                background: '#131320',
                border: `1px solid ${technique.color}20`,
                borderTop: 'none',
                borderRadius: '0 0 16px 16px',
                padding: '28px 28px 32px',
              }}
            >
              {/* Sub-technique header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: '#f0ece8', margin: '0 0 4px', fontWeight: 700 }}>
                    {activeSub.name}
                  </h3>
                  {activeSub.badge && (
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '11px',
                        color: technique.color,
                        background: `${technique.color}15`,
                        border: `1px solid ${technique.color}40`,
                        borderRadius: '20px',
                        padding: '3px 12px',
                        display: 'inline-block',
                        marginBottom: '8px',
                      }}
                    >
                      {activeSub.badge}
                    </span>
                  )}
                </div>
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13.5px', color: '#9a9ab0', lineHeight: 1.8, marginBottom: '24px' }}>
                {activeSub.description}
              </p>

              {/* Content blocks */}
              {(activeSub.content || []).map((block, i) => (
                <ContentBlock key={i} block={block} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── Empty State ───────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        textAlign: 'center',
        background: '#131320',
        border: '1px solid rgba(212,168,67,0.12)',
        borderRadius: '16px',
      }}
    >
      <Layers size={48} color="rgba(212,168,67,0.3)" style={{ marginBottom: '20px' }} />
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', color: '#f0ece8', margin: '0 0 10px', fontWeight: 700 }}>
        Select a Technique
      </h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#9a9ab0', maxWidth: '340px', lineHeight: 1.7, margin: 0 }}>
        Choose a marketing technique from the sidebar to explore its sub-techniques, strategies, and detailed action plans.
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TechniquesPage() {
  const [activeTechniqueId, setActiveTechniqueId] = useState(null);
  const [activeSubTechniqueId, setActiveSubTechniqueId] = useState(null);
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const contentRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter techniques
  const filteredTechniques = techniques.filter((t) => {
    const matchesPhase = phaseFilter === 'all' || t.phases.includes(phaseFilter);
    const matchesSearch = !searchQuery || t.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPhase && matchesSearch;
  });

  const activeTechnique = techniques.find((t) => t.id === activeTechniqueId);

  const handleTechniqueSelect = (id) => {
    setActiveTechniqueId(id);
    setActiveSubTechniqueId(null);
    // On mobile, scroll to content
    if (isMobile && contentRef.current) {
      setTimeout(() => contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  };

  return (
    <div style={{ background: '#0a0a0f', paddingTop: '90px', minHeight: '100vh' }}>
      {/* Page Header */}
      <section style={{ padding: '48px 24px 32px', background: '#0a0a0f' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
            <Link to="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9a9ab0', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={12} color="#6a6080" />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#d4a843' }}>Techniques Library</span>
          </div>

          <ScrollReveal>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#d4a843', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '10px' }}>
              Interactive Library
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px,5vw,54px)', color: '#f0ece8', margin: '0 0 12px', fontWeight: 700 }}>
              Marketing Techniques<br />
              <span style={{ color: '#d4a843' }}>Library</span>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#9a9ab0', maxWidth: '540px', lineHeight: 1.8, margin: 0 }}>
              35+ sub-techniques across 10 disciplines. Select any technique to explore detailed strategies, checklists, and action plans.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ padding: '0 24px 24px', background: '#0a0a0f', position: 'sticky', top: '70px', zIndex: 100, backdropFilter: 'blur(8px)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              background: '#131320',
              border: '1px solid rgba(212,168,67,0.15)',
              borderRadius: '14px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            {/* Phase filters */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={14} color="#9a9ab0" />
              {PHASE_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setPhaseFilter(f.value)}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    fontWeight: phaseFilter === f.value ? 600 : 400,
                    color: phaseFilter === f.value ? f.color : '#9a9ab0',
                    background: phaseFilter === f.value ? `${f.color}15` : 'transparent',
                    border: `1px solid ${phaseFilter === f.value ? f.color + '50' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: '20px',
                    padding: '5px 14px',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#1c1c2e', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '7px 14px', flex: 1, minWidth: '180px' }}>
              <Search size={14} color="#9a9ab0" />
              <input
                type="text"
                placeholder="Search techniques…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: '#f0ece8',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  width: '100%',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
                >
                  <X size={13} color="#9a9ab0" />
                </button>
              )}
            </div>

            {/* Result count */}
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#6a6080', whiteSpace: 'nowrap' }}>
              {filteredTechniques.length} of {techniques.length} shown
            </span>
          </div>
        </div>
      </section>

      {/* Two-Panel Layout */}
      <section style={{ padding: '0 24px 80px', background: '#0a0a0f' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: isMobile ? 'block' : 'grid',
            gridTemplateColumns: isMobile ? undefined : '300px 1fr',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {/* ── Sidebar ── */}
          <div
            style={{
              background: '#131320',
              border: '1px solid rgba(212,168,67,0.12)',
              borderRadius: '16px',
              padding: '16px',
              position: isMobile ? 'static' : 'sticky',
              top: '148px',
              maxHeight: isMobile ? 'none' : 'calc(100vh - 180px)',
              overflowY: 'auto',
              marginBottom: isMobile ? '24px' : 0,
            }}
          >
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9a9ab0', textTransform: 'uppercase', letterSpacing: '2px', padding: '4px 8px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '8px' }}>
              {filteredTechniques.length} Techniques
            </div>

            {filteredTechniques.length === 0 ? (
              <div style={{ padding: '24px 8px', textAlign: 'center' }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#9a9ab0', margin: 0 }}>
                  No techniques match your filters.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {filteredTechniques.map((tech) => (
                  <SidebarItem
                    key={tech.id}
                    technique={tech}
                    isActive={activeTechniqueId === tech.id}
                    onClick={() => handleTechniqueSelect(tech.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── Main Content ── */}
          <div ref={contentRef}>
            {activeTechnique ? (
              <TechniqueDetail
                technique={activeTechnique}
                activeSubId={activeSubTechniqueId || activeTechnique.subTechniques?.[0]?.id}
                onSubChange={setActiveSubTechniqueId}
              />
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
