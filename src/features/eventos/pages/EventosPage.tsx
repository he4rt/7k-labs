import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card, DatePill, Tabs, StatusChip } from '../../../shared/ui/primitives';
import { EVENTS } from '../data/events';

export function EventosPage() {
  const [tab, setTab] = uS('proximos');
  const [monthIdx, setMonthIdx] = uS(0);
  const [selectedDay, setSelectedDay] = uS<number | null>(null);

  const months = [
    { label: 'Abril 2026', startDay: 2, totalDays: 30, events: [
      { d: 8, type: 'live', title: 'Live: Introdução ao Rust', time: '20:00', xp: 150 },
      { d: 12, type: 'presencial', title: 'Painel: Mulheres na Tecnologia', time: '15:00', xp: 200 },
      { d: 15, type: 'online', title: 'Workshop: APIs com Fastify', time: '19:00', xp: 200 },
      { d: 19, type: 'presencial', title: 'Meetup Frontend: RSC', time: '14:00', xp: 350 },
      { d: 22, type: 'online', title: 'Code Review: TypeScript', time: '20:00', xp: 150 },
    ]},
    { label: 'Maio 2026', startDay: 4, totalDays: 31, events: [
      { d: 3, type: 'presencial', title: 'Hackathon He4rt: Open Source', time: '09:00', xp: 500 },
      { d: 10, type: 'online', title: 'Carreira em DevOps', time: '19:30', xp: 150 },
      { d: 17, type: 'live', title: 'Podcast: Escalar Startups', time: '14:00', xp: 100 },
      { d: 24, type: 'online', title: 'Workshop: Testes com Playwright', time: '19:00', xp: 250 },
    ]},
    { label: 'Junho 2026', startDay: 0, totalDays: 30, events: [
      { d: 7, type: 'presencial', title: 'Meetup Backend: Go', time: '15:00', xp: 300 },
      { d: 14, type: 'live', title: 'Live: Design System do zero', time: '19:00', xp: 200 },
      { d: 21, type: 'online', title: 'Workshop: Docker Avançado', time: '20:00', xp: 250 },
    ]},
  ];
  const m = months[monthIdx];
  const eventMap: Record<number, typeof m.events[number]> = {};
  m.events.forEach(e => { eventMap[e.d] = e; });
  const dayEvents = selectedDay && eventMap[selectedDay] ? [eventMap[selectedDay]] : [];

  const typeColors: Record<string, { bg: string; fg: string; dot: string; label: string }> = {
    online: { bg: 'var(--info-soft)', fg: 'var(--info-fg)', dot: 'var(--info)', label: 'Online' },
    presencial: { bg: 'var(--success-soft)', fg: 'var(--success-fg)', dot: 'var(--success)', label: 'Presencial' },
    live: { bg: 'var(--warn-soft)', fg: 'var(--warn-fg)', dot: 'var(--warn)', label: 'Live / Podcast' },
  };

  const days = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const cells: (number | null)[] = [];
  for (let i = 0; i < m.startDay; i++) cells.push(null);
  for (let d = 1; d <= m.totalDays; d++) cells.push(d);

  return (
    <div className="screen">

      <Card className="mb-4" style={{padding:'16px 20px',background:'linear-gradient(135deg, oklch(0.24 0.06 295), oklch(0.20 0.04 260))',border:'1px solid oklch(0.32 0.08 295)',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:0,right:0,width:120,height:120,background:'oklch(0.30 0.10 295)',borderRadius:'0 0 0 100%',opacity:0.3}}/>
        <div style={{position:'relative'}}>
          <div className="flex items-center gap-2 mb-2">
            <I.Bell size={16} style={{color:'oklch(0.80 0.12 295)'}}/>
            <span className="font-heading font-semibold text-sm" style={{color:'oklch(0.90 0.04 295)'}}>Aviso da administração</span>
            <Chip variant="warn" style={{fontSize:9}}>Novo</Chip>
          </div>
          <div style={{color:'oklch(0.82 0.02 264)',fontSize:13.5,lineHeight:1.6}}>
            🎉 <strong>Hackathon He4rt: Edição Open Source</strong> — inscrições abertas até 01/05! Forme seu time de até 4 pessoas e concorra a prêmios. As vagas são limitadas.
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="primary" size="sm" icon={<I.ArrowRight size={12}/>}>Inscreva-se agora</Button>
            <Button variant="ghost" size="sm" style={{color:'oklch(0.70 0.04 264)'}}>Saiba mais</Button>
          </div>
        </div>
      </Card>

      <Card className="mb-4" style={{padding:0,overflow:'hidden'}}>
        <div style={{padding:'14px 18px',borderBottom:'1px solid var(--border)'}} className="flex items-center justify-between">
          <Button variant="ghost" size="sm" icon={<I.ChevronLeft size={14}/>} onClick={() => { setMonthIdx(i => Math.max(0, i-1)); setSelectedDay(null); }} disabled={monthIdx === 0}/>
          <div className="font-heading font-semibold">{m.label}</div>
          <Button variant="ghost" size="sm" icon={<I.ChevronRight size={14}/>} onClick={() => { setMonthIdx(i => Math.min(months.length-1, i+1)); setSelectedDay(null); }} disabled={monthIdx === months.length-1}/>
        </div>
        <div style={{padding:'12px 18px'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4,textAlign:'center'}}>
            {days.map((d,i) => <div key={i} style={{padding:'8px 0',fontWeight:600,color:'var(--fg-subtle)',fontSize:12}}>{d}</div>)}
            {cells.map((d,i) => {
              const ev = d && eventMap[d];
              const tc = ev && typeColors[ev.type];
              const isSel = d === selectedDay;
              return (
                <div key={i} onClick={() => d && setSelectedDay(d === selectedDay ? null : d)} style={{
                  padding:'10px 4px',borderRadius:'var(--r-md)',cursor: d ? 'pointer' : 'default',
                  background: isSel ? 'var(--primary)' : ev ? tc!.bg : 'transparent',
                  color: isSel ? 'white' : d ? (ev ? tc!.fg : 'var(--fg-muted)') : 'transparent',
                  fontWeight: ev ? 600 : 400,fontSize:14,position:'relative',
                  border: isSel ? 'none' : ev ? `1px solid ${tc!.dot}` : '1px solid transparent',
                  transition: 'all .15s',
                }}>
                  {d || '.'}
                  {ev && !isSel && <div style={{position:'absolute',bottom:3,left:'50%',transform:'translateX(-50%)',width:6,height:6,borderRadius:999,background:tc!.dot,border:'2px solid var(--surface)'}}/>}
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-3 justify-center">
            {Object.entries(typeColors).map(([k,v]) => (
              <div key={k} className="flex items-center gap-2 text-xs text-muted"><div style={{width:8,height:8,borderRadius:999,background:v.dot}}/>{v.label}</div>
            ))}
          </div>
        </div>

        {selectedDay && dayEvents.length > 0 && (
          <div style={{borderTop:'1px solid var(--border)',padding:'14px 18px',background:'var(--surface-2)'}}>
            {dayEvents.map((ev,i) => {
              const tc = typeColors[ev.type];
              return (
                <div key={i} className="flex items-center gap-3">
                  <div style={{width:42,height:42,borderRadius:'var(--r-md)',background:tc.bg,color:tc.fg,display:'grid',placeItems:'center',flexShrink:0}}><I.Calendar size={18}/></div>
                  <div style={{flex:1}}>
                    <div className="font-semibold text-sm">{ev.title}</div>
                    <div className="meta text-xs mt-1"><span><I.Clock />{ev.time}</span><span><Chip variant={ev.type}>{tc.label}</Chip></span><span><Chip variant="primary">+{ev.xp} XP</Chip></span></div>
                  </div>
                  <Button variant="primary" size="sm" icon={<I.Check size={13}/>}>Participar</Button>
                </div>
              );
            })}
          </div>
        )}
        {selectedDay && dayEvents.length === 0 && (
          <div style={{borderTop:'1px solid var(--border)',padding:'14px 18px',background:'var(--surface-2)',textAlign:'center'}}>
            <div className="text-xs text-muted">Nenhum evento neste dia.</div>
          </div>
        )}
      </Card>

      <Card className="mb-4" style={{background:'linear-gradient(135deg, oklch(0.22 0.08 295), oklch(0.18 0.06 260))',border:'1px solid oklch(0.35 0.10 295)',overflow:'hidden',position:'relative'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(to right, oklch(1 0 0 / 0.03) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.03) 1px, transparent 1px)',backgroundSize:'20px 20px'}}/>
        <div style={{position:'relative',display:'grid',gridTemplateColumns:'1fr auto',gap:20,alignItems:'center'}}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Chip variant="warn">Próximo evento</Chip>
              <Chip variant="primary-solid">+{m.events[0]?.xp || 150} XP</Chip>
            </div>
            <div className="font-heading font-bold text-xl" style={{color:'white'}}>{m.events[0]?.title || 'Evento'}</div>
            <div className="meta mt-2" style={{color:'oklch(0.75 0.02 264)'}}>
              <span><I.Calendar size={13}/> {m.label.split(' ')[0]} {m.events[0]?.d || ''}</span>
              <span><I.Clock size={13}/> {m.events[0]?.time || ''}</span>
              <span><StatusChip status={m.events[0]?.type || 'online'}/></span>
            </div>
          </div>
          <div style={{textAlign:'center'}}>
            <div className="text-xs" style={{color:'oklch(0.65 0.02 264)',textTransform:'uppercase',letterSpacing:'.06em',fontWeight:600,marginBottom:8}}>Começa em</div>
            <div style={{display:'flex',gap:8}}>
              {[{v:'02',l:'dias'},{v:'14',l:'horas'},{v:'32',l:'min'}].map(t => (
                <div key={t.l} style={{textAlign:'center'}}>
                  <div style={{width:48,height:48,borderRadius:'var(--r-md)',background:'oklch(0.28 0.06 295)',display:'grid',placeItems:'center',fontFamily:'var(--font-heading)',fontWeight:700,fontSize:20,color:'white'}}>{t.v}</div>
                  <div className="text-xs mt-1" style={{color:'oklch(0.60 0.02 264)'}}>{t.l}</div>
                </div>
              ))}
            </div>
            <Button variant="primary" className="mt-3" icon={<I.Check size={14}/>}>Confirmar presença</Button>
          </div>
        </div>
      </Card>

      <Tabs active={tab} onChange={setTab} items={[
        {key:'proximos',label:'Próximos',count:EVENTS.length},
        {key:'online',label:'Online',count:EVENTS.filter(e=>e.tags.includes('online')).length},
        {key:'presencial',label:'Presencial',count:EVENTS.filter(e=>e.tags.includes('presencial')).length},
        {key:'live',label:'Lives / Podcast',count:EVENTS.filter(e=>e.tags.includes('live')).length},
        {key:'participei',label:'Participei',count:3},
      ]}/>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        {tab === 'participei' ? [
          { id: 100, day: '05', month: 'ABR', title: 'Workshop: Introdução ao Docker', when: 'Sábado · 14:00 – 17:00', where: 'Discord He4rt', tags: ['online'], xp: 250, people: 112 },
          { id: 101, day: '28', month: 'MAR', title: 'Meetup: React + Zustand na prática', when: 'Sexta · 19:00 – 21:00', where: 'Google for Startups, SP', tags: ['presencial'], xp: 300, people: 65 },
          { id: 102, day: '15', month: 'MAR', title: 'Live: Como montar um portfólio dev', when: 'Sábado · 20:00 – 21:30', where: 'YouTube He4rt', tags: ['live'], xp: 150, people: 230 },
        ].map(e => (
          <Card key={e.id} style={{borderLeft:'3px solid var(--success)',background:'var(--success-soft)'}}>
            <div className="flex items-start gap-3 mb-2">
              <DatePill day={e.day} month={e.month} />
              <div style={{flex:1,minWidth:0}}>
                <div className="font-semibold text-sm mb-1">{e.title}</div>
                <div className="meta text-xs"><span><I.Clock />{e.when}</span></div>
                <div className="meta text-xs mt-1"><span><I.MapPin />{e.where}</span></div>
                <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                  {e.tags.map(t => <StatusChip key={t} status={t}/>)}
                  <Chip><I.Users size={11}/> {e.people}</Chip>
                </div>
              </div>
              <div style={{textAlign:'center'}}>
                <div style={{width:40,height:40,borderRadius:'50%',background:'var(--success)',display:'grid',placeItems:'center',margin:'0 auto 4px'}}><I.Check size={18} style={{color:'white'}}/></div>
                <div className="font-heading font-bold text-sm" style={{color:'var(--success-fg)'}}>+{e.xp} XP</div>
                <div className="text-xs text-success">Conquistado</div>
              </div>
            </div>
          </Card>
        )) : EVENTS.filter(e => tab === 'proximos' || e.tags.includes(tab)).sort((a,b) => {
          const mMap: Record<string, number> = {'ABR':4,'MAI':5,'JUN':6};
          return (mMap[a.month]||0)*100+parseInt(a.day) - ((mMap[b.month]||0)*100+parseInt(b.day));
        }).map((e) => {
          const mMap: Record<string, number> = {'ABR':4,'MAI':5,'JUN':6};
          const evDate = new Date(2026, (mMap[e.month]||4)-1, parseInt(e.day));
          const today = new Date(2026, 3, 17);
          const daysLeft = Math.max(0, Math.ceil((evDate.getTime() - today.getTime()) / 86400000));
          const linkBtn = e.tags.includes('presencial')
            ? {label:'Ver localização',icon:<I.MapPin size={12}/>}
            : e.tags.includes('live')
            ? {label:'Link da live',icon:<I.Eye size={12}/>}
            : {label:'Acessar Discord',icon:<I.Chat size={12}/>};
          return (
            <Card key={e.id}>
              <div className="flex items-start gap-3 mb-2">
                <DatePill day={e.day} month={e.month} />
                <div style={{flex:1,minWidth:0}}>
                  <div className="font-semibold text-sm mb-1">{e.title}</div>
                  <div className="meta text-xs"><span><I.Clock />{e.when}</span></div>
                  <div className="meta text-xs mt-1"><span><I.MapPin />{e.where}</span></div>
                  <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                    {e.tags.map(t => <StatusChip key={t} status={t}/>)}
                    <Chip variant="primary">+{e.xp} XP</Chip>
                    <Chip><I.Users size={11}/> {e.people}</Chip>
                  </div>
                </div>
                <div style={{textAlign:'center',minWidth:50}}>
                  <div className="font-heading font-bold text-lg" style={{color: daysLeft <= 3 ? 'var(--danger-fg)' : 'var(--primary-soft-fg)'}}>{daysLeft}d</div>
                  <div className="text-xs text-subtle">restantes</div>
                </div>
              </div>
              <div className="flex gap-2 mt-2" style={{borderTop:'1px solid var(--border)',paddingTop:10}}>
                <Button variant={e.confirmed ? 'primary' : 'soft'} size="sm" icon={e.confirmed ? <I.Check size={13}/> : null} style={{flex:1,justifyContent:'center'}}>
                  {e.confirmed ? 'Confirmado' : 'Participar'}
                </Button>
                <Button variant="secondary" size="sm" icon={linkBtn.icon}>{linkBtn.label}</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
