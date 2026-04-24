// STAUG shared UI primitives used across all directions.
// Each Chrome/Screen component takes a `dir` prop ('a'|'b'|'c') and a `mode` ('light'|'dark').

const ICONS = {
  search: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="5"/><path d="M11 11l3 3" strokeLinecap="round"/></svg>,
  plus: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10"/></svg>,
  music: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 13V3l7-1v10" strokeLinejoin="round"/><circle cx="4.5" cy="13" r="1.5"/><circle cx="11.5" cy="12" r="1.5"/></svg>,
  list: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M5 4h9M5 8h9M5 12h9M2 4h.01M2 8h.01M2 12h.01"/></svg>,
  cast: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 6V4a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H9"/><path d="M2 9a5 5 0 015 5M2 12a2 2 0 012 2M2 14h.01"/></svg>,
  user: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="5.5" r="2.5"/><path d="M3 14c0-2.5 2-4.5 5-4.5s5 2 5 4.5"/></svg>,
  cog: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="8" cy="8" r="2.2"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4"/></svg>,
  play: <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 2l7 4-7 4z"/></svg>,
  pause: <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="3" y="2" width="2.5" height="8"/><rect x="6.5" y="2" width="2.5" height="8"/></svg>,
  chev: <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 1l4 4-4 4"/></svg>,
  dots: <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="8" r="1.3"/><circle cx="8" cy="8" r="1.3"/><circle cx="13" cy="8" r="1.3"/></svg>,
  drag: <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><circle cx="3" cy="3" r="1.1"/><circle cx="9" cy="3" r="1.1"/><circle cx="3" cy="7" r="1.1"/><circle cx="9" cy="7" r="1.1"/><circle cx="3" cy="11" r="1.1"/><circle cx="9" cy="11" r="1.1"/></svg>,
  upload: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 11V2M4.5 5.5L8 2l3.5 3.5"/><path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2"/></svg>,
  check: <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5l2.5 2.5L9.5 3.5"/></svg>,
  metronome: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M5 14l1-11h4l1 11z"/><path d="M8 11l3-5"/></svg>,
  share: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="12" cy="3.5" r="1.8"/><circle cx="4" cy="8" r="1.8"/><circle cx="12" cy="12.5" r="1.8"/><path d="M10.4 4.4l-4.8 2.7M10.4 11.6l-4.8-2.7"/></svg>,
  eye: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1 8s2.5-4.5 7-4.5S15 8 15 8s-2.5 4.5-7 4.5S1 8 1 8z"/><circle cx="8" cy="8" r="2"/></svg>,
  monitor: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><rect x="1.5" y="2.5" width="13" height="9" rx="1"/><path d="M5 14h6M8 11.5V14"/></svg>,
  download: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v9M4.5 7.5L8 11l3.5-3.5"/><path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2"/></svg>,
  filter: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 4h12M4 8h8M6 12h4"/></svg>,
  x: <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>,
  sun: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/></svg>,
  moon: <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M13 9.5A5 5 0 016.5 3a5.5 5.5 0 107 6.5z"/></svg>,
};

// Brand mark — three variants
function BrandMark({ dir = 'a', size = 20 }) {
  const stroke = 'currentColor';
  if (dir === 'a') {
    // Serif S monogram in a thin ring
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg width={size} height={size} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10.5" fill="none" stroke={stroke} strokeWidth="1.2"/>
          <text x="12" y="16.5" textAnchor="middle" fontFamily="Crimson Pro, serif" fontWeight="600" fontSize="13" fill={stroke}>S</text>
        </svg>
        <span style={{ fontFamily: 'Crimson Pro, serif', fontWeight: 600, fontSize: 15, letterSpacing: '0.14em' }}>STAUG</span>
      </span>
    );
  }
  if (dir === 'b') {
    // Geometric · two offset bars (a split "augmented" glyph)
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg width={size} height={size} viewBox="0 0 24 24">
          <rect x="4" y="4" width="7" height="16" rx="1" fill={stroke}/>
          <rect x="13" y="8" width="7" height="12" rx="1" fill={stroke} opacity="0.45"/>
        </svg>
        <span style={{ fontFamily: 'Geist, Inter, sans-serif', fontWeight: 600, fontSize: 14, letterSpacing: '-0.01em' }}>staug</span>
      </span>
    );
  }
  // c — bold diamond chevron
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d="M12 2L22 12L12 22L2 12Z" fill="none" stroke={stroke} strokeWidth="1.6"/>
        <path d="M7 12L12 7L17 12L12 17Z" fill={stroke}/>
      </svg>
      <span style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', fontWeight: 500, fontSize: 16 }}>Staug</span>
    </span>
  );
}

// Reusable sidebar (for admin/library/editor) — compact
function SideNav({ dir = 'a', active = 'library' }) {
  const items = [
    { id: 'dash', label: 'Dashboard', icon: ICONS.list },
    { id: 'library', label: 'Song Library', icon: ICONS.music },
    { id: 'playlists', label: 'Playlists', icon: ICONS.list },
    { id: 'project', label: 'Projection', icon: ICONS.cast },
    { id: 'admin', label: 'Admin', icon: ICONS.cog },
  ];
  return (
    <nav style={{
      width: 196, borderRight: '1px solid var(--border)',
      background: 'var(--bg)', padding: '16px 10px', display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div style={{ padding: '4px 6px 6px', color: 'var(--text)' }}>
        <BrandMark dir={dir} />
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', padding: '8px 8px 2px', textTransform: 'uppercase' }}>Workspace</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map(i => (
          <div key={i.id} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '8px 10px', borderRadius: 7,
            background: i.id === active ? 'var(--accent-soft)' : 'transparent',
            color: i.id === active ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: 13, fontWeight: i.id === active ? 600 : 500,
          }}>
            <span style={{ color: i.id === active ? 'var(--accent)' : 'var(--text-faint)' }}>{i.icon}</span>
            {i.label}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 'auto', padding: '10px 8px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 26, height: 26, borderRadius: 13, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>MR</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', lineHeight: 1.2 }}>Marie R.</div>
          <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Musician · Admin</div>
        </div>
      </div>
    </nav>
  );
}

// Top bar used in several screens
function TopBar({ dir, title, subtitle, actions }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '14px 22px', borderBottom: '1px solid var(--border)', background: 'var(--bg)',
      minHeight: 56,
    }}>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, color: 'var(--text)', lineHeight: 1.1 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      {actions}
    </div>
  );
}

Object.assign(window, { ICONS, BrandMark, SideNav, TopBar });
