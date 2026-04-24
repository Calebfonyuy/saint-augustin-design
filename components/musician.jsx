// Musician View — chord-over-lyrics, key control, metronome, sheet, preview.
// Renders inside an artboard (1280x820). Variant via `dir` prop, `mode` light/dark.

function MusicianView({ dir = 'a', mode = 'light' }) {
  const song = AMAZING_GRACE;
  const [targetKey, setTargetKey] = React.useState('A'); // transposed up a tone
  const [playing, setPlaying] = React.useState(false);
  const [bpm, setBpm] = React.useState(song.tempo);
  const keys = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

  // naive chord transposition for the sample (G→A raises whole step)
  const transposeMap = { G: 'A', 'G/B': 'A/C#', C: 'D', Em: 'F#m', D: 'E', Am: 'Bm', F: 'G' };
  const tr = (chord) => transposeMap[chord] || chord;
  const trLine = (cstr) => cstr.replace(/\S+/g, (m) => {
    const t = tr(m);
    // preserve width by padding
    return t + ' '.repeat(Math.max(0, m.length - t.length));
  });

  const bg = mode === 'dark' ? 'var(--bg)' : 'var(--bg)';
  const isDark = mode === 'dark';
  return (
    <div className={`dir-${dir} ${isDark ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', background: bg, color: 'var(--text)',
      fontFamily: 'var(--font-text)', display: 'grid', gridTemplateColumns: '1fr 340px', overflow: 'hidden',
    }}>
      {/* Main lyrics/chords pane */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, borderRight: '1px solid var(--border)' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px', borderBottom: '1px solid var(--border)' }}>
          <button className="btn btn-ghost" style={{ padding: '6px 8px' }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M10 3L5 8l5 5"/></svg>
          </button>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, lineHeight: 1.1 }}>{song.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{song.author} · {song.time} · {song.tempo} bpm · CCLI {song.ccli}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span className="chip">Sunday · Apr 27</span>
            <button className="btn btn-ghost" title="Share">{ICONS.share}</button>
            <button className="btn">{ICONS.eye} Presenter</button>
          </div>
        </div>

        {/* Key bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 22px', borderBottom: '1px solid var(--border)', background: 'var(--bg-sunken)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Key</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {keys.map(k => (
                <button key={k} onClick={() => setTargetKey(k)} style={{
                  minWidth: 30, padding: '6px 4px', borderRadius: 6, border: '1px solid transparent',
                  background: k === targetKey ? 'var(--chord)' : 'transparent',
                  color: k === targetKey ? 'var(--bg)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{k}</button>
              ))}
            </div>
            <span className="chip" style={{ marginLeft: 6 }}>Original <strong style={{ color: 'var(--text)', marginLeft: 4 }}>G</strong></span>
            <span className="chip chip-accent">+2 semitones</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => setPlaying(!playing)} className="btn" style={{ padding: '6px 10px' }}>
              {ICONS.metronome} {playing ? 'Stop' : 'Click'}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-raised)' }}>
              <button onClick={() => setBpm(b => Math.max(30, b - 1))} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 14 }}>−</button>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, minWidth: 42, textAlign: 'center' }}>{bpm} bpm</span>
              <button onClick={() => setBpm(b => b + 1)} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 14 }}>+</button>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[0,1,2].map(i => <div key={i} style={{
                width: 8, height: 8, borderRadius: 4,
                background: playing && i === 0 ? 'var(--chord)' : 'var(--border-strong)',
                transition: 'background .1s'
              }}/>)}
            </div>
          </div>
        </div>

        {/* Lyrics body */}
        <div className="artboard-scroll" style={{ padding: '28px 42px 40px', overflow: 'auto', flex: 1, fontSize: 17, lineHeight: 2.2 }}>
          {song.slides.map((slide, i) => (
            <div key={i} style={{ marginBottom: 30 }}>
              <div style={{
                display: 'inline-block',
                fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em',
                color: 'var(--text-faint)', textTransform: 'uppercase',
                padding: '2px 8px', borderRadius: 4, border: '1px solid var(--border)',
                marginBottom: 10,
              }}>{slide.label}</div>
              {slide.lines.map((ln, j) => (
                <div key={j} style={{ marginBottom: 4 }}>
                  <div className="chordline" style={{ fontSize: 13.5, letterSpacing: '0.04em' }}>{trLine(ln.c)}</div>
                  <div className="lyricline" style={{ fontSize: 17, lineHeight: 1.4 }}>{ln.l}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Right pane — sheet + preview + notes */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 6 }}>
          {['Sheet', 'Audio', 'Notes', 'History'].map((t, i) => (
            <button key={t} className="btn btn-ghost" style={{
              padding: '6px 10px', fontSize: 12,
              borderBottom: i === 0 ? '2px solid var(--accent)' : '2px solid transparent',
              color: i === 0 ? 'var(--text)' : 'var(--text-muted)',
              borderRadius: 0,
            }}>{t}</button>
          ))}
        </div>

        {/* Sheet — placeholder page */}
        <div style={{ flex: 1, padding: 18, overflow: 'auto' }}>
          <div style={{
            aspectRatio: '0.77',
            background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 6,
            padding: 14, fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-faint)',
            backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 22px, var(--border) 22px, var(--border) 23px)`,
            position: 'relative',
          }}>
            <div style={{ position: 'absolute', top: 8, right: 10, padding: '2px 6px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 3, fontSize: 9 }}>sheet.pdf · p.1</div>
            <div style={{ position: 'absolute', top: '44%', left: 0, right: 0, textAlign: 'center', fontSize: 11, color: 'var(--text-faint)' }}>[ musical notation ]</div>
          </div>
        </div>

        {/* Preview — YouTube placeholder */}
        <div style={{ borderTop: '1px solid var(--border)', padding: 14 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 8 }}>Preview</div>
          <div style={{
            aspectRatio: '16/9', background: 'var(--bg-sunken)', borderRadius: 6,
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ width: 38, height: 38, borderRadius: 19, background: 'var(--accent)', display: 'grid', placeItems: 'center', color: 'var(--accent-fg)' }}>{ICONS.play}</div>
            <div style={{ position: 'absolute', bottom: 6, left: 8, fontSize: 10, color: 'var(--text-faint)' }}>youtube.com/watch?v=… · 4:32</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MusicianView });
