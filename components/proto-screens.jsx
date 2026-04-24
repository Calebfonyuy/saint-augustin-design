// Prototype screens for STAUG — Direction A, navigable, tweaks-reactive.

function AppShell({ nav, active, children, action }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: ICONS.list },
    { id: 'library',   label: 'Song Library', icon: ICONS.music },
    { id: 'playlists', label: 'Playlists', icon: ICONS.list },
    { id: 'controller',label: 'Projection', icon: ICONS.cast },
    { id: 'admin',     label: 'Admin', icon: ICONS.cog },
  ];
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '212px 1fr', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden' }}>
      <nav style={{ borderRight: '1px solid var(--border)', padding: '18px 10px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ padding: '2px 6px 8px', color: 'var(--text)' }}><BrandMark dir="a" /></div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', padding: '8px 8px 2px', textTransform: 'uppercase' }}>Workspace</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map(i => (
            <button key={i.id} onClick={() => nav(i.id)} style={{
              border: 'none', background: i.id === active ? 'var(--accent-soft)' : 'transparent',
              color: i.id === active ? 'var(--accent)' : 'var(--text-muted)',
              padding: '9px 10px', borderRadius: 7, textAlign: 'left',
              display: 'flex', alignItems: 'center', gap: 10,
              fontSize: 13, fontWeight: i.id === active ? 600 : 500, cursor: 'pointer',
            }}>
              <span>{i.icon}</span>{i.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 'auto', padding: '10px 8px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>MR</div>
          <div><div style={{ fontSize: 12, fontWeight: 600 }}>Marie R.</div><div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Admin · Musician</div></div>
        </div>
      </nav>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0 }}>{children}</div>
    </div>
  );
}

