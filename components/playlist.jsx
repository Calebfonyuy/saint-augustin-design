// Playlist Builder, Share Views, Dashboard

function Dashboard({ dir = 'a', mode = 'light' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 1fr',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="dash" />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '22px 32px 10px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, lineHeight: 1.1 }}>Good morning, Marie.</div>
          <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 6, fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>&ldquo;Qui cantat, bis orat&rdquo; &mdash; He who sings, prays twice.</div>
        </div>
        <div className="artboard-scroll" style={{ padding: '16px 32px 32px', overflow: 'auto', flex: 1 }}>
          {/* quick actions */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 22 }}>
            {[
              { t: 'New playlist', s: 'For an upcoming service', i: ICONS.plus },
              { t: 'Open library', s: '128 songs', i: ICONS.music },
              { t: 'Go live', s: 'Start projection', i: ICONS.cast },
              { t: 'Import', s: 'VideoPsalm, ChordPro…', i: ICONS.upload },
            ].map(c => (
              <div key={c.t} className="card" style={{ padding: 14 }}>
                <div style={{ color: 'var(--accent)', marginBottom: 10 }}>{c.i}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{c.t}</div>
                <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{c.s}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Upcoming</div>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>See all</span>
              </div>
              <div className="card">
                {SAMPLE_PLAYLISTS.slice(0, 4).map((p, i) => (
                  <div key={p.id} style={{ padding: '12px 16px', borderBottom: i < 3 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ minWidth: 52, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', textAlign: 'right' }}>{p.date}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 2 }}>{p.songs} songs · {p.owner}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>{p.tags.map(t => <span key={t} className="chip" style={{ fontSize: 10 }}>{t}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 10 }}>Recent songs</div>
              <div className="card">
                {SAMPLE_SONGS.slice(0, 6).map((s, i) => (
                  <div key={s.id} style={{ padding: '10px 14px', borderBottom: i < 5 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</div>
                    <div className="key-badge" style={{ minWidth: 28, height: 22, fontSize: 11 }}>{s.key}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlaylistBuilder({ dir = 'a', mode = 'light' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 1fr 300px',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="playlists" />

      {/* Middle — the playlist */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, borderRight: '1px solid var(--border)' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>Playlists / Sunday Service</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600 }}>Sunday Service &mdash; April 27</div>
            <span className="chip chip-accent">mass</span>
            <span className="chip">worship</span>
            <div style={{ flex: 1 }} />
            <button className="btn">{ICONS.download} Export</button>
            <button className="btn">{ICONS.share} Share</button>
            <button className="btn btn-primary">{ICONS.cast} Go live</button>
          </div>
        </div>
        <div className="artboard-scroll" style={{ overflow: 'auto', flex: 1, padding: '8px 24px 24px' }}>
          {SUNDAY_PLAYLIST.map((song, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '28px 20px 1fr auto auto',
              alignItems: 'center', gap: 12, padding: '12px 14px',
              borderBottom: '1px solid var(--border)',
              background: i === 1 ? 'var(--accent-soft)' : 'transparent',
              borderRadius: 8, borderLeft: i === 1 ? '3px solid var(--accent)' : '3px solid transparent',
            }}>
              <div style={{ color: 'var(--text-faint)' }}>{ICONS.drag}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)', fontWeight: 600 }}>{song.pos}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{song.title}</div>
                {song.note && <div style={{ fontSize: 11.5, color: 'var(--text-faint)', fontStyle: 'italic', marginTop: 2 }}>&mdash; {song.note}</div>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)' }}>{song.tempo}bpm</span>
                {song.key !== song.orig && <span className="chip" style={{ fontSize: 10 }}>from {song.orig}</span>}
                <div className="key-badge">{song.key}</div>
              </div>
              <button className="btn btn-ghost" style={{ padding: 4 }}>{ICONS.dots}</button>
            </div>
          ))}
          <button className="btn" style={{ marginTop: 14, width: '100%', justifyContent: 'center', padding: '10px' }}>
            {ICONS.plus} Add song
          </button>
        </div>
      </div>

      {/* Right — details / share / export */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Share</div>
          <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
            <button className="btn" style={{ flex: 1, justifyContent: 'center', fontSize: 11, borderColor: 'var(--accent)', color: 'var(--accent)' }}>Musician link</button>
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>Projection link</button>
          </div>
          <div style={{ marginTop: 10, padding: '8px 10px', background: 'var(--bg-sunken)', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>staug.app/s/9h2k7q3</span>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Copy</span>
          </div>
        </div>
        <div style={{ padding: 18, borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Details</div>
          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', rowGap: 8, fontSize: 12, marginTop: 10 }}>
            <div style={{ color: 'var(--text-faint)' }}>Event</div><div>Sun Apr 27, 10:00 AM</div>
            <div style={{ color: 'var(--text-faint)' }}>Length</div><div>~24 min</div>
            <div style={{ color: 'var(--text-faint)' }}>Owner</div><div>Marie R.</div>
            <div style={{ color: 'var(--text-faint)' }}>Created</div><div>Apr 21</div>
          </div>
        </div>
        <div style={{ padding: 18 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 10 }}>Quick actions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button className="btn" style={{ justifyContent: 'flex-start' }}>Duplicate for next week</button>
            <button className="btn" style={{ justifyContent: 'flex-start' }}>Export as PDF</button>
            <button className="btn" style={{ justifyContent: 'flex-start' }}>Export as plain text</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MusicianShareView({ dir = 'a', mode = 'light' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', background: 'var(--bg)', color: 'var(--text)',
      fontFamily: 'var(--font-text)', overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14 }}>
        <BrandMark dir={dir} size={16} />
        <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>Shared musician link &middot; no login required</span>
        <div style={{ flex: 1 }} />
        <span className="chip">Read only</span>
      </div>
      <div className="artboard-scroll" style={{ overflow: 'auto', flex: 1, padding: '20px 32px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>Sunday Service &mdash; April 27</div>
        <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4 }}>6 songs · ~24 min · tap a song to open</div>
        <div className="card" style={{ marginTop: 18 }}>
          {SUNDAY_PLAYLIST.map((s, i) => (
            <div key={i} style={{ padding: '14px 18px', borderBottom: i < 5 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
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

Object.assign(window, { Dashboard, PlaylistBuilder, MusicianShareView });
