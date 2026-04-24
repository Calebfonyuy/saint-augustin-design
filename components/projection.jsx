// Projection Controller + Display + Auth + Admin

function ProjectionController({ dir = 'a', mode = 'dark' }) {
  const [current, setCurrent] = React.useState(2); // verse 3 of current song
  const song = AMAZING_GRACE;
  return (
    <div className={`dir-${dir} dark`} style={{
      width: '100%', height: '100%', background: 'var(--bg)', color: 'var(--text)',
      fontFamily: 'var(--font-text)', overflow: 'hidden', display: 'grid', gridTemplateRows: '48px 1fr 72px',
    }}>
      {/* top status bar */}
      <div style={{ borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', background: 'var(--bg-sunken)' }}>
        <BrandMark dir={dir} size={14} />
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
        <span style={{ fontSize: 12, fontWeight: 600 }}>Sunday Service — April 27</span>
        <span className="chip" style={{ fontSize: 10 }}>6 songs</span>
        <div style={{ flex: 1 }} />
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--success, #6dbf8a)' }}>
          <span style={{ width: 7, height: 7, borderRadius: 4, background: '#6dbf8a', boxShadow: '0 0 0 3px rgba(109,191,138,0.2)' }} /> LIVE · 2 displays connected
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>10:14:22</span>
      </div>

      {/* body: 3 cols — playlist | current preview | next preview */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 1fr', minHeight: 0 }}>
        {/* playlist */}
        <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '10px 14px 8px', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Playlist</div>
          <div className="artboard-scroll" style={{ overflow: 'auto', flex: 1 }}>
            {SUNDAY_PLAYLIST.map((s, i) => {
              const isActive = i === 1;
              return (
                <div key={i} style={{
                  padding: '8px 14px', borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
                  background: isActive ? 'var(--accent-soft)' : 'transparent',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)', width: 14 }}>{s.pos}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: isActive ? 600 : 500, color: isActive ? 'var(--accent)' : 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</div>
                    {isActive && <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 1 }}>Verse 3 of 4</div>}
                  </div>
                  <div className="key-badge" style={{ minWidth: 22, height: 18, fontSize: 10 }}>{s.key}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* current slide */}
        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, borderRight: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>
              <span style={{ color: 'var(--accent)' }}>● Current</span> · Amazing Grace · Verse 3
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-faint)' }}>3 / 4</span>
          </div>
          <div style={{
            aspectRatio: '16/9', background: '#000', borderRadius: 6, border: '1px solid var(--border-strong)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '28px 36px', color: '#f5efe3', textAlign: 'center', fontFamily: 'var(--font-display)',
            boxShadow: '0 0 0 2px var(--accent) inset',
          }}>
            <div style={{ fontSize: 22, lineHeight: 1.6, fontWeight: 500 }}>
              Through many dangers, toils and snares<br/>
              I have already come<br/>
              ’Tis grace hath brought me safe thus far<br/>
              And grace will lead me home
            </div>
          </div>
        </div>

        {/* next slide */}
        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>Next · Verse 4</div>
          <div style={{
            aspectRatio: '16/9', background: '#0a0a0a', borderRadius: 6, border: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '28px 36px', color: '#8a8378', textAlign: 'center', fontFamily: 'var(--font-display)',
            opacity: 0.7,
          }}>
            <div style={{ fontSize: 18, lineHeight: 1.6 }}>
              When we’ve been there ten thousand years<br/>
              Bright shining as the sun<br/>
              We’ve no less days to sing God’s praise<br/>
              Than when we’d first begun
            </div>
          </div>
        </div>
      </div>

      {/* bottom — transport */}
      <div style={{ borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', background: 'var(--bg-sunken)' }}>
        <button className="btn">← Prev</button>
        <button className="btn btn-primary">Next → / Space</button>
        <div style={{ width: 1, height: 24, background: 'var(--border)' }} />
        <button className="btn">B · Blackout</button>
        <button className="btn">F · Fullscreen</button>
        <div style={{ width: 1, height: 24, background: 'var(--border)' }} />
        <span style={{ fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>FONT</span>
        <button className="btn" style={{ padding: '6px 10px' }}>−</button>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, minWidth: 30, textAlign: 'center' }}>56</span>
        <button className="btn" style={{ padding: '6px 10px' }}>+</button>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>↑↓ jump song · 1–9 go to · / search</span>
      </div>
    </div>
  );
}

function ProjectionDisplay({ dir = 'a', bg = 'solid' }) {
  return (
    <div className={`dir-${dir} dark`} style={{
      width: '100%', height: '100%',
      background: bg === 'image'
        ? 'linear-gradient(135deg, #1a1612 0%, #2a211a 100%)'
        : '#050505',
      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '60px 80px', fontFamily: 'var(--font-display)',
      position: 'relative', overflow: 'hidden',
    }}>
      {bg === 'image' && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)' }} />}
      <div style={{ position: 'relative', fontSize: 42, lineHeight: 1.5, fontWeight: 500, letterSpacing: '0.01em', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
        Through many dangers, toils and snares<br/>
        I have already come<br/>
        ’Tis grace hath brought me safe thus far<br/>
        And grace will lead me home
      </div>
    </div>
  );
}

function AuthScreen({ dir = 'a', mode = 'light', variant = 'login' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', background: 'var(--bg)', color: 'var(--text)',
      fontFamily: 'var(--font-text)', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden',
    }}>
      {/* left — brand panel */}
      <div style={{
        padding: '48px 48px 40px', display: 'flex', flexDirection: 'column',
        background: 'var(--bg-sunken)', borderRight: '1px solid var(--border)',
      }}>
        <BrandMark dir={dir} size={22} />
        <div style={{ marginTop: 'auto' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.01em' }}>
            Qui cantat,<br/>
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>bis orat.</span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 14, maxWidth: 360 }}>
            He who sings, prays twice. A quiet place to keep songs, build sets, and run your Sunday.
          </div>
          <div style={{ marginTop: 40, display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <span>v1.0</span> · <span>staug.app</span>
          </div>
        </div>
      </div>
      {/* right — form */}
      <div style={{ padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 340, width: '100%' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600 }}>
            {variant === 'login' ? 'Welcome back' : variant === 'register' ? 'Create an account' : 'Reset password'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 6 }}>
            {variant === 'login' ? 'Sign in to continue to your workspace.' : variant === 'register' ? 'You were invited to join the worship team.' : 'We’ll email you a reset link.'}
          </div>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {variant === 'register' && <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Name</label><input className="input" defaultValue="Marie Robidoux" style={{ marginTop: 4 }} /></div>}
            <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Email</label><input className="input" defaultValue="marie@staug.app" style={{ marginTop: 4 }} /></div>
            {variant !== 'reset' && <div><label style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Password</label><input className="input" type="password" defaultValue="••••••••••" style={{ marginTop: 4 }} /></div>}
            <button className="btn btn-primary" style={{ padding: '11px 14px', justifyContent: 'center', marginTop: 4, fontSize: 13 }}>
              {variant === 'login' ? 'Sign in' : variant === 'register' ? 'Create account' : 'Send reset link'}
            </button>
            {variant === 'login' && <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} /><span style={{ fontSize: 11, color: 'var(--text-faint)' }}>or</span><div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>}
            {variant === 'login' && <button className="btn" style={{ padding: '11px 14px', justifyContent: 'center', fontSize: 13 }}>Continue with Google</button>}
            {variant === 'login' && <div style={{ fontSize: 12, color: 'var(--text-faint)', textAlign: 'center', marginTop: 6 }}>Forgot password? · <span style={{ color: 'var(--accent)' }}>Need an invite?</span></div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPanel({ dir = 'a', mode = 'light', tab = 'users' }) {
  const users = [
    { name: 'Marie Robidoux', email: 'marie@staug.app', roles: ['Admin', 'Musician'], last: 'Just now' },
    { name: 'Jonah Pereira', email: 'jonah@staug.app', roles: ['Musician'], last: '2h ago' },
    { name: 'Elena K.', email: 'elena@staug.app', roles: ['Projectionist'], last: 'Yesterday' },
    { name: 'Fr. Thomas', email: 'thomas@staug.app', roles: ['Admin'], last: '3d ago' },
    { name: 'Rose Aldana', email: 'rose@staug.app', roles: ['Musician'], last: 'Last week' },
  ];
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 1fr',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="admin" />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600 }}>Admin</div>
          <div style={{ display: 'flex', gap: 4, marginLeft: 16 }}>
            {['Users', 'Songbooks', 'Import / Export', 'Settings'].map((t, i) => (
              <button key={t} className="btn btn-ghost" style={{
                fontSize: 12.5, padding: '6px 10px',
                borderBottom: i === 0 ? '2px solid var(--accent)' : '2px solid transparent',
                color: i === 0 ? 'var(--text)' : 'var(--text-muted)', borderRadius: 0,
              }}>{t}</button>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <button className="btn btn-primary">{ICONS.plus} Invite user</button>
        </div>
        <div className="artboard-scroll" style={{ padding: '20px 24px', overflow: 'auto', flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
            {[['Users', '12'], ['Songs', '128'], ['Playlists', '34'], ['Storage', '42 MB']].map(([k, v]) => (
              <div key={k} className="card" style={{ padding: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{k}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600, marginTop: 6 }}>{v}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.4fr 1fr auto', padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              <div>Name</div><div>Email</div><div>Roles</div><div>Last active</div><div></div>
            </div>
            {users.map((u, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.4fr 1fr auto', padding: '12px 16px', borderBottom: i < users.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center', fontSize: 13 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 13, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700 }}>{u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                  <span style={{ fontWeight: 500 }}>{u.name}</span>
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{u.email}</div>
                <div style={{ display: 'flex', gap: 4 }}>{u.roles.map(r => <span key={r} className={r === 'Admin' ? 'chip chip-accent' : 'chip'} style={{ fontSize: 10 }}>{r}</span>)}</div>
                <div style={{ color: 'var(--text-faint)', fontSize: 12 }}>{u.last}</div>
                <button className="btn btn-ghost" style={{ padding: 4 }}>{ICONS.dots}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportScreen({ dir = 'a', mode = 'light' }) {
  return (
    <div className={`dir-${dir} ${mode === 'dark' ? 'dark' : ''}`} style={{
      width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '196px 1fr',
      background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-text)', overflow: 'hidden',
    }}>
      <SideNav dir={dir} active="admin" />
      <div style={{ padding: '24px 32px', overflow: 'auto' }} className="artboard-scroll">
        <div style={{ fontSize: 12, color: 'var(--text-faint)' }}>Admin / Import &amp; Export</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, marginTop: 4 }}>Import a song database</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginTop: 20 }}>
          {[['VideoPsalm', '.json', true], ['OpenSong', '.xml', false], ['ChordPro', '.cho .crd', false], ['OpenLP', '.sqlite', false], ['Plain text', '.txt', false]].map(([n, ext, sel]) => (
            <div key={n} className="card" style={{
              padding: 14, cursor: 'pointer',
              borderColor: sel ? 'var(--accent)' : 'var(--border)',
              boxShadow: sel ? '0 0 0 3px var(--accent-soft)' : 'none',
            }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{n}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', marginTop: 4 }}>{ext}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, padding: 28, border: '1.5px dashed var(--border-strong)', borderRadius: 10, background: 'var(--bg-sunken)', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-faint)' }}>{ICONS.upload}</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>Drop a VideoPsalm songbook JSON file</div>
          <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4 }}>Or click to browse · runs in background · partial imports allowed</div>
          <button className="btn btn-primary" style={{ marginTop: 14 }}>Select file</button>
        </div>
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
            <span>Last import · 2 min ago</span><span>412 / 500 songs · 3 errors</span>
          </div>
          <div style={{ marginTop: 8, height: 6, borderRadius: 3, background: 'var(--bg-sunken)', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ width: '82%', height: '100%', background: 'var(--accent)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProjectionController, ProjectionDisplay, AuthScreen, AdminPanel, ImportScreen });
