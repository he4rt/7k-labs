import type { ReactNode, CSSProperties } from 'react';

export function Chip({ children, variant = 'default', icon, dot }: { children?: ReactNode; variant?: string; icon?: ReactNode; dot?: boolean }) {
  return (
    <span className={`chip ${variant !== 'default' ? variant : ''}`}>
      {dot && <span className="chip-dot" />}
      {icon}
      {children}
    </span>
  );
}

export function Avatar({ name, size = 'md', color = 1, src }: { name?: string; size?: string; color?: number; src?: string }) {
  const initials = (name || '?').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  return <div className={`avatar ${size} c-${color}`}>{src ? <img src={src} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/> : initials}</div>;
}

export function Button({ variant = 'secondary', size, icon, iconRight, children, onClick, disabled, className = '', title }: {
  variant?: string; size?: string; icon?: ReactNode; iconRight?: ReactNode; children?: ReactNode;
  onClick?: () => void; disabled?: boolean; className?: string; title?: string;
}) {
  return (
    <button className={`btn btn-${variant} ${size ? 'btn-' + size : ''} ${!children ? 'btn-icon' : ''} ${className}`}
      onClick={onClick} disabled={disabled} title={title}>
      {icon}{children}{iconRight}
    </button>
  );
}

export function Card({ children, className = '', style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`card ${className}`} style={style}>{children}</div>;
}

export function Progress({ value }: { value: number }) {
  return <div className="progress"><div className="progress-fill" style={{ width: `${value}%` }} /></div>;
}

export function MatchScore({ value }: { value: number }) {
  const low = value < 70;
  return <span className={`match ${low ? 'low' : ''}`}>{value}% match</span>;
}

export function DatePill({ day, month }: { day: string; month: string }) {
  return <div className="date-pill"><div className="d">{day}</div><div className="m">{month}</div></div>;
}

export function Tabs({ items, active, onChange }: { items: { key: string; label: string; count?: number }[]; active: string; onChange: (key: string) => void }) {
  return (
    <div className="tabs">
      {items.map(t => (
        <button key={t.key} className={`tab ${active === t.key ? 'active' : ''}`} onClick={() => onChange(t.key)}>
          {t.label}
          {t.count != null && <span className="count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function StatusChip({ status }: { status: string }) {
  const map: Record<string, { v: string; label: string; dot?: boolean }> = {
    disponivel: { v: 'success', label: 'Disponível', dot: true },
    ativo: { v: 'success', label: 'Ativa', dot: true },
    nova: { v: 'primary-solid', label: 'Nova' },
    pausada: { v: 'warn', label: 'Pausada', dot: true },
    fechada: { v: 'default', label: 'Fechada', dot: true },
    pendente: { v: 'warn', label: 'Pendente' },
    aceita: { v: 'success', label: 'Aceita' },
    recusada: { v: 'danger', label: 'Recusada' },
    enviada: { v: 'info', label: 'Enviada' },
    agendada: { v: 'primary', label: 'Agendada' },
    convite: { v: 'info', label: 'Convite' },
    top10: { v: 'warn', label: '★ Top 10' },
    autor: { v: 'primary', label: 'Autor' },
    apoiador: { v: 'primary', label: 'Apoiador' },
    verificada: { v: 'success', label: '✓ Verificada' },
    online: { v: 'info', label: 'Online' },
    presencial: { v: 'success', label: 'Presencial' },
    live: { v: 'warn', label: 'Live / Podcast' },
    rascunho: { v: 'default', label: 'Rascunho' },
    publicada: { v: 'success', label: 'Publicada' },
  };
  const s = map[status] || { v: 'default', label: status };
  return <Chip variant={s.v} dot={s.dot}>{s.label}</Chip>;
}

export function MiniCalendar({ eventDays = [], startDay = 2, totalDays = 30 }: { eventDays?: ({ d: number; type: string } | number)[]; startDay?: number; totalDays?: number }) {
  const days = ['D','S','T','Q','Q','S','S'];
  const cells: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);

  const typeColors: Record<string, { bg: string; fg: string; dot: string }> = {
    online: { bg: 'var(--info-soft)', fg: 'var(--info-fg)', dot: 'var(--info)' },
    presencial: { bg: 'var(--success-soft)', fg: 'var(--success-fg)', dot: 'var(--success)' },
    live: { bg: 'var(--warn-soft)', fg: 'var(--warn-fg)', dot: 'var(--warn)' },
  };

  const eventMap: Record<number, string> = {};
  eventDays.forEach(ed => {
    if (typeof ed === 'number') eventMap[ed] = 'online';
    else eventMap[ed.d] = ed.type || 'online';
  });

  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:2,textAlign:'center',fontSize:11}}>
      {days.map((d,i) => <div key={i} style={{padding:'4px 0',fontWeight:600,color:'var(--fg-subtle)',fontSize:10}}>{d}</div>)}
      {cells.map((d,i) => {
        const evType = d ? eventMap[d] : undefined;
        const tc = evType ? typeColors[evType] : undefined;
        return (
          <div key={i} style={{
            padding:'5px 0',
            borderRadius:6,
            fontWeight: evType ? 600 : 400,
            color: d ? (tc ? tc.fg : 'var(--fg-muted)') : 'transparent',
            background: tc ? tc.bg : 'transparent',
            position:'relative',
            cursor: evType ? 'pointer' : 'default',
          }}>
            {d || '.'}
            {evType && tc && <div style={{position:'absolute',bottom:1,left:'50%',transform:'translateX(-50%)',width:4,height:4,borderRadius:999,background:tc.dot}}/>}
          </div>
        );
      })}
    </div>
  );
}

export function PlatformIcon({ platform, size = 14 }: { platform: string; size?: number }) {
  const s: CSSProperties = { width: size, height: size, borderRadius: 4, display: 'inline-grid', placeItems: 'center', flexShrink: 0, fontSize: 9, fontWeight: 700 };
  if (platform === 'discord') return <span style={{...s, background: '#5865F2', color: 'white'}} title="Discord">D</span>;
  if (platform === 'youtube') return <span style={{...s, background: '#FF0000', color: 'white'}} title="YouTube">▶</span>;
  if (platform === 'maps') return <span style={{...s, background: '#34A853', color: 'white'}} title="Presencial">📍</span>;
  return null;
}
