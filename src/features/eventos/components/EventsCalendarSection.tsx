import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Card, DatePill, StatusChip, Chip, Button, MiniCalendar } from '../../../shared/ui/primitives';

const MONTHS_DATA = {
  'ABR 2026': {
    label: 'Abril 2026', startDay: 2, totalDays: 30,
    eventDays: [
      {d:8, type:'live'}, {d:12, type:'presencial'}, {d:15, type:'online'}, {d:19, type:'presencial'}, {d:22, type:'online'}
    ],
    events: [
      { id: 10, day: '08', month: 'ABR', title: 'Live: Introdução ao Rust para Web Developers', when: 'Terça-feira · 20:00 – 21:30', tags: ['live'], xp: 150, confirmed: false, platform: 'youtube' },
      { id: 11, day: '12', month: 'ABR', title: 'Painel: Mulheres na Tecnologia — Carreira e Desafios', when: 'Sábado · 15:00 – 17:00', tags: ['presencial'], xp: 200, confirmed: true, platform: 'maps' },
      { id: 1, day: '15', month: 'ABR', title: 'Workshop: Construindo APIs com Fastify', when: 'Quarta-feira · 19:00 – 21:00 (2h)', tags: ['online'], xp: 200, confirmed: false, platform: 'discord' },
      { id: 2, day: '19', month: 'ABR', title: 'Meetup Frontend: React Server Components', when: 'Domingo · 14:00 – 17:00 (3h)', tags: ['presencial'], xp: 350, confirmed: true, platform: 'maps' },
      { id: 3, day: '22', month: 'ABR', title: 'Code Review ao Vivo: Boas práticas em TypeScript', when: 'Quarta-feira · 20:00 – 21:30', tags: ['online'], xp: 150, confirmed: false, platform: 'discord' },
    ],
  },
  'MAI 2026': {
    label: 'Maio 2026', startDay: 4, totalDays: 31,
    eventDays: [
      {d:3, type:'presencial'}, {d:10, type:'online'}, {d:17, type:'live'}
    ],
    events: [
      { id: 4, day: '03', month: 'MAI', title: 'Hackathon He4rt: Edição Open Source', when: 'Sábado · 09:00 – 18:00', tags: ['presencial'], xp: 500, confirmed: false, platform: 'maps' },
      { id: 5, day: '10', month: 'MAI', title: 'Palestra: Carreira em DevOps — do zero ao SRE', when: 'Sábado · 19:30 – 21:00', tags: ['online'], xp: 150, confirmed: false, platform: 'discord' },
      { id: 6, day: '17', month: 'MAI', title: 'Podcast: Desafios de escalar startups', when: 'Sábado · 14:00 – 15:30', tags: ['live'], xp: 100, confirmed: false, platform: 'youtube' },
    ],
  },
  'JUN 2026': {
    label: 'Junho 2026', startDay: 0, totalDays: 30,
    eventDays: [
      {d:7, type:'presencial'}, {d:21, type:'live'}
    ],
    events: [
      { id: 7, day: '07', month: 'JUN', title: 'Meetup Backend: Microsserviços com Go', when: 'Domingo · 15:00 – 18:00', tags: ['presencial'], xp: 300, confirmed: false, platform: 'maps' },
      { id: 8, day: '21', month: 'JUN', title: 'Live Coding: Design System do zero', when: 'Domingo · 19:00 – 21:00', tags: ['live'], xp: 200, confirmed: false, platform: 'youtube' },
    ],
  },
};
const MONTH_KEYS = Object.keys(MONTHS_DATA);

export function EventsCalendarSection({ goto }: { goto: (key: string) => void }) {
  const [monthIdx, setMonthIdx] = uS(0);
  const key = MONTH_KEYS[monthIdx];
  const m = MONTHS_DATA[key];
  return (
    <Card style={{padding:0,overflow:'hidden'}}>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr'}}>
        <div style={{padding:18}}>
          <div className="card-header">
            <div className="card-title"><I.Calendar /> Eventos em {m.label}</div>
            <a className="card-link" onClick={() => goto('m-eventos')}>Ver todos <I.ArrowRight size={12}/></a>
          </div>
          {m.events.length === 0 ? (
            <div className="empty">Nenhum evento neste mês</div>
          ) : m.events.slice(0, 3).map(e => (
            <div key={e.id} className="row bordered mb-2">
              <DatePill day={e.day} month={e.month} />
              <div style={{flex:1,minWidth:0}}>
                <div className="font-semibold text-sm truncate">{e.title}</div>
                <div className="meta mt-1"><span>{e.when}</span></div>
                <div className="flex gap-1 mt-1">{e.tags.map(t => <StatusChip key={t} status={t}/>)}<Chip variant="primary">+{e.xp} XP</Chip></div>
              </div>
              <Button size="sm" variant={e.confirmed ? 'primary' : 'secondary'}>{e.confirmed ? '✓ Confirmado' : 'Participar'}</Button>
            </div>
          ))}
          {m.events.length > 3 && (
            <a className="card-link mt-2" style={{display:'flex',justifyContent:'center',padding:'10px 0',background:'var(--surface-2)',borderRadius:8,cursor:'pointer'}} onClick={() => goto('m-eventos')}>
              +{m.events.length - 3} evento{m.events.length - 3 > 1 ? 's' : ''} neste mês · Ver todos <I.ArrowRight size={12}/>
            </a>
          )}
        </div>
        <div style={{borderLeft:'1px solid var(--border)',padding:18,display:'flex',flexDirection:'column'}}>
          <div className="flex items-center justify-between mb-3">
            <Button variant="ghost" size="sm" icon={<I.ChevronLeft size={14}/>} onClick={() => setMonthIdx(i => Math.max(0, i - 1))} disabled={monthIdx === 0}/>
            <div className="font-semibold text-sm" style={{display:'flex',alignItems:'center',gap:6}}><I.Calendar size={14}/> {m.label}</div>
            <Button variant="ghost" size="sm" icon={<I.ChevronRight size={14}/>} onClick={() => setMonthIdx(i => Math.min(MONTH_KEYS.length - 1, i + 1))} disabled={monthIdx === MONTH_KEYS.length - 1}/>
          </div>
          <MiniCalendar eventDays={m.eventDays} startDay={m.startDay} totalDays={m.totalDays} />
          <div className="divider" style={{margin:'12px 0'}}/>
          <div className="flex items-center gap-2 text-xs text-muted"><div style={{width:6,height:6,borderRadius:999,background:'var(--info)'}}/>Online (Discord)</div>
          <div className="flex items-center gap-2 text-xs text-muted mt-1"><div style={{width:6,height:6,borderRadius:999,background:'var(--success)'}}/>Presencial</div>
          <div className="flex items-center gap-2 text-xs text-muted mt-1"><div style={{width:6,height:6,borderRadius:999,background:'var(--warn)'}}/>Live / Podcast</div>
          <div className="text-xs text-subtle mt-3">{m.events.length} evento{m.events.length !== 1 ? 's' : ''} neste mês</div>
        </div>
      </div>
    </Card>
  );
}
