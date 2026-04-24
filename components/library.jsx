// Song Library — searchable list, inline preview

function SongLibrary({ dir = 'a', mode = 'light' }) {
  const [active, setActive] = React.useState(7);
  const [q, setQ] = React.useState('');
  const filters = ['All', 'Hymn', 'Modern', 'Communion', 'Advent', 'Praise'];
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 380px 1fr',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="library" />

      {/* List pane */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600 }}>Song Library</div>
            <button className="btn btn-primary" style={{ padding: '6px 10px', fontSize: 12 }}>{ICONS.plus} New song</button>
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-faint)' }}>{ICONS.search}</span>
            <input className="input" placeholder="Search title, author, lyrics…" style={{ paddingLeft: 30 }} value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
            {filters.map((f, i) => (
              <span key={f} className={i === 0 ? 'chip chip-accent' : 'chip'}>{f}</span>
            ))}
          </div>
        </div>
        <div className="artboard-scroll" style={{ overflow: 'auto', flex: 1 }}>
          {SAMPLE_SONGS.map(s => (
            <div key={s.id} onClick={() => setActive(s.id)} style={{
              padding: '11px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
              background: active === s.id ? 'var(--accent-soft)' : 'transparent',
              borderLeft: active === s.id ? '3px solid var(--accent)' : '3px solid transparent',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.2, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{s.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 2 }}>{s.author}</div>
                </div>
                <div className="key-badge">{s.key}</div>
              </div>
              <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                {s.tags.map(t => <span key={t} className="chip" style={{ fontSize: 10, padding: '2px 6px' }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview pane */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 22px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, lineHeight: 1.1 }}>Amazing Grace</div>
            <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>John Newton · 3/4 · 72 bpm · CCLI 22025</div>
          </div>
          <button className="btn">{ICONS.eye} Musician View</button>
          <button className="btn btn-primary">Add to playlist</button>
        </div>
        <div className="artboard-scroll" style={{ padding: '24px 36px', overflow: 'auto', flex: 1 }}>
          {AMAZING_GRACE.slides.slice(0, 2).map((s, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 8 }}>{s.label}</div>
              {s.lines.map((ln, j) => (
                <div key={j} style={{ marginBottom: 3 }}>
                  <div className="chordline" style={{ fontSize: 12.5 }}>{ln.c}</div>
                  <div className="lyricline" style={{ fontSize: 15, lineHeight: 1.4 }}>{ln.l}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Song Editor
function SongEditor({ dir = 'a', mode = 'light' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 1fr',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="library" />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 22px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>Library / Edit song</span>
          <div style={{ flex: 1 }} />
          <span className="chip">Autosaved · 11:42</span>
          <button className="btn">Cancel</button>
          <button className="btn btn-primary">Save</button>
        </div>
        <div className="artboard-scroll" style={{ padding: '24px 32px', overflow: 'auto', flex: 1, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
          {/* Left: metadata + lyrics */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>Title</label>
                <input className="input" defaultValue="Amazing Grace" style={{ marginTop: 4, fontSize: 19, fontWeight: 600, fontFamily: 'var(--font-display)' }} />
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>Author</label>
                <input className="input" defaultValue="John Newton" style={{ marginTop: 4 }} />
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>Songbook</label>
                <input className="input" defaultValue="Hymnal 2020" style={{ marginTop: 4 }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, gridColumn: 'span 2' }}>
                <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>KEY</label><input className="input" defaultValue="G" style={{ marginTop: 4 }} /></div>
                <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>TEMPO</label><input className="input" defaultValue="72" style={{ marginTop: 4 }} /></div>
                <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>TIME</label><input className="input" defaultValue="3/4" style={{ marginTop: 4 }} /></div>
              </div>
            </div>
            <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>Lyrics · ChordPro</label>
            <div style={{ marginTop: 4, padding: 14, border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-raised)', fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.7, minHeight: 260 }}>
              <div style={{ color: 'var(--text-faint)' }}>&#123;start_of_verse: Verse 1&#125;</div>
              <div>[<span style={{ color: 'var(--chord)' }}>G</span>]Amazing [<span style={{ color: 'var(--chord)' }}>G/B</span>]grace, how [<span style={{ color: 'var(--chord)' }}>C</span>]sweet the [<span style={{ color: 'var(--chord)' }}>G</span>]sound</div>
              <div>That [<span style={{ color: 'var(--chord)' }}>Em</span>]saved a [<span style={{ color: 'var(--chord)' }}>D</span>]wretch like me</div>
              <div>[<span style={{ color: 'var(--chord)' }}>G</span>]I once was [<span style={{ color: 'var(--chord)' }}>G/B</span>]lost, but [<span style={{ color: 'var(--chord)' }}>C</span>]now am [<span style={{ color: 'var(--chord)' }}>G</span>]found</div>
              <div>Was [<span style={{ color: 'var(--chord)' }}>Em</span>]blind, but [<span style={{ color: 'var(--chord)' }}>D</span>]now I [<span style={{ color: 'var(--chord)' }}>G</span>]see</div>
              <div style={{ color: 'var(--text-faint)' }}>&#123;end_of_verse&#125;</div>
            </div>
          </div>
          {/* Right: attachments + preview */}
          <div>
            <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>Song sheets</label>
            <div style={{ marginTop: 6, padding: 14, border: '1px dashed var(--border-strong)', borderRadius: 8, background: 'var(--bg-sunken)', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-faint)' }}>{ICONS.upload}</div>
              <div style={{ fontSize: 13, marginTop: 6, color: 'var(--text-muted)' }}>Drop PDFs or images</div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>or click to browse</div>
            </div>
            <div style={{ marginTop: 8, padding: '8px 12px', background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 7, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="chip" style={{ padding: '1px 6px' }}>PDF</span>
              <span style={{ flex: 1 }}>amazing-grace-choir-parts.pdf</span>
              <span style={{ color: 'var(--text-faint)' }}>2 pages</span>
            </div>
            <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)', display: 'block', marginTop: 20 }}>Preview URL</label>
            <input className="input" defaultValue="https://youtube.com/watch?v=CDdvReNKKuk" style={{ marginTop: 4 }} />
            <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)', display: 'block', marginTop: 16 }}>Tags</label>
            <div style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="chip chip-accent">hymn {ICONS.x}</span>
              <span className="chip chip-accent">grace {ICONS.x}</span>
              <span className="chip">+ add tag</span>
            </div>
            <label style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)', display: 'block', marginTop: 16 }}>CCLI</label>
            <input className="input" defaultValue="22025" style={{ marginTop: 4 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SongLibrary, SongEditor });