function LoginScreen({ nav }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--bg)', fontFamily: 'var(--font-text)', color: 'var(--text)' }}>
      <div style={{ padding: '48px', background: 'var(--bg-sunken)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <BrandMark dir="a" size={22} />
        <div style={{ marginTop: 'auto' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 500, lineHeight: 1.1 }}>Qui cantat,<br/><em style={{ color: 'var(--accent)' }}>bis orat.</em></div>
          <div style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 16, maxWidth: 360 }}>He who sings, prays twice. A quiet place to keep songs, build sets, and run your Sunday.</div>
        </div>
      </div>
      <div style={{ padding: '56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 340 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600 }}>Welcome back</div>
          <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 6 }}>Sign in to continue to your workspace.</div>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Email</label><input className="input" defaultValue="marie@staug.app" style={{ marginTop: 4 }} /></div>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Password</label><input className="input" type="password" defaultValue="••••••••" style={{ marginTop: 4 }} /></div>
            <button className="btn btn-primary" onClick={() => nav('dashboard')} style={{ padding: '11px 14px', justifyContent: 'center', fontSize: 14 }}>Sign in</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><div style={{ flex: 1, height: 1, background: 'var(--border)' }} /><span style={{ fontSize: 11, color: 'var(--text-faint)' }}>or</span><div style={{ flex: 1, height: 1, background: 'var(--border)' }} /></div>
            <button className="btn" onClick={() => nav('dashboard')} style={{ padding: '11px 14px', justifyContent: 'center' }}>Continue with Google</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardScreen({ nav }) {
  return (
    <AppShell nav={nav} active="dashboard">
      <div style={{ padding: '28px 32px 10px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600 }}>Good morning, Marie.</div>
        <div style={{ fontSize: 14, color: 'var(--text-faint)', marginTop: 6, fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>“Qui cantat, bis orat.”</div>
      </div>
      <div style={{ padding: '16px 32px 32px', overflow: 'auto', flex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 22 }}>
          {[
            { t: 'New playlist', s: 'For an upcoming service', i: ICONS.plus, go: 'playlists' },
            { t: 'Open library', s: '128 songs', i: ICONS.music, go: 'library' },
            { t: 'Go live', s: 'Start projection', i: ICONS.cast, go: 'controller' },
            { t: 'Import', s: 'VideoPsalm, ChordPro…', i: ICONS.upload, go: 'import' },
          ].map(c => (
            <button key={c.t} onClick={() => nav(c.go)} className="card" style={{ padding: 16, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--accent)', marginBottom: 10 }}>{c.i}</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{c.t}</div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{c.s}</div>
            </button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Upcoming</div>
              <span onClick={() => nav('playlists')} style={{ fontSize: 12, color: 'var(--accent)', cursor: 'pointer' }}>See all →</span>
            </div>
            <div className="card">
              {SAMPLE_PLAYLISTS.slice(0, 4).map((p, i) => (
                <div key={p.id} onClick={() => nav('playlist', { playlistId: p.id })} style={{ padding: '14px 16px', borderBottom: i < 3 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                  <div style={{ minWidth: 58, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', textAlign: 'right' }}>{p.date}</div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{p.songs} songs · {p.owner}</div></div>
                  <div style={{ display: 'flex', gap: 4 }}>{p.tags.map(t => <span key={t} className="chip" style={{ fontSize: 10 }}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 10 }}>Recent songs</div>
            <div className="card">
              {SAMPLE_SONGS.slice(0, 6).map((s, i) => (
                <div key={s.id} onClick={() => nav('musician', { songId: s.id })} style={{ padding: '12px 14px', borderBottom: i < 5 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{s.title}</div>
                  <div className="key-badge">{s.key}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function LibraryScreen({ nav, activeId, setActiveId }) {
  const [q, setQ] = React.useState('');
  const songs = SAMPLE_SONGS.filter(s => !q || (s.title + s.author).toLowerCase().includes(q.toLowerCase()));
  const active = SAMPLE_SONGS.find(s => s.id === activeId) || SAMPLE_SONGS[0];
  return (
    <AppShell nav={nav} active="library">
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', flex: 1, minHeight: 0 }}>
        <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600 }}>Song Library</div>
              <button onClick={() => nav('editor')} className="btn btn-primary" style={{ padding: '6px 10px', fontSize: 12 }}>{ICONS.plus} New song</button>
            </div>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-faint)' }}>{ICONS.search}</span>
              <input className="input" placeholder="Search title, author, lyrics…" style={{ paddingLeft: 30 }} value={q} onChange={e => setQ(e.target.value)} />
            </div>
          </div>
          <div style={{ overflow: 'auto', flex: 1 }}>
            {songs.map(s => (
              <div key={s.id} onClick={() => setActiveId(s.id)} style={{
                padding: '12px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
                background: activeId === s.id ? 'var(--accent-soft)' : 'transparent',
                borderLeft: activeId === s.id ? '3px solid var(--accent)' : '3px solid transparent',
              }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 14, fontWeight: 600 }}>{s.title}</div><div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 2 }}>{s.author}</div></div>
                  <div className="key-badge">{s.key}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>{active.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{active.author} · {active.time} · {active.tempo} bpm · CCLI {active.ccli}</div>
            </div>
            <button onClick={() => nav('editor')} className="btn">Edit</button>
            <button onClick={() => nav('musician')} className="btn btn-primary">{ICONS.eye} Musician View</button>
          </div>
          <div style={{ padding: '24px 36px', overflow: 'auto', flex: 1 }}>
            {AMAZING_GRACE.slides.slice(0, 2).map((s, i) => (
              <div key={i} style={{ marginBottom: 28 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 8 }}>{s.label}</div>
                {s.lines.map((ln, j) => <div key={j} style={{ marginBottom: 3 }}><div className="chordline" style={{ fontSize: 12.5 }}>{ln.c}</div><div className="lyricline" style={{ fontSize: 16, lineHeight: 1.4 }}>{ln.l}</div></div>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function EditorScreen({ nav }) {
  return (
    <AppShell nav={nav} active="library">
      <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span onClick={() => nav('library')} style={{ cursor: 'pointer', fontSize: 12, color: 'var(--text-faint)' }}>← Library</span>
        <div style={{ flex: 1 }} />
        <span className="chip">Autosaved</span>
        <button onClick={() => nav('library')} className="btn">Done</button>
      </div>
      <div style={{ padding: '24px 32px', overflow: 'auto', flex: 1, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Title</label>
          <input className="input" defaultValue="Amazing Grace" style={{ marginTop: 4, fontSize: 20, fontWeight: 600, fontFamily: 'var(--font-display)' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>AUTHOR</label><input className="input" defaultValue="John Newton" style={{ marginTop: 4 }} /></div>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>SONGBOOK</label><input className="input" defaultValue="Hymnal 2020" style={{ marginTop: 4 }} /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 12 }}>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>KEY</label><input className="input" defaultValue="G" style={{ marginTop: 4 }} /></div>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>TEMPO</label><input className="input" defaultValue="72" style={{ marginTop: 4 }} /></div>
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>TIME</label><input className="input" defaultValue="3/4" style={{ marginTop: 4 }} /></div>
          </div>
          <label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block', marginTop: 18 }}>Lyrics · ChordPro</label>
          <textarea className="input" style={{ marginTop: 4, minHeight: 260, fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.6 }} defaultValue={`{start_of_verse: Verse 1}
[G]Amazing [G/B]grace, how [C]sweet the [G]sound
That [Em]saved a [D]wretch like me
[G]I once was [G/B]lost, but [C]now am [G]found
Was [Em]blind, but [D]now I [G]see
{end_of_verse}`} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Song sheets</label>
          <div style={{ marginTop: 6, padding: 18, border: '1px dashed var(--border-strong)', borderRadius: 8, background: 'var(--bg-sunken)', textAlign: 'center' }}>
            <div style={{ color: 'var(--text-faint)' }}>{ICONS.upload}</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Drop PDFs or images</div>
          </div>
          <label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block', marginTop: 18 }}>Preview URL</label>
          <input className="input" defaultValue="https://youtube.com/watch?v=CDdvReNKKuk" style={{ marginTop: 4 }} />
          <label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em', display: 'block', marginTop: 18 }}>Tags</label>
          <div style={{ marginTop: 6, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="chip chip-accent">hymn</span><span className="chip chip-accent">grace</span><span className="chip">+ add</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function MusicianScreen({ nav }) {
  const song = AMAZING_GRACE;
  const keys = ['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
  const [k, setK] = React.useState('A');
  const [bpm, setBpm] = React.useState(song.tempo);
  const [playing, setPlaying] = React.useState(false);
  const [tab, setTab] = React.useState('sheet');
  const offsets = { C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11 };
  const sharps = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const flats  = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
  const preferFlat = ['F','Bb','Eb','Ab','Db','Gb'].includes(k);
  const trNote = (n) => {
    if (!n) return n;
    const base = n.match(/^([A-G](?:#|b)?)(.*)$/); if (!base) return n;
    const idx = offsets[base[1]]; if (idx == null) return n;
    const delta = offsets[k] - offsets[song.originalKey];
    const t = (idx + delta + 120) % 12;
    const scale = preferFlat ? flats : sharps;
    return scale[t] + base[2];
  };
  const trChord = (ch) => ch.replace(/([A-G](?:#|b)?)([^/\s]*)(?:\/([A-G](?:#|b)?))?/g, (m, a, tail, bass) => trNote(a) + tail + (bass ? '/' + trNote(bass) : ''));
  const trLine = (cstr) => {
    // Preserve alignment: replace each token in place with same width
    return cstr.replace(/\S+/g, (m) => { const r = trChord(m); return r + ' '.repeat(Math.max(0, m.length - r.length)); });
  };
  const delta = ((offsets[k] - offsets[song.originalKey]) + 12) % 12;
  const deltaLabel = delta === 0 ? 'original' : (delta <= 6 ? `+${delta}` : `−${12 - delta}`) + ' semitones';

  return (
    <AppShell nav={nav} active="library">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, borderRight: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderBottom: '1px solid var(--border)' }}>
            <span onClick={() => nav('library')} style={{ cursor: 'pointer', fontSize: 12, color: 'var(--text-faint)' }}>← Library</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600 }}>{song.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{song.author} · {song.time} · CCLI {song.ccli}</div>
            </div>
            <span className="chip">Sunday · Apr 27</span>
            <button className="btn">{ICONS.share}</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-sunken)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Key</div>
            <div style={{ display: 'flex', gap: 3 }}>
              {keys.map(kk => (
                <button key={kk} onClick={() => setK(kk)} style={{
                  minWidth: 30, padding: '6px 4px', borderRadius: 6, border: 'none',
                  background: kk === k ? 'var(--chord)' : 'transparent',
                  color: kk === k ? 'var(--bg)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{kk}</button>
              ))}
            </div>
            <span className="chip">orig <strong style={{ color: 'var(--text)', marginLeft: 4 }}>{song.originalKey}</strong></span>
            <span className="chip chip-accent">{deltaLabel}</span>
            <div style={{ flex: 1 }} />
            <button onClick={() => setPlaying(!playing)} className="btn" style={{ padding: '6px 10px' }}>{ICONS.metronome} {playing ? 'Stop' : 'Click'}</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-raised)' }}>
              <button onClick={() => setBpm(b => Math.max(30, b - 1))} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}>−</button>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, minWidth: 42, textAlign: 'center' }}>{bpm} bpm</span>
              <button onClick={() => setBpm(b => b + 1)} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}>+</button>
            </div>
          </div>
          <div style={{ padding: '28px 42px 40px', overflow: 'auto', flex: 1, fontSize: 17, lineHeight: 2.2 }}>
            {song.slides.map((slide, i) => (
              <div key={i} style={{ marginBottom: 32 }}>
                <div style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase', padding: '2px 8px', borderRadius: 4, border: '1px solid var(--border)', marginBottom: 10 }}>{slide.label}</div>
                {slide.lines.map((ln, j) => (
                  <div key={j} style={{ marginBottom: 4 }}>
                    <div className="chordline" style={{ fontSize: 13.5 }}>{trLine(ln.c)}</div>
                    <div className="lyricline" style={{ fontSize: 17, lineHeight: 1.4 }}>{ln.l}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 4 }}>
            {['sheet','audio','notes'].map(t => (
              <button key={t} onClick={() => setTab(t)} className="btn btn-ghost" style={{
                padding: '6px 10px', fontSize: 12, borderRadius: 0,
                borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent',
                color: tab === t ? 'var(--text)' : 'var(--text-muted)', textTransform: 'capitalize',
              }}>{t}</button>
            ))}
          </div>
          <div style={{ flex: 1, padding: 18, overflow: 'auto' }}>
            {tab === 'sheet' && <div style={{ aspectRatio: '0.77', background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 6, padding: 14, backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 22px, var(--border) 22px, var(--border) 23px)`, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 8, right: 10, padding: '2px 6px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 3, fontSize: 9, fontFamily: 'var(--font-mono)' }}>sheet.pdf · p.1</div>
              <div style={{ position: 'absolute', top: '44%', left: 0, right: 0, textAlign: 'center', fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>[ musical notation ]</div>
            </div>}
            {tab === 'audio' && <div style={{ aspectRatio: '16/9', background: 'var(--bg-sunken)', borderRadius: 6, border: '1px solid var(--border)', display: 'grid', placeItems: 'center' }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: 'var(--accent)', display: 'grid', placeItems: 'center', color: 'var(--accent-fg)' }}>{ICONS.play}</div>
            </div>}
            {tab === 'notes' && <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-muted)' }}>
              <p><em>— Rose: can we do this in A? G is too low for me.</em></p>
              <p><em>— Let's end on verse 4 a cappella, congregation only.</em></p>
            </div>}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function PlaylistsIndex({ nav }) {
  return (
    <AppShell nav={nav} active="playlists">
      <div style={{ padding: '22px 32px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600 }}>Playlists</div>
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary">{ICONS.plus} New playlist</button>
      </div>
      <div style={{ padding: '20px 32px', overflow: 'auto', flex: 1 }}>
        <div className="card">
          {SAMPLE_PLAYLISTS.map((p, i) => (
            <div key={p.id} onClick={() => nav('playlist', { playlistId: p.id })} style={{ padding: '14px 18px', borderBottom: i < SAMPLE_PLAYLISTS.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
              <div style={{ minWidth: 70, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>{p.date}</div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{p.songs} songs · {p.owner}</div></div>
              <div style={{ display: 'flex', gap: 4 }}>{p.tags.map(t => <span key={t} className="chip" style={{ fontSize: 10 }}>{t}</span>)}</div>
              <span style={{ color: 'var(--text-faint)' }}>{ICONS.chev}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function PlaylistScreen({ nav, id }) {
  const p = SAMPLE_PLAYLISTS.find(x => x.id === id) || SAMPLE_PLAYLISTS[0];
  return (
    <AppShell nav={nav} active="playlists">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)', minHeight: 0 }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>
            <span onClick={() => nav('playlists')} style={{ cursor: 'pointer', fontSize: 12, color: 'var(--text-faint)' }}>← Playlists</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600 }}>{p.name}</div>
              {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
              <div style={{ flex: 1 }} />
              <button className="btn">{ICONS.download}</button>
              <button className="btn">{ICONS.share}</button>
              <button onClick={() => nav('controller')} className="btn btn-primary">{ICONS.cast} Go live</button>
            </div>
          </div>
          <div style={{ overflow: 'auto', flex: 1, padding: '10px 24px 24px' }}>
            {SUNDAY_PLAYLIST.map((s, i) => (
              <div key={i} onClick={() => nav('musician')} style={{ display: 'grid', gridTemplateColumns: '24px 20px 1fr auto auto', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
                <div style={{ color: 'var(--text-faint)' }}>{ICONS.drag}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 }}>{s.pos}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.title}</div>
                  {s.note && <div style={{ fontSize: 11.5, color: 'var(--text-faint)', fontStyle: 'italic', marginTop: 2 }}>— {s.note}</div>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)' }}>{s.tempo}bpm</span>
                  {s.key !== s.orig && <span className="chip" style={{ fontSize: 10 }}>from {s.orig}</span>}
                  <div className="key-badge">{s.key}</div>
                </div>
                <button className="btn btn-ghost" style={{ padding: 4 }}>{ICONS.dots}</button>
              </div>
            ))}
            <button className="btn" style={{ marginTop: 14, width: '100%', justifyContent: 'center', padding: 10 }}>{ICONS.plus} Add song</button>
          </div>
        </div>
        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Share</div>
            <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
              <button className="btn" style={{ flex: 1, justifyContent: 'center', fontSize: 11, borderColor: 'var(--accent)', color: 'var(--accent)' }}>Musician</button>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>Projection</button>
            </div>
            <div style={{ marginTop: 8, padding: '8px 10px', background: 'var(--bg-sunken)', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'var(--font-mono)', fontSize: 11, display: 'flex', alignItems: 'center' }}>
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>staug.app/s/9h2k7q3</span>
              <span onClick={() => nav('share')} style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>Open</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Quick actions</div>
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn" style={{ justifyContent: 'flex-start' }}>Duplicate for next week</button>
              <button className="btn" style={{ justifyContent: 'flex-start' }}>Export PDF</button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function ControllerScreen({ nav, tweaks }) {
  const [slideIdx, setSlideIdx] = React.useState(2);
  const [songIdx, setSongIdx] = React.useState(1);
  const [black, setBlack] = React.useState(false);
  const song = AMAZING_GRACE;
  const slides = song.slides;
  const cur = slides[Math.min(slideIdx, slides.length - 1)];
  const nxt = slides[Math.min(slideIdx + 1, slides.length - 1)];

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); setSlideIdx(i => Math.min(slides.length - 1, i + 1)); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); setSlideIdx(i => Math.max(0, i - 1)); }
      if (e.key === 'b' || e.key === 'B') { e.preventDefault(); setBlack(b => !b); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const renderSlide = (s, active) => {
    const lines = s.lines.map(l => l.l);
    // Preview scales the 1920-wide projection proportionally via CSS transform,
    // so text size, alignment and padding match what the audience sees.
    const STAGE_W = 1920, STAGE_H = 1080;
    return (
      <div style={{
        aspectRatio: '16/9',
        background: black && active ? '#000' : (tweaks.projBg === 'gradient' ? 'linear-gradient(135deg, #1a1612 0%, #2a211a 100%)' : '#050505'),
        borderRadius: 6, border: active ? '2px solid var(--accent)' : '1px solid var(--border)',
        overflow: 'hidden', position: 'relative',
      }}>
        <div ref={(el) => {
          if (!el) return;
          const parent = el.parentElement;
          const fit = () => {
            const w = parent.clientWidth, h = parent.clientHeight;
            const s = Math.min(w / STAGE_W, h / STAGE_H);
            el.style.transform = `translate(-50%,-50%) scale(${s})`;
          };
          fit();
          if (!el.__ro) { el.__ro = new ResizeObserver(fit); el.__ro.observe(parent); }
        }} style={{
          position: 'absolute', top: '50%', left: '50%',
          width: STAGE_W, height: STAGE_H, transformOrigin: 'center',
          display: 'flex', alignItems: 'center',
          justifyContent: tweaks.projAlign === 'left' ? 'flex-start' : tweaks.projAlign === 'right' ? 'flex-end' : 'center',
          padding: '120px 180px', color: '#f5efe3', textAlign: tweaks.projAlign, fontFamily: 'var(--font-display)',
        }}>
          {!(black && active) && <div style={{ fontSize: tweaks.projFontSize, lineHeight: 1.45, fontWeight: 500, opacity: active ? 1 : 0.55 }}>
            {lines.map((l, i) => <div key={i}>{l}</div>)}
          </div>}
          {black && active && <div style={{ fontSize: 56, color: '#555', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}>BLACKOUT</div>}
        </div>
      </div>
    );
  };

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', display: 'grid', gridTemplateRows: '52px 1fr 72px', overflow: 'hidden' }}>
      <div style={{ borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', background: 'var(--bg-sunken)' }}>
        <span onClick={() => nav('playlist')} style={{ cursor: 'pointer', color: 'var(--text-faint)' }}>←</span>
        <BrandMark dir="a" size={14} />
        <div style={{ width: 1, height: 22, background: 'var(--border)' }} />
        <span style={{ fontSize: 13, fontWeight: 600 }}>Sunday Service — April 27</span>
        <div style={{ flex: 1 }} />
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6dbf8a' }}>
          <span style={{ width: 7, height: 7, borderRadius: 4, background: '#6dbf8a', boxShadow: '0 0 0 3px rgba(109,191,138,0.2)' }} /> LIVE · 2 displays
        </span>
        <button onClick={() => nav('display')} className="btn">{ICONS.monitor} Display</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 1fr', minHeight: 0 }}>
        <div style={{ borderRight: '1px solid var(--border)', overflow: 'auto' }}>
          <div style={{ padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Playlist</div>
          {SUNDAY_PLAYLIST.map((s, i) => {
            const isActive = i === songIdx;
            return (
              <div key={i} onClick={() => { setSongIdx(i); setSlideIdx(0); }} style={{ padding: '10px 14px', cursor: 'pointer', borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent', background: isActive ? 'var(--accent-soft)' : 'transparent' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ width: 14, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)' }}>{s.pos}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: isActive ? 600 : 500, color: isActive ? 'var(--accent)' : 'var(--text)' }}>{s.title}</div>
                    {isActive && <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 1 }}>{cur.label} · {slideIdx + 1} of {slides.length}</div>}
                  </div>
                  <div className="key-badge" style={{ minWidth: 22, height: 18, fontSize: 10 }}>{s.key}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: 18, borderRight: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}><span style={{ color: 'var(--accent)' }}>● Current</span> · {cur.label}</div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)' }}>{slideIdx + 1} / {slides.length}</span>
          </div>
          {renderSlide(cur, true)}
        </div>
        <div style={{ padding: 18 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 10 }}>Next · {nxt.label}</div>
          {renderSlide(nxt, false)}
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', background: 'var(--bg-sunken)' }}>
        <button onClick={() => setSlideIdx(i => Math.max(0, i - 1))} className="btn">← Prev</button>
        <button onClick={() => setSlideIdx(i => Math.min(slides.length - 1, i + 1))} className="btn btn-primary">Next → / Space</button>
        <div style={{ width: 1, height: 24, background: 'var(--border)' }} />
        <button onClick={() => setBlack(b => !b)} className="btn" style={{ background: black ? 'var(--danger, #b55)' : undefined, color: black ? '#fff' : undefined, borderColor: black ? 'transparent' : undefined }}>B · {black ? 'Resume' : 'Blackout'}</button>
        <button onClick={() => nav('display')} className="btn">F · Display</button>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>↑↓ jump song · / search · ←/→ slides</span>
      </div>
    </div>
  );
}

function DisplayScreen({ nav, tweaks }) {
  const [idx, setIdx] = React.useState(2);
  const slides = AMAZING_GRACE.slides;
  const s = slides[Math.min(idx, slides.length - 1)];
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); nav('controller'); }
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setIdx(i => Math.min(slides.length - 1, i + 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setIdx(i => Math.max(0, i - 1)); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div onClick={() => nav('controller')} style={{
      width: '100%', height: '100%', cursor: 'pointer',
      background: tweaks.projBg === 'gradient' ? 'linear-gradient(135deg, #1a1612 0%, #2a211a 100%)' : '#050505',
      color: '#fff', display: 'flex', alignItems: 'center',
      justifyContent: tweaks.projAlign === 'left' ? 'flex-start' : tweaks.projAlign === 'right' ? 'flex-end' : 'center',
      textAlign: tweaks.projAlign, padding: '60px 100px', fontFamily: 'var(--font-display)', position: 'relative',
    }}>
      <div style={{ fontSize: tweaks.projFontSize, lineHeight: 1.5, fontWeight: 500, textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
        {s.lines.map((l, i) => <div key={i}>{l.l}</div>)}
      </div>
      <div style={{ position: 'absolute', top: 16, right: 20, fontSize: 11, color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)' }}>Esc to return · {idx + 1}/{slides.length}</div>
    </div>
  );
}

const SAMPLE_SONGBOOKS = [
  { id: 1, name: 'Hymnal 2020', publisher: 'Parish · internal', language: 'English', songs: 64, tags: ['hymn','default'], updated: 'Mar 12, 2026', source: 'ChordPro', isDefault: true },
  { id: 2, name: 'Catholic Book of Worship III', publisher: 'CCCB', language: 'English', songs: 42, tags: ['hymn','liturgy'], updated: 'Feb 03, 2026', source: 'VideoPsalm' },
  { id: 3, name: 'Modern Worship · 2025', publisher: 'Parish · internal', language: 'English', songs: 18, tags: ['modern'], updated: 'Jan 22, 2026', source: 'ChordPro' },
  { id: 4, name: 'Taizé Chants', publisher: 'Ateliers et Presses de Taizé', language: 'Multi', songs: 9, tags: ['chant','prayer'], updated: 'Nov 04, 2025', source: 'OpenSong' },
  { id: 5, name: 'Cantos Comunitarios', publisher: 'Parroquia', language: 'Español', songs: 24, tags: ['hymn','bilingual'], updated: 'Oct 18, 2025', source: 'OpenSong' },
];

const ROLE_DEFS = [
  { id: 'admin', label: 'Admin', blurb: 'Full control — users, songbooks, settings.' },
  { id: 'musician', label: 'Musician', blurb: 'View musician sheets, build playlists.' },
  { id: 'projectionist', label: 'Projectionist', blurb: 'Run projection during service.' },
  { id: 'editor', label: 'Song editor', blurb: 'Create and edit songs in the library.' },
  { id: 'viewer', label: 'Viewer', blurb: 'Read-only access via shared links.' },
];

const INITIAL_USERS = [
  { id: 1, name: 'Marie Robidoux', email: 'marie@staug.app', roles: ['admin', 'musician'], last: 'Just now', status: 'active', instrument: 'Piano · Vocals', phone: '+1 514 555 0101' },
  { id: 2, name: 'Jonah Pereira', email: 'jonah@staug.app', roles: ['musician'], last: '2h ago', status: 'active', instrument: 'Guitar', phone: '' },
  { id: 3, name: 'Elena K.', email: 'elena@staug.app', roles: ['projectionist'], last: 'Yesterday', status: 'active', instrument: '', phone: '' },
  { id: 4, name: 'Fr. Thomas', email: 'thomas@staug.app', roles: ['admin'], last: '3d ago', status: 'active', instrument: '', phone: '+1 514 555 0188' },
  { id: 5, name: 'Rose Aldana', email: 'rose@staug.app', roles: ['musician'], last: 'Last week', status: 'active', instrument: 'Vocals', phone: '' },
  { id: 6, name: 'David Chen', email: 'dchen@staug.app', roles: ['musician', 'editor'], last: 'Invite pending', status: 'pending', instrument: 'Bass', phone: '' },
];

function AdminScreen({ nav }) {
  const [tab, setTab] = React.useState('users');
  const [activeBookId, setActiveBookId] = React.useState(1);
  const [users, setUsers] = React.useState(INITIAL_USERS);
  const [editor, setEditor] = React.useState(null); // { mode: 'new'|'edit', user }
  const [q, setQ] = React.useState('');
  const [roleFilter, setRoleFilter] = React.useState('all');
  const [selected, setSelected] = React.useState([]);

  const openNew = () => setEditor({ mode: 'new', user: { id: Date.now(), name: '', email: '', roles: ['musician'], status: 'pending', instrument: '', phone: '', last: 'Never' } });
  const openEdit = (u) => setEditor({ mode: 'edit', user: { ...u } });
  const saveUser = (u) => {
    setUsers(list => {
      const exists = list.some(x => x.id === u.id);
      return exists ? list.map(x => x.id === u.id ? u : x) : [...list, u];
    });
    setEditor(null);
  };
  const deleteUser = (id) => { setUsers(list => list.filter(x => x.id !== id)); setEditor(null); };

  const tabs = [['users','Users'],['songbooks','Songbooks'],['import','Import / Export'],['settings','Settings']];
  const visible = users.filter(u => {
    if (roleFilter !== 'all' && !u.roles.includes(roleFilter)) return false;
    if (q && !(u.name + u.email).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const allSel = visible.length > 0 && visible.every(u => selected.includes(u.id));
  const toggleAll = () => setSelected(allSel ? [] : visible.map(u => u.id));
  const toggleOne = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <AppShell nav={nav} active="admin">
      <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>Admin</div>
        <div style={{ display: 'flex', gap: 4, marginLeft: 16 }}>
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => id === 'import' ? nav('import') : setTab(id)} className="btn btn-ghost" style={{ fontSize: 12.5, padding: '6px 10px', borderBottom: tab === id ? '2px solid var(--accent)' : '2px solid transparent', color: tab === id ? 'var(--text)' : 'var(--text-muted)', borderRadius: 0 }}>{label}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        {tab === 'users' && <button onClick={openNew} className="btn btn-primary">{ICONS.plus} Invite user</button>}
        {tab === 'songbooks' && <React.Fragment>
          <button onClick={() => nav('import')} className="btn">{ICONS.upload} Import</button>
          <button className="btn btn-primary">{ICONS.plus} New songbook</button>
        </React.Fragment>}
      </div>
      {tab === 'users' && <UsersPane users={users} visible={visible} q={q} setQ={setQ} roleFilter={roleFilter} setRoleFilter={setRoleFilter}
                                    selected={selected} toggleOne={toggleOne} toggleAll={toggleAll} allSel={allSel}
                                    openEdit={openEdit} openNew={openNew} />}
      {tab === 'songbooks' && <SongbooksPane activeId={activeBookId} setActiveId={setActiveBookId} nav={nav} />}
      {tab === 'settings' && <div style={{ padding: 48, color: 'var(--text-faint)', fontStyle: 'italic' }}>Settings · coming soon</div>}

      {editor && <UserEditorDrawer ed={editor} onClose={() => setEditor(null)} onSave={saveUser} onDelete={deleteUser} />}
    </AppShell>
  );
}

function UsersPane({ users, visible, q, setQ, roleFilter, setRoleFilter, selected, toggleOne, toggleAll, allSel, openEdit, openNew }) {
  const pending = users.filter(u => u.status === 'pending').length;
  return (
    <div style={{ padding: '20px 24px', overflow: 'auto', flex: 1 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[['Users', users.length], ['Pending invites', pending], ['Admins', users.filter(u => u.roles.includes('admin')).length], ['Musicians', users.filter(u => u.roles.includes('musician')).length]].map(([k, v]) => (
          <div key={k} className="card" style={{ padding: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{k}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, marginTop: 6 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <span style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-faint)' }}>{ICONS.search}</span>
          <input className="input" placeholder="Search name or email…" style={{ paddingLeft: 30 }} value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 4, padding: 2, background: 'var(--bg-sunken)', borderRadius: 8, border: '1px solid var(--border)' }}>
          {[['all','All'], ...ROLE_DEFS.map(r => [r.id, r.label])].map(([id, label]) => (
            <button key={id} onClick={() => setRoleFilter(id)} className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: 12, background: roleFilter === id ? 'var(--bg-raised)' : 'transparent', color: roleFilter === id ? 'var(--text)' : 'var(--text-muted)', boxShadow: roleFilter === id ? '0 1px 0 var(--border)' : 'none' }}>{label}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        {selected.length > 0 && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.length} selected · <a style={{ color: 'var(--accent)', cursor: 'pointer' }}>Resend invite</a> · <a style={{ color: 'var(--danger)', cursor: 'pointer' }}>Remove</a></span>}
      </div>
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '36px 2fr 2fr 1.6fr 1fr auto', padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase', alignItems: 'center' }}>
          <input type="checkbox" checked={allSel} onChange={toggleAll} style={{ accentColor: 'var(--accent)' }} />
          <div>Name</div><div>Email</div><div>Roles</div><div>Last active</div><div></div>
        </div>
        {visible.map((u, i) => (
          <div key={u.id} onClick={() => openEdit(u)} style={{ display: 'grid', gridTemplateColumns: '36px 2fr 2fr 1.6fr 1fr auto', padding: '12px 16px', borderBottom: i < visible.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={selected.includes(u.id)} onClick={e => e.stopPropagation()} onChange={() => toggleOne(u.id)} style={{ accentColor: 'var(--accent)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 14, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>{(u.name || u.email).split(/[ @]/).map(n => n[0]).join('').slice(0, 2).toUpperCase()}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{u.name || <em style={{ color: 'var(--text-faint)' }}>Unnamed</em>}</div>
                {u.status === 'pending' && <div style={{ fontSize: 10.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>INVITE PENDING</div>}
              </div>
            </div>
            <div style={{ color: 'var(--text-muted)' }}>{u.email}</div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>{u.roles.map(r => {
              const def = ROLE_DEFS.find(d => d.id === r);
              return <span key={r} className={r === 'admin' ? 'chip chip-accent' : 'chip'} style={{ fontSize: 10 }}>{def ? def.label : r}</span>;
            })}</div>
            <div style={{ color: 'var(--text-faint)', fontSize: 12 }}>{u.last}</div>
            <button className="btn btn-ghost" style={{ padding: 4 }} onClick={(e) => { e.stopPropagation(); openEdit(u); }}>{ICONS.dots}</button>
          </div>
        ))}
        {visible.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-faint)', fontSize: 13 }}>
          No users match. <span onClick={openNew} style={{ color: 'var(--accent)', cursor: 'pointer' }}>Invite someone?</span>
        </div>}
      </div>
    </div>
  );
}

function UserEditorDrawer({ ed, onClose, onSave, onDelete }) {
  const [u, setU] = React.useState(ed.user);
  const isNew = ed.mode === 'new';
  const set = (k, v) => setU(x => ({ ...x, [k]: v }));
  const toggleRole = (r) => setU(x => ({ ...x, roles: x.roles.includes(r) ? x.roles.filter(y => y !== r) : [...x.roles, r] }));
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const initials = (u.name || u.email || '?').split(/[ @]/).filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const canSave = u.email && u.email.includes('@') && u.roles.length > 0;

  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(20,15,10,0.28)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 460, background: 'var(--bg)', borderLeft: '1px solid var(--border)', boxShadow: '-20px 0 40px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', animation: 'slideIn .18s ease' }}>
        <style>{`@keyframes slideIn { from { transform: translateX(24px); opacity: 0 } to { transform: translateX(0); opacity: 1 } }`}</style>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>{isNew ? 'Invite user' : 'Edit user'}</div>
          <div style={{ flex: 1 }} />
          <button onClick={onClose} className="btn btn-ghost" style={{ padding: 6 }}>{ICONS.x}</button>
        </div>
        <div style={{ padding: '22px 22px 16px', overflow: 'auto', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>{initials || '·'}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>{u.name || (isNew ? 'New member' : 'Unnamed')}</div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{isNew ? 'An invitation email will be sent on save.' : `Joined · ${u.last}`}</div>
            </div>
            {!isNew && u.status === 'active' && <span className="chip" style={{ fontSize: 10, background: 'color-mix(in oklch, var(--success) 15%, transparent)', color: 'var(--success)', borderColor: 'transparent' }}>● Active</span>}
            {u.status === 'pending' && <span className="chip chip-accent" style={{ fontSize: 10 }}>Pending</span>}
          </div>

          <FormSection label="Identity" />
          <FieldRow label="Full name"><input className="input" value={u.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Jonah Pereira" /></FieldRow>
          <FieldRow label="Email"><input className="input" value={u.email} onChange={e => set('email', e.target.value)} placeholder="name@staug.app" type="email" /></FieldRow>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <FieldRow label="Phone (optional)"><input className="input" value={u.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 514…" /></FieldRow>
            <FieldRow label="Instrument (musicians)"><input className="input" value={u.instrument} onChange={e => set('instrument', e.target.value)} placeholder="Piano · Vocals" /></FieldRow>
          </div>

          <FormSection label="Roles" hint="Pick one or more. An Admin can manage users, songbooks, and settings." />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
            {ROLE_DEFS.map(r => {
              const on = u.roles.includes(r.id);
              return (
                <label key={r.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 12px', border: `1px solid ${on ? 'var(--accent)' : 'var(--border)'}`, background: on ? 'var(--accent-soft)' : 'var(--bg-raised)', borderRadius: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={on} onChange={() => toggleRole(r.id)} style={{ marginTop: 3, accentColor: 'var(--accent)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: on ? 'var(--accent)' : 'var(--text)' }}>{r.label}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{r.blurb}</div>
                  </div>
                </label>
              );
            })}
          </div>

          {!isNew && <React.Fragment>
            <FormSection label="Actions" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn" style={{ justifyContent: 'flex-start' }}>Send password reset link</button>
              {u.status === 'pending' && <button className="btn" style={{ justifyContent: 'flex-start' }}>Resend invitation email</button>}
              <button className="btn" style={{ justifyContent: 'flex-start' }}>Sign out of all sessions</button>
            </div>
            <FormSection label="Danger zone" />
            <button onClick={() => { if (confirm('Remove this user? They will lose access.')) onDelete(u.id); }} className="btn" style={{ justifyContent: 'flex-start', color: 'var(--danger)', borderColor: 'color-mix(in oklch, var(--danger) 40%, var(--border))' }}>Remove from workspace</button>
          </React.Fragment>}
        </div>
        <div style={{ padding: '12px 22px', borderTop: '1px solid var(--border)', background: 'var(--bg-sunken)', display: 'flex', gap: 8 }}>
          <button onClick={onClose} className="btn">Cancel</button>
          <div style={{ flex: 1 }} />
          <button onClick={() => canSave && onSave(u)} className="btn btn-primary" style={{ opacity: canSave ? 1 : 0.4, cursor: canSave ? 'pointer' : 'not-allowed' }}>{isNew ? 'Send invitation' : 'Save changes'}</button>
        </div>
      </div>
    </div>
  );
}

function FormSection({ label, hint }) {
  return (
    <div style={{ marginTop: 22, marginBottom: 8 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>{label}</div>
      {hint && <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}
function FieldRow({ label, children }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
      {children}
    </div>
  );
}

function SongbooksPane({ activeId, setActiveId, nav }) {
  const [q, setQ] = React.useState('');
  const books = SAMPLE_SONGBOOKS.filter(b => !q || (b.name + b.publisher + b.language).toLowerCase().includes(q.toLowerCase()));
  const book = SAMPLE_SONGBOOKS.find(b => b.id === activeId) || SAMPLE_SONGBOOKS[0];
  // Fake list of songs contained in the selected book — stable subset of SAMPLE_SONGS
  const bookSongs = SAMPLE_SONGS.slice((book.id - 1) * 2, (book.id - 1) * 2 + 8).concat(SAMPLE_SONGS.slice(0, Math.max(0, 6 - SAMPLE_SONGS.slice((book.id - 1) * 2, (book.id - 1) * 2 + 8).length)));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', flex: 1, minHeight: 0 }}>
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 16px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>{SAMPLE_SONGBOOKS.length} songbooks</div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-faint)' }}>{SAMPLE_SONGBOOKS.reduce((a, b) => a + b.songs, 0)} songs total</span>
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-faint)' }}>{ICONS.search}</span>
            <input className="input" placeholder="Search songbooks…" style={{ paddingLeft: 30 }} value={q} onChange={e => setQ(e.target.value)} />
          </div>
        </div>
        <div style={{ overflow: 'auto', flex: 1 }}>
          {books.map(b => (
            <div key={b.id} onClick={() => setActiveId(b.id)} style={{
              padding: '14px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
              background: activeId === b.id ? 'var(--accent-soft)' : 'transparent',
              borderLeft: activeId === b.id ? '3px solid var(--accent)' : '3px solid transparent',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 42, borderRadius: 3, background: `linear-gradient(135deg, var(--chord) 0%, color-mix(in oklch, var(--chord) 70%, #000) 100%)`, position: 'relative', flexShrink: 0, boxShadow: '1px 1px 0 rgba(0,0,0,0.15), inset 2px 0 0 rgba(255,255,255,0.12)' }}>
                  <div style={{ position: 'absolute', left: 3, top: 0, bottom: 0, width: 1, background: 'rgba(0,0,0,0.25)' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-display)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.name}</div>
                    {b.isDefault && <span className="chip chip-accent" style={{ fontSize: 9, padding: '2px 6px' }}>default</span>}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.publisher} · {b.language}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-faint)' }}>
                    <span>{b.songs} songs</span><span>·</span><span>{b.source}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'auto' }}>
        <div style={{ padding: '22px 28px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            <span>Songbook</span><span>·</span><span>#{String(book.id).padStart(3, '0')}</span>
            {book.isDefault && <span className="chip chip-accent" style={{ fontSize: 9 }}>default for new songs</span>}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 600, marginTop: 6 }}>{book.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{book.publisher} · {book.language} · updated {book.updated}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            <button className="btn">{ICONS.plus} Add song</button>
            <button className="btn">{ICONS.upload} Import to this book</button>
            <button className="btn">{ICONS.download} Export</button>
            <button className="btn">{ICONS.share} Share</button>
            <div style={{ flex: 1 }} />
            <button className="btn btn-ghost" style={{ color: 'var(--danger)' }}>Archive</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, padding: '20px 28px 12px' }}>
          {[['Songs', book.songs], ['Language', book.language], ['Source', book.source]].map(([k, v]) => (
            <div key={k} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: '10px 12px', background: 'var(--bg-sunken)' }}>
              <div style={{ fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{k}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: '4px 28px 8px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'nowrap' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Songs</div>
          <div style={{ flex: 1 }} />
          <span className="chip" style={{ fontSize: 10, whiteSpace: 'nowrap' }}>{ICONS.filter} Filter</span>
        </div>
        <div className="card" style={{ margin: '4px 28px 28px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '28px 2.4fr 1.5fr 60px 60px auto', padding: '10px 14px', borderBottom: '1px solid var(--border)', fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            <div>#</div><div>Title</div><div>Author</div><div>Key</div><div>Tempo</div><div></div>
          </div>
          {bookSongs.map((s, i) => (
            <div key={s.id + '-' + i} onClick={() => nav('musician', { songId: s.id })} style={{ display: 'grid', gridTemplateColumns: '28px 2.4fr 1.5fr 60px 60px auto', padding: '11px 14px', borderBottom: i < bookSongs.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontWeight: 600 }}>{s.title}</div>
              <div style={{ color: 'var(--text-muted)' }}>{s.author}</div>
              <div><span className="key-badge" style={{ minWidth: 26, height: 20, fontSize: 11 }}>{s.key}</span></div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>{s.tempo}</div>
              <button className="btn btn-ghost" style={{ padding: 4 }} onClick={(e) => e.stopPropagation()}>{ICONS.dots}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ImportScreenProto({ nav }) {
  return (
    <AppShell nav={nav} active="admin">
      <div style={{ padding: '24px 32px', overflow: 'auto' }}>
        <span onClick={() => nav('admin')} style={{ cursor: 'pointer', fontSize: 12, color: 'var(--text-faint)' }}>← Admin</span>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600, marginTop: 6 }}>Import a song database</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginTop: 20 }}>
          {[['VideoPsalm', '.json', true], ['OpenSong', '.xml'], ['ChordPro', '.cho .crd'], ['OpenLP', '.sqlite'], ['Plain text', '.txt']].map(([n, ext, sel]) => (
            <div key={n} className="card" style={{ padding: 14, cursor: 'pointer', borderColor: sel ? 'var(--accent)' : 'var(--border)', boxShadow: sel ? '0 0 0 3px var(--accent-soft)' : 'none' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{n}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', marginTop: 4 }}>{ext}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, padding: 32, border: '1.5px dashed var(--border-strong)', borderRadius: 10, background: 'var(--bg-sunken)', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-faint)' }}>{ICONS.upload}</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>Drop a VideoPsalm songbook JSON file</div>
          <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4 }}>Runs in background · partial imports allowed</div>
          <button className="btn btn-primary" style={{ marginTop: 14 }}>Select file</button>
        </div>
      </div>
    </AppShell>
  );
}

function SharedMusicianScreen({ nav }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '12px 28px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14 }}>
        <BrandMark dir="a" size={16} />
        <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>Shared musician link · no login</span>
        <div style={{ flex: 1 }} />
        <span className="chip">Read only</span>
        <button onClick={() => nav('playlist')} className="btn btn-ghost" style={{ fontSize: 11 }}>← Back to builder</button>
      </div>
      <div style={{ overflow: 'auto', flex: 1, padding: '20px 40px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600 }}>Sunday Service — April 27</div>
        <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4 }}>6 songs · ~24 min · tap a song to open</div>
        <div className="card" style={{ marginTop: 18 }}>
          {SUNDAY_PLAYLIST.map((s, i) => (
            <div key={i} onClick={() => nav('musician')} style={{ padding: '14px 18px', borderBottom: i < 5 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <div style={{ width: 26, height: 26, borderRadius: 13, background: 'var(--bg-sunken)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>{s.pos}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{s.title}</div>
                {s.note && <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2, fontStyle: 'italic' }}>{s.note}</div>}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>{s.tempo}</span>
              <div className="key-badge">{s.key}</div>
              <span style={{ color: 'var(--text-faint)' }}>{ICONS.chev}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  LoginScreen, DashboardScreen, LibraryScreen, EditorScreen, MusicianScreen,
  PlaylistsIndex, PlaylistScreen, ControllerScreen, DisplayScreen,
  AdminScreen, ImportScreenProto, SharedMusicianScreen,
});
