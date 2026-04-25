import { useState as uS, useRef, useEffect } from 'react';
import { I } from '../shared/ui/icons';
import { Chip, Avatar, Button, Card, Progress, MatchScore, DatePill, Tabs, StatusChip, MiniCalendar, PlatformIcon } from '../shared/ui/primitives';
import { ME } from '../shared/types';
import { JOBS } from '../features/vagas/data/jobs';
import { PROPOSALS } from '../features/propostas/data/propostas';
import { TRACKS, EXPLORE_TRACKS } from '../features/trilhas/data/tracks';
import { EVENTS } from '../features/eventos/data/events';
import { RANKING } from '../features/ranking/data/ranking';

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

function EventsCalendarSection({ goto }) {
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

function HomeMember({ goto }) {
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="mb-4">
        <Card>
          <div className="flex items-center gap-4">
            <div style={{textAlign:'center',minWidth:70}}>
              <div className="font-heading font-bold text-2xl" style={{color:'var(--primary-soft-fg)'}}>🔥 14</div>
              <div className="text-xs text-subtle">dias seguidos</div>
              <div className="text-xs font-semibold text-primary-c mt-1">Recorde: 21</div>
            </div>
            <div style={{flex:1}}>
              <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Atividade nas últimas 2 semanas</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
                {['S','T','Q','Q','S','S','D'].map((d,i) => (
                  <div key={'h'+i} className="text-xs text-subtle" style={{textAlign:'center',fontSize:9,fontWeight:600}}>{d}</div>
                ))}
                {Array.from({length:14}).map((_,i) => {
                  const levels = [3,2,3,3,2,0,1, 3,3,3,3,3,0,0];
                  const lv = levels[i] || 0;
                  const bg = lv === 0 ? 'var(--border)' : lv === 1 ? 'var(--primary-soft)' : lv === 2 ? 'oklch(0.70 0.14 295)' : 'var(--primary)';
                  return <div key={i} style={{width:'100%',aspectRatio:'1',borderRadius:3,background:bg}}/>;
                })}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-subtle">Menos</span>
                {[0,1,2,3].map(lv => {
                  const bg = lv === 0 ? 'var(--border)' : lv === 1 ? 'var(--primary-soft)' : lv === 2 ? 'oklch(0.70 0.14 295)' : 'var(--primary)';
                  return <div key={lv} style={{width:10,height:10,borderRadius:2,background:bg}}/>;
                })}
                <span className="text-xs text-subtle">Mais</span>
              </div>
            </div>
            <div style={{borderLeft:'1px solid var(--border)',paddingLeft:16,display:'flex',flexDirection:'column',gap:10,minWidth:80}}>
              <div style={{textAlign:'center'}}>
                <div className="font-heading font-bold text-lg">19</div>
                <div className="text-xs text-subtle">dias ativos</div>
              </div>
              <div style={{textAlign:'center'}}>
                <div className="font-heading font-bold text-lg">68%</div>
                <div className="text-xs text-subtle">frequência</div>
              </div>
              <div style={{textAlign:'center'}}>
                <div className="font-heading font-bold text-lg">47h</div>
                <div className="text-xs text-subtle">tempo total</div>
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4 mb-3">
            <div style={{flex:1}}>
              <div className="flex items-center gap-3 mb-1">
                <div className="text-xs text-subtle font-semibold" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Nível {ME.level}</div>
                <Chip variant="primary">+210 XP esta semana</Chip>
              </div>
              <div className="font-heading font-bold text-lg">{ME.xp.toLocaleString('pt-BR')} / {ME.xpNext.toLocaleString('pt-BR')} XP</div>
              <Progress value={(ME.xp / ME.xpNext) * 100} />
              <div className="text-xs text-muted mt-1">Faltam <strong>650 XP</strong> para o nível 13</div>
            </div>
            <div style={{borderLeft:'1px solid var(--border)',paddingLeft:16,textAlign:'center'}}>
              <div className="font-heading font-bold text-2xl" style={{color:'var(--primary-soft-fg)'}}>#{ME.ranking}</div>
              <div className="text-xs font-semibold">Ranking</div>
              <div className="flex items-center justify-center gap-1 mt-1"><I.ArrowUp size={10} style={{color:'var(--success-fg)'}}/><span className="text-xs text-success font-semibold">+2 esta semana</span></div>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr auto 1fr',gap:0,background:'var(--surface-2)',borderRadius:'var(--r-md)',overflow:'hidden'}}>
            <div className="flex items-center gap-2" style={{padding:'10px 14px'}}>
              <span className="text-xs text-subtle font-semibold">#6</span>
              <Avatar name="Pedro Rocha" color={2} size="sm"/>
              <div><div className="font-semibold text-xs">Pedro Rocha</div><div className="text-xs text-muted">3.620 XP</div></div>
            </div>
            <div style={{padding:'10px 16px',background:'var(--primary-soft)',display:'flex',alignItems:'center',gap:8,borderLeft:'2px solid var(--primary)',borderRight:'2px solid var(--primary)'}}>
              <span className="font-heading font-bold text-sm" style={{color:'var(--primary-soft-fg)'}}>#7</span>
              <div><div className="font-semibold text-xs" style={{color:'var(--primary-soft-fg)'}}>Você</div><div className="text-xs" style={{color:'var(--primary-soft-fg)',opacity:0.7}}>{ME.xp.toLocaleString('pt-BR')} XP</div></div>
            </div>
            <div className="flex items-center gap-2 justify-end" style={{padding:'10px 14px'}}>
              <div style={{textAlign:'right'}}><div className="font-semibold text-xs">Mariana Santos</div><div className="text-xs text-muted">3.280 XP</div></div>
              <Avatar name="Mariana Santos" color={3} size="sm"/>
              <span className="text-xs text-subtle font-semibold">#8</span>
            </div>
          </div>
          <div className="text-xs text-subtle mt-2" style={{textAlign:'right'}}>Atualizado há 2h</div>
        </Card>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="mb-4">
        <Card>
          <div className="card-header">
            <div className="card-title"><I.Chat /> Oportunidades</div>
            <a className="card-link" onClick={() => goto('m-propostas')}>Ver todas <I.ArrowRight size={12}/></a>
          </div>
          {PROPOSALS.map(p => (
            <div key={p.id} className="row bordered mb-2" onClick={() => goto('m-propostas')} style={{cursor:'pointer'}}>
              <Avatar name={p.company} color={p.cColor} />
              <div style={{flex:1,minWidth:0}}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm">{p.company}</span>
                  <StatusChip status={p.status} />
                  <Chip variant={p.type === 'convite' ? 'info' : 'primary'}>{p.type === 'convite' ? '📞 Convite p/ conversa' : '📄 Proposta direta'}</Chip>
                </div>
                <div className="text-sm font-medium">{p.role}</div>
                <div className="meta mt-1">
                  <span>{p.sal}</span><span>·</span><span>{p.contract}</span><span>·</span><span>{p.model}</span>
                </div>
                <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                  {p.benefits.slice(0,3).map(b => <Chip key={b} variant="success">{b}</Chip>)}
                  {p.benefits.length > 3 && <Chip>+{p.benefits.length - 3}</Chip>}
                  <span className="text-xs text-subtle" style={{alignSelf:'center',marginLeft:4}}>{p.when}</span>
                </div>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <div className="card-header">
            <div className="card-title"><I.TrendUp /> Últimas vagas <Chip variant="success" dot>120 vagas abertas</Chip></div>
            <a className="card-link" onClick={() => goto('m-vagas')}>Explorar <I.ArrowRight size={12}/></a>
          </div>
          {JOBS.slice(0, 3).map(j => (
            <div key={j.id} className="row bordered mb-2" onClick={() => goto('m-vaga')} style={{cursor:'pointer'}}>
              <Avatar name={j.company} color={j.cColor} />
              <div style={{flex:1,minWidth:0}}>
                <div className="flex items-center gap-2"><span className="font-semibold text-sm">{j.title}</span></div>
                <div className="meta mt-1"><span>{j.company}</span><span>·</span><span>{j.sal}</span><span>·</span><span>{j.model}</span></div>
                <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                  {j.stack.slice(0,4).map(s => <Chip key={s} variant="tech">{s}</Chip>)}
                  <span className="text-xs text-subtle" style={{alignSelf:'center',marginLeft:4}}>{j.when}</span>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="mb-4">
        <Card>
          <div className="card-header">
            <div className="card-title"><I.Book /> Trilhas em andamento</div>
            <a className="card-link" onClick={() => goto('m-trilhas')}>Ver trilhas <I.ArrowRight size={12}/></a>
          </div>

          <div className="flex items-center gap-4 mb-3" style={{padding:'10px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)'}}>
            <div style={{textAlign:'center'}}>
              <div className="font-heading font-bold text-lg" style={{color:'var(--primary-soft-fg)'}}>🔥 7</div>
              <div className="text-xs text-subtle">dias seguidos</div>
            </div>
            <div style={{flex:1}}>
              <div className="text-xs text-subtle font-semibold mb-1" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Esta semana</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
                {['S','T','Q','Q','S','S','D'].map((d,i) => {
                  const active = i < 5;
                  const today = i === 3;
                  return (
                    <div key={i} style={{textAlign:'center'}}>
                      <div className="text-xs text-subtle" style={{marginBottom:2,fontSize:9}}>{d}</div>
                      <div style={{
                        width:22,height:22,borderRadius:5,margin:'0 auto',
                        display:'grid',placeItems:'center',fontSize:9,fontWeight:600,
                        background: active ? 'var(--primary)' : 'var(--border)',
                        color: active ? 'white' : 'var(--fg-subtle)',
                        outline: today ? '2px solid var(--primary-soft-fg)' : 'none',
                        outlineOffset: 1,
                      }}>{active ? '✓' : ''}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{textAlign:'center',borderLeft:'1px solid var(--border)',paddingLeft:12}}>
              <div className="font-heading font-bold">12h</div>
              <div className="text-xs text-subtle">semana</div>
            </div>
            <div style={{textAlign:'center',borderLeft:'1px solid var(--border)',paddingLeft:12}}>
              <div className="font-heading font-bold">47h</div>
              <div className="text-xs text-subtle">total</div>
            </div>
          </div>

          {TRACKS.map(t => (
            <div key={t.id} className="row bordered mb-2" style={{padding:12}}>
              <div style={{width:40,height:40,borderRadius:8,background:`oklch(0.95 0.04 ${t.color})`,color:`oklch(0.42 0.18 ${t.color})`,display:'grid',placeItems:'center'}}><I.Book /></div>
              <div style={{flex:1}}>
                <div className="text-xs text-subtle" style={{textTransform:'uppercase',letterSpacing:'.05em',fontWeight:600}}>{t.provider}</div>
                <div className="font-semibold text-sm">{t.title}</div>
                <div className="text-xs text-subtle mt-1">Próximo: {t.next}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Progress value={t.progress} />
                  <span className="text-xs font-semibold" style={{minWidth:30}}>{t.progress}%</span>
                </div>
              </div>
              <Button variant="soft" size="sm" iconRight={<I.ArrowRight size={13}/>}>Continuar</Button>
            </div>
          ))}
        </Card>

        <Card style={{padding:0,overflow:'hidden',display:'flex',flexDirection:'column'}}>
          <div style={{height:80,background:'linear-gradient(135deg, oklch(0.42 0.20 295), oklch(0.35 0.16 260))',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',gap:10,overflow:'hidden',flexShrink:0}}>
            <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(to right, oklch(1 0 0 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.04) 1px, transparent 1px)',backgroundSize:'16px 16px'}}/>
            <div style={{position:'relative',color:'white',display:'flex',alignItems:'center',gap:8}}>
              <I.Code size={22}/>
              <div>
                <div style={{fontFamily:'var(--font-heading)',fontWeight:700,fontSize:15,letterSpacing:'-0.01em'}}>Laboratório</div>
                <div style={{fontSize:10.5,opacity:0.75}}>Aprenda com projetos reais</div>
              </div>
            </div>
          </div>
          <div style={{padding:14,flex:1,display:'flex',flexDirection:'column'}}>
            <div className="text-xs text-muted mb-2" style={{lineHeight:1.5}}>Pratique com projetos reais do mercado — passo a passo, com código guiado e orientação técnica.</div>
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>De onde você parou</div>
            <div className="row bordered mb-2" style={{padding:10}}>
              <div style={{width:32,height:32,borderRadius:6,background:'oklch(0.95 0.04 235)',color:'oklch(0.42 0.18 235)',display:'grid',placeItems:'center',flexShrink:0}}><I.Code size={14}/></div>
              <div style={{flex:1,minWidth:0}}>
                <div className="font-semibold text-xs truncate">E-commerce API — Node.js + PostgreSQL</div>
                <div className="meta text-xs mt-1"><span>Sessão 3 de 8</span><span>·</span><span>Intermediário</span></div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={25}/><span className="text-xs font-semibold" style={{minWidth:24}}>25%</span>
                </div>
              </div>
              <Button variant="soft" size="sm" iconRight={<I.ArrowRight size={12}/>}>Continuar</Button>
            </div>
            <div className="divider" style={{margin:'6px 0'}}/>
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Novos laboratórios</div>
            {[
              {title:'Dashboard Analytics — React + D3', sessions:6, color:295, stack:['React','D3.js'], time:'~6h'},
              {title:'Chat Real-time — WebSockets + Redis', sessions:5, color:155, stack:['Node.js','Redis'], time:'~5h'},
            ].map((lab,i) => (
              <div key={i} className="row bordered mb-2" style={{padding:10}}>
                <div style={{width:28,height:28,borderRadius:5,background:`oklch(0.95 0.04 ${lab.color})`,color:`oklch(0.42 0.18 ${lab.color})`,display:'grid',placeItems:'center',flexShrink:0}}><I.Code size={12}/></div>
                <div style={{flex:1,minWidth:0}}>
                  <div className="flex items-center gap-2"><span className="font-semibold text-xs truncate">{lab.title}</span><Chip variant="primary-solid" style={{fontSize:9,padding:'1px 5px'}}>Nova</Chip></div>
                  <div className="meta text-xs mt-1"><span>{lab.sessions} sessões</span><span>·</span><span><I.Clock />{lab.time}</span></div>
                  <div className="flex gap-1 mt-1" style={{flexWrap:'wrap'}}>{lab.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
                </div>
              </div>
            ))}
            <a className="card-link" style={{display:'flex',marginTop:'auto',paddingTop:6}} onClick={() => goto('m-trilhas')}>Ver todos os labs <I.ArrowRight size={12}/></a>
          </div>
        </Card>
      </div>

      <EventsCalendarSection goto={goto} />

      <Card className="mt-4" style={{padding:0,overflow:'hidden'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr'}}>
          <div style={{padding:18}}>
            <div className="card-header">
              <div className="card-title"><I.FileText /> Artigos da comunidade</div>
              <a className="card-link">Ver todos <I.ArrowRight size={12}/></a>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
              {[
                {author:'Ana Martins', color:3, title:'Como estruturar um projeto Node.js escalável', tags:['Node.js','Arquitetura'], likes:48, comments:12, when:'Há 3 horas', readTime:'6 min'},
                {author:'Rafael Oliveira', color:4, title:'React Server Components na prática: o que mudou', tags:['React','Next.js'], likes:92, comments:23, when:'Há 5 horas', readTime:'8 min'},
                {author:'Camila Lima', color:7, title:'Design Tokens: do Figma ao código em 5 passos', tags:['Design System','CSS'], likes:67, comments:15, when:'Há 1 dia', readTime:'5 min'},
                {author:'Pedro Costa', color:5, title:'Terraform 101: infraestrutura como código sem medo', tags:['DevOps','Terraform'], likes:35, comments:8, when:'Há 1 dia', readTime:'7 min'},
                {author:'Thiago Almeida', color:3, title:'TypeScript 5.5: 3 features que vão mudar seu código', tags:['TypeScript'], likes:124, comments:31, when:'Há 2 dias', readTime:'4 min'},
                {author:'Lucas Ferreira', color:1, title:'Performance Web: lazy loading além do básico', tags:['React','Performance'], likes:56, comments:9, when:'Há 3 dias', readTime:'6 min'},
              ].map((a,i) => (
                <div key={i} className="row bordered" style={{padding:12,flexDirection:'column',alignItems:'stretch',cursor:'pointer'}}>
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar name={a.author} color={a.color} size="sm"/>
                    <div style={{flex:1,minWidth:0}}>
                      <div className="font-semibold text-xs truncate">{a.author}</div>
                      <div className="text-xs text-subtle">{a.when}</div>
                    </div>
                    <span className="text-xs text-subtle">{a.readTime}</span>
                  </div>
                  <div className="font-semibold text-sm mb-2" style={{lineHeight:1.4}}>{a.title}</div>
                  <div className="flex gap-1 mb-2" style={{flexWrap:'wrap'}}>
                    {a.tags.map(t => <Chip key={t} variant="tech">{t}</Chip>)}
                  </div>
                  <div className="flex items-center gap-3 mt-auto">
                    <span className="text-xs text-muted flex items-center gap-1">❤️ {a.likes}</span>
                    <span className="text-xs text-muted flex items-center gap-1">💬 {a.comments}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function VagasMember({ goto }) {
  const [view, setView] = uS('todas');
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'240px 1fr',gap:20}}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Filtros</div>
            <a className="text-xs text-primary-c font-semibold" style={{cursor:'pointer'}}>Limpar</a>
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Localização</div>
            <div className="input-group" style={{position:'relative'}}>
              <I.MapPin />
              <input className="input" placeholder="Buscar por cidade ou estado..." defaultValue="São Paulo, SP" style={{paddingLeft:38,paddingRight:36}}/>
              <button style={{position:'absolute',right:6,top:'50%',transform:'translateY(-50%)',width:26,height:26,borderRadius:6,background:'var(--primary-soft)',color:'var(--primary-soft-fg)',display:'grid',placeItems:'center',border:'none',cursor:'pointer'}} title="Usar minha localização">
                <I.MapPin size={12}/>
              </button>
            </div>
            <div className="text-xs text-muted mt-1">📍 Usando sua localização: <strong>São Paulo, SP</strong></div>
          </div>

          {[
            { label: 'Modelo', opts: ['Remoto','Híbrido','Presencial'], checked:[0] },
            { label: 'Senioridade', opts: ['Júnior','Pleno','Sênior'], checked:[1] },
            { label: 'Contrato', opts: ['CLT','PJ','Estágio','Temporário'], checked:[] },
          ].map((f,i) => (
            <div key={i} className="mb-4">
              <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>{f.label}</div>
              {f.opts.map((o,j) => (
                <label key={j} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                  <input type="checkbox" defaultChecked={f.checked.includes(j)} style={{accentColor:'var(--primary)'}} />
                  {o}
                </label>
              ))}
            </div>
          ))}

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Início da contratação</div>
            {['Imediato','Próximo mês','A combinar','Banco de talentos'].map((o,j) => (
              <label key={j} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                <input type="checkbox" defaultChecked={j === 0} style={{accentColor:'var(--primary)'}} />
                {o}
              </label>
            ))}
          </div>

        </div>

        <div>
          <div className="flex gap-2 mb-4">
            <div className="input-group" style={{flex:1}}><I.Search /><input className="input" placeholder="Buscar vagas..."/></div>
            <Button variant="primary" icon={<I.Search size={14}/>}>Buscar</Button>
          </div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-muted">Mostrando <strong>{JOBS.length + 5}</strong> vagas que combinam com seu perfil</div>
            <div className="flex gap-2 items-center">
              <span className="text-xs text-subtle">Ordenar por:</span>
              <select className="select" style={{width:180,height:32,fontSize:12.5}}>
                <option>Mais recentes</option>
                <option>Maior salário</option>
                <option>Menor salário</option>
                <option>Contratação imediata</option>
                <option>Mais relevantes</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="text-xs text-subtle font-semibold" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Vagas patrocinadas</div>
              <Chip variant="warn">AD</Chip>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              {[
                {id:101,title:'Senior React Engineer',company:'Nubank',cColor:3,sal:'R$ 18k–25k',model:'Remoto',contract:'CLT',area:'Fintech',stack:['React','TypeScript','GraphQL'],desc:'Construir a próxima geração de produtos financeiros para milhões de brasileiros.',when:'Há 1 dia',inicio:'Imediato',verified:true,partner:true},
                {id:102,title:'Fullstack Developer Pleno',company:'iFood',cColor:6,sal:'R$ 10k–14k',model:'Híbrido',contract:'CLT',area:'Foodtech',stack:['React','Node.js','Kafka'],desc:'Time de logística — otimizar o sistema de entregas em tempo real.',when:'Há 2 dias',inicio:'Próximo mês',verified:true,partner:false},
                {id:103,title:'Mobile Developer Sênior',company:'PicPay',cColor:4,sal:'R$ 15k–20k',model:'Remoto',contract:'PJ',area:'Fintech',stack:['React Native','TypeScript','Firebase'],desc:'Liderar o desenvolvimento do app mobile com mais de 30M de usuários ativos.',when:'Há 3 dias',inicio:'Imediato',verified:true,partner:true},
                {id:104,title:'Backend Engineer Pleno',company:'Stone',cColor:2,sal:'R$ 9k–13k',model:'Remoto',contract:'CLT',area:'Fintech',stack:['Go','gRPC','PostgreSQL','Docker'],desc:'Desenvolvimento de microsserviços de alta performance para processamento de pagamentos.',when:'Há 12 horas',inicio:'A combinar',verified:true,partner:false},
                {id:105,title:'Data Engineer Júnior',company:'Agrofy',cColor:5,sal:'R$ 4.5k–6.5k',model:'Presencial',contract:'CLT',area:'Agro',stack:['Python','Spark','AWS','SQL'],desc:'Pipeline de dados para análise preditiva de safras e inteligência agrícola.',when:'Há 1 dia',inicio:'Imediato',verified:false,partner:false},
              ].map(j => (
                <Card key={j.id} style={{borderTop:'2px solid var(--warn)',cursor:'pointer'}} onClick={() => goto('m-vaga')}>
                  <div className="flex items-start gap-2 mb-2">
                    <Avatar name={j.company} color={j.cColor} size="md"/>
                    <div style={{flex:1,minWidth:0}}>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-sm">{j.company}</span>
                        {j.verified && <I.Verified size={14}/>}
                        {j.partner && <Chip variant="primary" style={{fontSize:9,padding:'1px 5px'}}>Parceira He4rt</Chip>}
                      </div>
                      <div className="text-xs text-muted">{j.area}</div>
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div className="font-semibold text-success text-sm">{j.sal}</div>
                      <div className="text-xs text-subtle">{j.when}</div>
                    </div>
                  </div>
                  <div className="font-semibold text-sm mb-1">{j.title}</div>
                  <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{j.desc}</div>
                  <div className="meta text-xs mb-2"><span><I.MapPin />{j.model}</span><span><I.FileText />{j.contract}</span><span><I.Clock />{j.inicio}</span></div>
                  <div className="flex gap-1" style={{flexWrap:'wrap'}}>{j.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
                </Card>
              ))}
            </div>
          </div>

          <div className="divider mb-3"/>
          <div className="text-xs text-subtle font-semibold mb-3" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Todas as vagas</div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {JOBS.map(j => (
            <Card key={j.id} style={{cursor:'pointer'}} onClick={() => goto('m-vaga')}>
              <div className="flex items-start gap-2 mb-2">
                <Avatar name={j.company} color={j.cColor} size="md"/>
                <div style={{flex:1,minWidth:0}}>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-sm">{j.company}</span>
                    {j.verified && <I.Verified size={14}/>}
                  </div>
                  <div className="text-xs text-muted">{j.area}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-semibold text-success text-sm">{j.sal}</div>
                  <div className="text-xs text-subtle">{j.when}</div>
                </div>
              </div>
              <div className="font-semibold text-sm mb-1">{j.title}</div>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{j.desc}</div>
              <div className="meta text-xs mb-2"><span><I.MapPin />{j.model}</span><span><I.FileText />{j.contract}</span><span><I.Clock />{j.inicio}</span><span><I.Users />{j.vagas} {j.vagas === 1 ? 'vaga' : 'vagas'}</span></div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1" style={{flexWrap:'wrap'}}>{j.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
                <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} title="Salvar vaga" onClick={(e) => e.stopPropagation()}/>
              </div>
            </Card>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VagaDetail({ goto }) {
  const j = JOBS[0];
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
        <div>
          <Card className="mb-4">
            <div className="flex gap-3 mb-3">
              <Avatar name={j.company} color={j.cColor} size="lg" />
              <div style={{flex:1}}>
                <div className="flex items-center gap-2"><span className="text-sm text-muted">{j.company}</span><span className="text-subtle">·</span><span className="text-sm text-muted">São Paulo, SP</span><MatchScore value={j.match}/></div>
                <h2 className="font-heading text-2xl mt-1">{j.title}</h2>
                <div className="font-heading font-semibold text-success mt-1" style={{fontSize:16}}>{j.sal}</div>
                <div className="meta mt-2">
                  <span><I.FileText />{j.contract}</span>
                  <span><I.MapPin />{j.model}</span>
                  <span><I.Users />{j.vagas} vagas</span>
                  <span><I.User />Pleno</span>
                  <span><I.Clock />{j.when}</span>
                </div>
                <div className="flex gap-1 mt-3" style={{flexWrap:'wrap'}}>
                  {j.stack.map(s => <Chip key={s} variant="primary">{s}</Chip>)}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="primary" icon={<I.Check size={14}/>}>Tenho interesse</Button>
                  <Button icon={<I.Share size={14}/>}>Compartilhar</Button>
                  <Button icon={<I.Bookmark size={14}/>} title="Salvar" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <div className="card-title mb-3"><I.FileText /> Descrição da vaga</div>
            <p className="text-sm text-muted" style={{lineHeight:1.6}}>Buscamos um <strong>Frontend Developer Pleno</strong> para integrar nosso time de produto. Você vai trabalhar com React, TypeScript e Next.js construindo interfaces performáticas e acessíveis que impactam mais de 500 mil usuários.</p>
            <div className="text-sm font-semibold mt-4 mb-2">Responsabilidades</div>
            <ul className="text-sm text-muted" style={{paddingLeft:18,lineHeight:1.8}}>
              <li>Desenvolver features novas e manter features existentes</li>
              <li>Colaborar diretamente com designers e time de backend</li>
              <li>Escrever testes automatizados (Jest + Testing Library)</li>
              <li>Participar das code reviews e decisões técnicas do time</li>
            </ul>
            <div className="text-sm font-semibold mt-4 mb-2">Requisitos</div>
            <ul className="text-sm text-muted" style={{paddingLeft:18,lineHeight:1.8}}>
              <li>3+ anos de experiência em desenvolvimento frontend</li>
              <li>Domínio de React, TypeScript e Next.js</li>
              <li>Experiência com testes automatizados</li>
              <li>Familiaridade com Design Systems é um diferencial</li>
            </ul>
          </Card>

          <Card>
            <div className="card-title mb-3"><I.Sparkles /> Benefícios</div>
            <div className="flex gap-2" style={{flexWrap:'wrap'}}>
              {['VR','Plano de Saúde','Home Office','Gympass','Day Off','Vale Transporte'].map(b => (
                <Chip key={b} variant="success">✓ {b}</Chip>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Avatar name={j.company} color={j.cColor} size="md" />
              <div style={{flex:1}}>
                <div className="font-semibold text-sm">{j.company}</div>
                <div className="text-xs text-muted">Empresa de tecnologia focada em produt…</div>
              </div>
            </div>
            <a className="card-link">Ver perfil da empresa <I.ArrowRight size={12}/></a>
          </Card>

          <Card>
            <div className="font-semibold mb-3">Vagas similares</div>
            {JOBS.slice(1).map(s => (
              <div key={s.id} className="row mb-1" style={{cursor:'pointer'}}>
                <div style={{flex:1,minWidth:0}}>
                  <div className="text-sm font-semibold truncate">{s.title}</div>
                  <div className="text-xs text-muted">{s.company}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-semibold text-success">{s.sal}</span>
                    <MatchScore value={s.match} />
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

function AppliedJobsTab({ APPLIED, STEPS }) {
  const [expanded, setExpanded] = uS(null);

  const STAGE_ACTIONS = {
    0: { label: 'Currículo em análise', desc: 'Seu currículo está sendo avaliado pelo recrutador. Você será notificado quando houver atualização.', actions: [] },
    1: { label: 'Conversa agendada', desc: 'Uma conversa foi agendada com o recrutador. Prepare-se!', actions: [
      { label: 'Confirmar presença', variant: 'primary', icon: <I.Check size={13}/> },
      { label: 'Reagendar', variant: 'secondary', icon: <I.Calendar size={13}/> },
      { label: 'Cancelar aplicação', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
    2: { label: 'Teste técnico', desc: 'Você recebeu um teste técnico. Envie sua solução dentro do prazo.', actions: [
      { label: 'Enviar teste', variant: 'primary', icon: <I.Send size={13}/> },
      { label: 'Tirar dúvidas', variant: 'secondary', icon: <I.Chat size={13}/> },
      { label: 'Desistir', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
    3: { label: 'Envio de documentação', desc: 'A empresa solicitou documentos para prosseguir. Envie os arquivos necessários.', actions: [
      { label: 'Enviar documentos', variant: 'primary', icon: <I.FileText size={13}/> },
      { label: 'Ver lista de documentos', variant: 'secondary', icon: <I.Eye size={13}/> },
    ]},
    4: { label: 'Proposta final', desc: 'Parabéns! Você recebeu uma proposta. Analise os detalhes e decida.', actions: [
      { label: 'Aceitar proposta', variant: 'primary', icon: <I.Check size={13}/> },
      { label: 'Negociar', variant: 'secondary', icon: <I.Chat size={13}/> },
      { label: 'Recusar', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
  };

  return (
    <div>
      {APPLIED.map(a => {
        const isOpen = expanded === a.id;
        const stage = STAGE_ACTIONS[a.currentStep] || STAGE_ACTIONS[0];
        return (
          <Card key={a.id} className="mb-4" style={{cursor:'pointer',border: isOpen ? '1.5px solid var(--primary)' : undefined}}>
            <div className="flex items-center gap-3 mb-4" onClick={() => setExpanded(isOpen ? null : a.id)}>
              <Avatar name={a.company} color={a.cColor} size="md"/>
              <div style={{flex:1}}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{a.title}</span>
                  <Chip variant="tech">{a.area}</Chip>
                </div>
                <div className="text-sm text-muted">{a.company} · {a.sal}</div>
              </div>
              <span className="text-xs text-subtle">{a.when}</span>
              <I.ChevronDown size={14} style={{color:'var(--fg-subtle)',transform: isOpen ? 'rotate(180deg)' : 'none',transition:'transform .2s'}}/>
            </div>

            <div style={{position:'relative',display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:16}}>
              <div style={{position:'absolute',top:12,left:'10%',right:'10%',height:3,background:'var(--border)',borderRadius:999,zIndex:0}}/>
              <div style={{position:'absolute',top:12,left:'10%',height:3,background:'var(--primary)',borderRadius:999,zIndex:1,width:`${Math.min(100, (a.currentStep / (STEPS.length - 1)) * 80)}%`,transition:'width .4s'}}/>
              {STEPS.map((step, i) => {
                const done = i < a.currentStep;
                const active = i === a.currentStep;
                return (
                  <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',width:`${100/STEPS.length}%`,position:'relative',zIndex:2}}>
                    <div style={{
                      width: active ? 26 : 22, height: active ? 26 : 22,
                      borderRadius:'50%',
                      background: done ? 'var(--primary)' : active ? 'var(--surface)' : 'var(--surface)',
                      border: active ? '3px solid var(--primary)' : done ? 'none' : '2px solid var(--border)',
                      display:'grid',placeItems:'center',
                      boxShadow: active ? '0 0 0 4px var(--primary-soft)' : 'none',
                    }}>
                      {done && <I.Check size={12} style={{color:'white'}}/>}
                      {active && <div style={{width:8,height:8,borderRadius:'50%',background:'var(--primary)'}}/>}
                    </div>
                    <div className={`text-xs mt-2 ${active ? 'font-semibold' : done ? 'text-muted' : 'text-subtle'}`} style={{textAlign:'center',lineHeight:1.3,maxWidth:90}}>
                      {step}
                    </div>
                  </div>
                );
              })}
            </div>

            {a.nextAction && (
              <div style={{padding:'10px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)',borderLeft:'3px solid var(--primary)',marginBottom: isOpen ? 14 : 0}}>
                <div className="text-xs font-semibold" style={{color:'var(--primary-soft-fg)'}}>Próximo passo</div>
                <div className="text-xs text-muted mt-1">{a.nextAction}</div>
                {a.nextDate && <div className="text-xs text-subtle mt-1">{a.nextDate}</div>}
              </div>
            )}

            {isOpen && (
              <div style={{borderTop:'1px solid var(--border)',paddingTop:14,marginTop:14}}>
                <div className="font-semibold text-sm mb-1">{stage.label}</div>
                <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>{stage.desc}</div>
                {stage.actions.length > 0 && (
                  <div className="flex gap-2">
                    {stage.actions.map((act,i) => (
                      <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
                    ))}
                  </div>
                )}
                {stage.actions.length === 0 && (
                  <div style={{padding:'10px 14px',background:'var(--info-soft)',borderRadius:'var(--r-md)'}}>
                    <div className="text-xs" style={{color:'var(--info-fg)'}}>⏳ Aguardando retorno do recrutador. Você será notificado por e-mail e na plataforma.</div>
                  </div>
                )}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function PropostasMember() {
  const [tab, setTab] = uS('propostas');
  const [selected, setSelected] = uS(0);
  const p = PROPOSALS[selected];

  const STEPS = ['Currículo em análise', 'Conversa agendada', 'Teste técnico', 'Envio de documentação', 'Proposta final'];

  const APPLIED = [
    { id: 1, title: 'Frontend Developer Pleno', company: 'Tech Karriere', cColor: 1, sal: 'R$ 6k–8.5k', when: 'Aplicou há 3 dias', currentStep: 1, area: 'SaaS', nextAction: 'Aguardando análise do recrutador', nextDate: 'Previsão: 2 dias úteis' },
    { id: 2, title: 'Fullstack Developer Pleno', company: 'DevHouse Studio', cColor: 3, sal: 'R$ 7k–9k', when: 'Aplicou há 5 dias', currentStep: 2, area: 'Consultoria', nextAction: 'Conversa agendada para Quinta, 10/04 às 14:00', nextDate: '' },
    { id: 3, title: 'React Native Developer', company: 'FabCode', cColor: 6, sal: 'R$ 5k–7k', when: 'Aplicou há 1 semana', currentStep: 3, area: 'Saúde', nextAction: 'Teste técnico enviado — prazo até 20/04', nextDate: '' },
  ];

  const SAVED = [
    { id: 1, title: 'Senior React Engineer', company: 'Nubank', cColor: 3, sal: 'R$ 18k–25k', model: 'Remoto', area: 'Fintech', when: 'Salva há 2 dias', contract: 'CLT', inicio: 'Imediato', desc: 'Construir a próxima geração de produtos financeiros para milhões de brasileiros.', stack: ['React','TypeScript','GraphQL'], verified: true },
    { id: 2, title: 'Mobile Developer Sênior', company: 'PicPay', cColor: 4, sal: 'R$ 15k–20k', model: 'Remoto', area: 'Fintech', when: 'Salva há 4 dias', contract: 'PJ', inicio: 'Próximo mês', desc: 'Liderar o desenvolvimento do app mobile com mais de 30M de usuários ativos.', stack: ['React Native','TypeScript','Firebase'], verified: true },
    { id: 3, title: 'Frontend Engineer Sênior', company: 'NexTech Solutions', cColor: 2, sal: 'R$ 13k–18k', model: 'Remoto', area: 'Fintech', when: 'Salva há 1 semana', contract: 'PJ', inicio: 'A combinar', desc: 'Liderar o time de frontend e definir a arquitetura do Design System interno.', stack: ['React','TypeScript','GraphQL'], verified: true },
    { id: 4, title: 'Tech Lead Backend', company: 'LogiMove', cColor: 4, sal: 'R$ 16k–22k', model: 'Híbrido', area: 'Logística', when: 'Salva há 1 semana', contract: 'PJ', inicio: 'Próximo mês', desc: 'Liderar time de 6 devs na construção de microsserviços para rastreamento em tempo real.', stack: ['Go','Kafka','Kubernetes'], verified: true },
  ];

  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}} className="mb-4">
        <div className="stat"><div className="stat-label">Propostas recebidas</div><div className="stat-value">6</div><div className="stat-sub">3 novas · 1 aceita</div></div>
        <div className="stat"><div className="stat-label">Vagas aplicadas</div><div className="stat-value">3</div><div className="stat-sub">1 em entrevista</div></div>
        <div className="stat"><div className="stat-label">Vagas salvas</div><div className="stat-value">4</div><div className="stat-sub">2 com contratação imediata</div></div>
        <div className="stat"><div className="stat-label">Taxa de resposta</div><div className="stat-value">2.4h</div><div className="stat-sub">mais rápido que 78% dos membros</div></div>
      </div>

      <Tabs active={tab} onChange={setTab} items={[
        {key:'propostas',label:'Propostas recebidas',count:3},
        {key:'aceitas',label:'Propostas aceitas',count:5},
        {key:'aplicadas',label:'Vagas aplicadas',count:3},
        {key:'salvas',label:'Vagas salvas',count:4},
        {key:'recusadas',label:'Propostas recusadas',count:3},
      ]}/>

      {tab === 'propostas' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:16,minHeight:500}}>
          <div>
            {PROPOSALS.map((pr,i) => (
              <div key={pr.id} onClick={() => setSelected(i)} style={{
                padding:'12px',borderRadius:'var(--r-md)',cursor:'pointer',marginBottom:6,
                border: selected === i ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                background: selected === i ? 'var(--primary-soft)' : 'var(--surface)',
              }}>
                <div className="flex items-center gap-2 mb-1">
                  <Avatar name={pr.company} color={pr.cColor} size="sm"/>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-xs truncate">{pr.company}</span>
                      <StatusChip status={pr.status}/>
                    </div>
                  </div>
                  <Chip variant={pr.type === 'convite' ? 'info' : 'primary'} style={{fontSize:9,padding:'1px 5px'}}>{pr.type === 'convite' ? '📞' : '📄'}</Chip>
                </div>
                <div className="text-xs font-medium truncate">{pr.role}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-success font-semibold">{pr.sal}</span>
                  <span className="text-xs text-subtle">·</span>
                  <span className="text-xs text-subtle">{pr.when}</span>
                </div>
                {pr.type !== 'convite' && <Button variant="soft" size="sm" className="mt-2 w-full" style={{justifyContent:'center'}} icon={<I.ArrowRight size={12}/>}>Abrir proposta</Button>}
                {pr.type === 'convite' && <Button variant="soft" size="sm" className="mt-2 w-full" style={{justifyContent:'center'}} icon={<I.Calendar size={12}/>}>Agendar conversa</Button>}
              </div>
            ))}
          </div>

          <Card style={{display:'flex',flexDirection:'column'}}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar name={p.company} color={p.cColor} size="lg"/>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-semibold text-lg">{p.company}</span>
                    <StatusChip status={p.status}/>
                    <Chip variant={p.type === 'convite' ? 'info' : 'primary'}>{p.type === 'convite' ? '📞 Convite p/ conversa' : '📄 Proposta direta'}</Chip>
                  </div>
                  <div className="text-sm text-muted">{p.type === 'convite' ? 'Consultoria de software' : 'Recrutador · Empresa de tecnologia'}</div>
                </div>
              </div>
              <span className="text-xs text-subtle">{p.when}</span>
            </div>
            <div className="divider" style={{margin:'0 0 14px'}}/>
            <div className="font-heading font-semibold text-lg mb-3">{p.role}</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:10}} className="mb-4">
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Salário</div><div className="font-heading font-bold text-success">{p.sal}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Contrato</div><div className="font-heading font-bold">{p.contract}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Modelo</div><div className="font-heading font-bold">{p.model}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Início</div><div className="font-heading font-bold">{p.inicio || 'Imediato'}</div></div>
            </div>
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Benefícios</div>
            <div className="flex gap-1 mb-4" style={{flexWrap:'wrap'}}>{p.benefits.map(b => <Chip key={b} variant="success">✓ {b}</Chip>)}</div>

            <div style={{padding:'12px 14px',background:'var(--success-soft)',borderRadius:'var(--r-md)',border:'1px solid var(--success)',marginBottom:14}}>
              <div className="flex items-center gap-2 mb-2">
                <I.Sparkles size={14} style={{color:'var(--success-fg)'}}/>
                <span className="font-semibold text-xs" style={{color:'var(--success-fg)'}}>Análise da proposta — baseada no seu perfil</span>
              </div>
              <div className="text-xs text-muted" style={{lineHeight:1.6}}>
                {(() => {
                  const salNum = parseInt(p.sal.replace(/\D/g,''));
                  const good = salNum >= 6000;
                  const bCount = p.benefits.length;
                  return good
                    ? `✅ Salário compatível com seu perfil (Pleno · 3 anos). ${bCount >= 4 ? '✅ Pacote de benefícios acima da média (' + bCount + ' benefícios).' : '⚠️ Poucos benefícios listados.'} ✅ Modelo ${p.model} está alinhado com suas preferências.`
                    : `⚠️ Salário abaixo da média para seu perfil. A média para Frontend Pleno é R$ 7.200. ${bCount >= 4 ? '✅ Benefícios compensam parcialmente.' : '⚠️ Poucos benefícios.'} Considere negociar.`;
                })()}
              </div>
            </div>

            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Mensagem do recrutador</div>
            <div style={{padding:'12px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)',borderLeft:'3px solid var(--primary)',fontSize:13,color:'var(--fg-muted)',fontStyle:'italic',lineHeight:1.6,marginBottom:16}}>"{p.msg}"</div>
            <div style={{marginTop:'auto',display:'flex',gap:8}}>
              {p.status === 'nova' && <><Button variant="primary" icon={<I.Check size={14}/>} style={{flex:1,justifyContent:'center'}}>Aceitar proposta</Button><Button icon={<I.Chat size={14}/>} style={{flex:1,justifyContent:'center'}}>Quero conversar antes</Button><Button variant="ghost" icon={<I.X size={14}/>}>Recusar</Button></>}
              {p.status === 'convite' && <><Button variant="primary" icon={<I.Calendar size={14}/>} style={{flex:1,justifyContent:'center'}}>Agendar conversa</Button><Button variant="ghost" icon={<I.X size={14}/>}>Recusar</Button></>}
            </div>
          </Card>
        </div>
      )}

      {tab === 'aplicadas' && (
        <AppliedJobsTab APPLIED={APPLIED} STEPS={STEPS} />
      )}

      {tab === 'salvas' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {SAVED.map(s => (
            <Card key={s.id}>
              <div className="flex items-start gap-2 mb-2">
                <Avatar name={s.company} color={s.cColor} size="md"/>
                <div style={{flex:1,minWidth:0}}>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-sm">{s.company}</span>
                    {s.verified && <I.Verified size={14}/>}
                  </div>
                  <div className="text-xs text-muted">{s.area}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-semibold text-success text-sm">{s.sal}</div>
                  <div className="text-xs text-subtle">{s.when}</div>
                </div>
              </div>
              <div className="font-semibold text-sm mb-1">{s.title}</div>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{s.desc}</div>
              <div className="meta text-xs mb-2"><span><I.MapPin />{s.model}</span><span><I.FileText />{s.contract}</span><span><I.Clock />{s.inicio}</span></div>
              <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>{s.stack.map(sk => <Chip key={sk} variant="tech">{sk}</Chip>)}</div>
              <div className="flex items-center justify-between">
                <Button variant="soft" size="sm" icon={<I.Check size={12}/>}>Aplicar agora</Button>
                <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} style={{color:'var(--primary-soft-fg)'}} title="Remover dos salvos"/>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'aceitas' && (
        <div>
          <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Propostas que você aceitou ou está em negociação. Acompanhe o andamento de cada uma.</div>
          {[
            { id: 20, company: 'Tech Karriere', cColor: 1, role: 'Frontend Developer Pleno', sal: 'R$ 6k–8.5k', contract: 'CLT', model: 'Remoto', stage: 'reading', stageLabel: 'Lendo a proposta', stageColor: 'info', stageDesc: 'Você recebeu a proposta formal. Leia com atenção os termos e benefícios.', actions: [{label:'Abrir proposta',variant:'primary',icon:<I.Eye size={13}/>},{label:'Aceitar termos',variant:'soft',icon:<I.Check size={13}/>},{label:'Enviar contraproposta',variant:'secondary',icon:<I.Edit size={13}/>},{label:'Recusar',variant:'ghost',icon:<I.X size={13}/>}] },
            { id: 21, company: 'NexTech Solutions', cColor: 2, role: 'React Developer — Produto', sal: 'R$ 10k–12k', contract: 'PJ', model: 'Remoto', stage: 'counter', stageLabel: 'Contraproposta enviada', stageColor: 'warn', stageDesc: 'Você enviou uma contraproposta de R$ 11.000. Aguardando retorno da empresa.', actions: [{label:'Ver contraproposta',variant:'secondary',icon:<I.Eye size={13}/>}] },
            { id: 22, company: 'FinanceCore', cColor: 2, role: 'QA Engineer Pleno', sal: 'R$ 8k–10k', contract: 'PJ', model: 'Remoto', stage: 'call_scheduled', stageLabel: 'Ligação marcada', stageColor: 'primary', stageDesc: 'Call agendada para Sexta, 18/04 às 10:00 — alinhamento final com o gestor.', actions: [{label:'Confirmar presença',variant:'primary',icon:<I.Check size={13}/>},{label:'Reagendar',variant:'secondary',icon:<I.Calendar size={13}/>}] },
            { id: 23, company: 'GreenEnergy', cColor: 3, role: 'Mobile Developer Pleno', sal: 'R$ 9k–11k', contract: 'CLT', model: 'Remoto', stage: 'call_done', stageLabel: 'Ligação realizada', stageColor: 'success', stageDesc: 'A conversa aconteceu em 14/04. A empresa está preparando a proposta formal com os termos discutidos.', actions: [{label:'Aguardando proposta formal',variant:'soft',icon:<I.Clock size={13}/>}] },
            { id: 24, company: 'DevHouse Studio', cColor: 3, role: 'Fullstack Developer Pleno', sal: 'R$ 7.5k–9k', contract: 'CLT', model: 'Híbrido', stage: 'final', stageLabel: 'Proposta final recebida', stageColor: 'success', stageDesc: 'A empresa enviou a proposta final: R$ 8.500 CLT + VR + Saúde + Home Office. Você precisa dar um retorno.', actions: [{label:'Abrir proposta',variant:'primary',icon:<I.Eye size={13}/>},{label:'Aceitar e iniciar onboarding',variant:'soft',icon:<I.Check size={13}/>},{label:'Negociar novamente',variant:'secondary',icon:<I.Chat size={13}/>},{label:'Recusar',variant:'ghost',icon:<I.X size={13}/>}] },
          ].map(a => {
            const cMap = {info:'var(--info)',warn:'var(--warn)',primary:'var(--primary)',success:'var(--success)'};
            const cSoftMap = {info:'var(--info-soft)',warn:'var(--warn-soft)',primary:'var(--primary-soft)',success:'var(--success-soft)'};
            const cFgMap = {info:'var(--info-fg)',warn:'var(--warn-fg)',primary:'var(--primary-soft-fg)',success:'var(--success-fg)'};
            return (
              <Card key={a.id} className="mb-3" style={{borderLeft:`3px solid ${cMap[a.stageColor]}`}}>
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={a.company} color={a.cColor} size="md"/>
                  <div style={{flex:1}}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{a.role}</span>
                      <Chip variant={a.stageColor}>{a.stageLabel}</Chip>
                    </div>
                    <div className="text-sm text-muted">{a.company} · {a.sal} · {a.contract} · {a.model}</div>
                  </div>
                </div>
                <div style={{padding:'10px 14px',background:cSoftMap[a.stageColor],borderRadius:'var(--r-md)',marginBottom:12}}>
                  <div className="text-xs" style={{color:cFgMap[a.stageColor],lineHeight:1.6}}>{a.stageDesc}</div>
                </div>
                <div className="flex gap-2">
                  {a.actions.map((act,i) => (
                    <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'recusadas' && (
        <div>
          <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Propostas que você recusou. Você pode reabrir o contato caso mude de ideia.</div>
          {[
            { id: 10, company: 'ByteForge', cColor: 5, role: 'Frontend Developer Júnior', sal: 'R$ 3.000 — R$ 4.500', contract: 'CLT', model: 'Presencial', when: 'Recusada há 2 semanas', reason: 'Salário abaixo da pretensão' },
            { id: 11, company: 'CodeFactory', cColor: 4, role: 'React Developer', sal: 'R$ 5.000 — R$ 7.000', contract: 'PJ', model: 'Remoto', when: 'Recusada há 1 mês', reason: 'Não aceitou PJ' },
            { id: 12, company: 'DataStream', cColor: 7, role: 'Fullstack Pleno', sal: 'R$ 6.500 — R$ 8.000', contract: 'CLT', model: 'Híbrido', when: 'Recusada há 1 mês', reason: 'Preferência por remoto' },
          ].map(r => (
            <Card key={r.id} className="mb-2" style={{opacity:0.6,borderLeft:'3px solid var(--border)'}}>
              <div className="flex items-center gap-3">
                <Avatar name={r.company} color={r.cColor} size="md"/>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm" style={{textDecoration:'line-through',textDecorationColor:'var(--fg-subtle)'}}>{r.role}</span>
                    <StatusChip status="recusada"/>
                  </div>
                  <div className="text-sm text-muted">{r.company} · {r.sal}</div>
                  <div className="meta text-xs mt-1"><span><I.FileText />{r.contract}</span><span><I.MapPin />{r.model}</span></div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="text-xs text-subtle mb-1">{r.when}</div>
                  <div className="text-xs text-muted" style={{fontStyle:'italic'}}>Motivo: {r.reason}</div>
                  <Button variant="ghost" size="sm" className="mt-1" style={{fontSize:11}}>Reabrir contato</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
function TrilhasMember() {
  const [tab, setTab] = uS('explorar');
  const [search, setSearch] = uS('');

  return (
    <div className="screen">
      <div style={{background:'linear-gradient(135deg, oklch(0.22 0.10 295), oklch(0.18 0.06 260))',borderRadius:'var(--r-lg)',padding:'32px 36px',marginBottom:20,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle at 80% 30%, oklch(0.35 0.16 295 / 0.4), transparent 50%), radial-gradient(circle at 20% 80%, oklch(0.30 0.12 235 / 0.3), transparent 50%)'}}/>
        <div style={{position:'relative'}}>
          <div className="font-heading font-bold text-2xl" style={{color:'white',marginBottom:6}}>Encontre sua próxima trilha</div>
          <div style={{color:'oklch(0.75 0.03 264)',fontSize:13,lineHeight:1.5,maxWidth:500,marginBottom:16}}>Aprenda na prática com trilhas criadas por membros da comunidade. Cada trilha concluída garante XP e evolução no ranking.</div>
          <div className="flex gap-2" style={{maxWidth:520}}>
            <div className="input-group" style={{flex:1}}><I.Search /><input className="input" placeholder="Buscar por nome, tecnologia ou autor..." value={search} onChange={e => setSearch(e.target.value)} style={{paddingLeft:38,background:'oklch(0.16 0.04 264)',border:'1px solid oklch(0.30 0.06 264)',color:'white'}}/></div>
            <Button variant="primary" icon={<I.Search size={14}/>}>Buscar</Button>
          </div>
        </div>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:14,padding:'10px 16px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r-lg)',marginBottom:16}}>
        <div className="flex items-center gap-2">
          <span style={{fontSize:16}}>🔥</span>
          <span className="font-heading font-bold" style={{color:'var(--primary-soft-fg)'}}>14 dias</span>
        </div>
        <div style={{width:1,height:20,background:'var(--border)'}}/>
        <div style={{display:'flex',gap:3}}>
          {Array.from({length:14}).map((_,i) => {
            const lv = [3,2,3,3,2,0,1,3,3,3,3,3,0,0][i];
            const bg = lv === 0 ? 'var(--border)' : lv === 1 ? 'var(--primary-soft)' : lv === 2 ? 'oklch(0.70 0.14 295)' : 'var(--primary)';
            return <div key={i} style={{width:14,height:14,borderRadius:3,background:bg}}/>;
          })}
        </div>
      </div>

      <div style={{display:'flex',alignItems:'center',gap:12,padding:'10px 16px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r-lg)',marginBottom:16}}>
        <div className="flex items-center gap-2"><I.Clock size={14} style={{color:'var(--fg-subtle)'}}/><span className="text-xs font-semibold">47h</span><span className="text-xs text-subtle">estudadas</span></div>
        <div style={{width:1,height:16,background:'var(--border)'}}/>
        <div className="flex items-center gap-2"><I.TrendUp size={14} style={{color:'var(--success-fg)'}}/><span className="text-xs font-semibold">12h</span><span className="text-xs text-subtle">esta semana</span></div>
        <div style={{width:1,height:16,background:'var(--border)'}}/>
        <div className="flex items-center gap-2"><I.Check size={14} style={{color:'var(--success-fg)'}}/><span className="text-xs font-semibold">4</span><span className="text-xs text-subtle">trilhas concluídas</span></div>
        <div style={{width:1,height:16,background:'var(--border)'}}/>
        <div className="flex items-center gap-2"><I.Book size={14} style={{color:'var(--primary-soft-fg)'}}/><span className="text-xs font-semibold">{TRACKS.length}</span><span className="text-xs text-subtle">em andamento</span></div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'220px 1fr',gap:20}}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Filtros</div>
            <a className="text-xs text-primary-c font-semibold" style={{cursor:'pointer'}}>Limpar</a>
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Categoria</div>
            {['Todas','Frontend','Backend','Mobile','DevOps','Design','Data','QA'].map((c,i) => (
              <label key={c} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                <input type="radio" name="cat" defaultChecked={i===0} style={{accentColor:'var(--primary)'}}/>{c}
              </label>
            ))}
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Nível</div>
            {['Iniciante','Intermediário','Avançado'].map((n,i) => (
              <label key={n} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                <input type="checkbox" defaultChecked={i<2} style={{accentColor:'var(--primary)'}}/>{n}
              </label>
            ))}
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Duração</div>
            {['Até 3h','3h – 6h','6h – 10h','10h+'].map((d,i) => (
              <label key={d} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                <input type="checkbox" style={{accentColor:'var(--primary)'}}/>{d}
              </label>
            ))}
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Status</div>
            <div className="flex flex-col" style={{display:'flex',flexDirection:'column',gap:4}}>
              {['Novas','Populares','Recém atualizadas'].map(s => (
                <label key={s} className="flex items-center gap-2" style={{cursor:'pointer',fontSize:13}}>
                  <input type="checkbox" style={{accentColor:'var(--primary)'}}/>{s}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <Tabs active={tab} onChange={setTab} items={[
              {key:'explorar',label:'Explorar',count:EXPLORE_TRACKS.length},
              {key:'andamento',label:'Em andamento',count:TRACKS.length},
              {key:'concluidas',label:'Concluídas',count:4},
            ]}/>
            <select className="select" style={{width:170,height:32,fontSize:12.5}}><option>Mais populares</option><option>Mais recentes</option><option>Maior XP</option><option>Menor duração</option></select>
          </div>

          {tab === 'explorar' && (
            <div>
              <Card className="mb-4" style={{padding:0,overflow:'hidden',background:'linear-gradient(135deg, oklch(0.48 0.20 295), oklch(0.38 0.16 260))',border:'none'}}>
                <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:0}}>
                  <div style={{padding:'24px 28px',position:'relative'}}>
                    <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle at 90% 20%, oklch(0.60 0.20 295 / 0.3), transparent 50%)'}}/>
                    <div style={{position:'relative'}}>
                      <div className="flex items-center gap-2 mb-2"><Chip variant="primary-solid">Nova trilha</Chip><Chip style={{background:'rgba(255,255,255,.15)',color:'white',border:'none'}}>Lançamento</Chip></div>
                      <div className="font-heading font-bold text-xl" style={{color:'white',marginBottom:6}}>{EXPLORE_TRACKS.find(t=>t.isNew)?.title || 'Design Tokens na Prática'}</div>
                      <div style={{color:'oklch(0.82 0.03 264)',fontSize:13,lineHeight:1.6,marginBottom:12,maxWidth:400}}>{EXPLORE_TRACKS.find(t=>t.isNew)?.desc || 'Aprenda a criar e gerenciar design tokens para manter consistência visual.'}</div>
                      <div className="flex items-center gap-3 mb-3">
                        <span style={{color:'oklch(0.75 0.03 264)',fontSize:12,display:'flex',alignItems:'center',gap:4}}><I.Book size={12}/>{EXPLORE_TRACKS.find(t=>t.isNew)?.modules || 5} módulos</span>
                        <span style={{color:'oklch(0.75 0.03 264)',fontSize:12,display:'flex',alignItems:'center',gap:4}}><I.Clock size={12}/>{EXPLORE_TRACKS.find(t=>t.isNew)?.duration || '~4h'}</span>
                        <span style={{color:'oklch(0.75 0.03 264)',fontSize:12,display:'flex',alignItems:'center',gap:4}}><I.Users size={12}/>{EXPLORE_TRACKS.find(t=>t.isNew)?.enrolled || 234} inscritos</span>
                      </div>
                      <Button variant="primary" icon={<I.ArrowRight size={14}/>}>Começar agora</Button>
                    </div>
                  </div>
                  <div style={{display:'grid',placeItems:'center',background:'oklch(0.40 0.18 295 / 0.3)'}}>
                    <div style={{textAlign:'center',color:'white'}}>
                      <I.Book size={48}/>
                      <div className="font-heading font-bold text-lg mt-2">+{EXPLORE_TRACKS.find(t=>t.isNew)?.xp || 300} XP</div>
                      <div style={{fontSize:11,opacity:0.7}}>ao concluir</div>
                    </div>
                  </div>
                </div>
              </Card>

              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              {EXPLORE_TRACKS.map(t => (
                <Card key={t.id} style={{padding:'16px 18px'}}>
                  <div className="flex items-start gap-3 mb-3">
                    <div style={{width:40,height:40,borderRadius:'var(--r-md)',background:`oklch(0.95 0.04 ${t.color})`,color:`oklch(0.45 0.18 ${t.color})`,display:'grid',placeItems:'center',flexShrink:0}}><I.Book size={18}/></div>
                    <div style={{flex:1,minWidth:0}}>
                      <div className="flex items-center justify-between">
                        <div className="font-heading font-semibold" style={{fontSize:15}}>{t.title}</div>
                        <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} style={{color:'var(--primary-soft-fg)'}} title="Salvar"/>
                      </div>
                      <div className="text-xs text-muted mt-1">{t.provider}</div>
                    </div>
                  </div>
                  <div className="meta text-xs mb-2"><span><I.Book />{t.modules} módulos</span><span><I.Clock />{t.duration}</span><span>+{t.xp} XP</span></div>
                  <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>{t.desc}</div>
                  <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>
                    <Chip variant="tech">{t.modules} módulos</Chip>
                    <Chip variant="tech">{t.duration}</Chip>
                    {t.isNew && <Chip variant="primary-solid">Nova</Chip>}
                  </div>
                  <div className="flex items-center justify-between" style={{borderTop:'1px solid var(--border)',paddingTop:10}}>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(s => <span key={s} style={{fontSize:12,color: s <= 4 ? 'oklch(0.75 0.15 85)' : 'var(--border-strong)'}}>●</span>)}
                      <span className="text-xs text-muted" style={{marginLeft:4}}>{t.enrolled} inscritos</span>
                    </div>
                    <Button size="sm" variant="primary" icon={<I.ArrowRight size={12}/>}>Iniciar trilha</Button>
                  </div>
                </Card>
              ))}
            </div>
            </div>
          )}

          {tab === 'andamento' && (
            <div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}} className="mb-4">
                <div className="stat"><div className="stat-label">Trilhas ativas</div><div className="stat-value">{TRACKS.length}</div><div className="stat-sub">em andamento</div></div>
                <div className="stat"><div className="stat-label">Horas esta semana</div><div className="stat-value">12h</div><div className="stat-sub flex items-center gap-1"><I.ArrowUp size={10} style={{color:'var(--success-fg)'}}/><span className="text-success">+3h vs semana passada</span></div></div>
                <div className="stat"><div className="stat-label">Próxima conquista</div><div className="stat-value">📚</div><div className="stat-sub">Complete 2 trilhas para "Estudante Dedicado"</div></div>
              </div>

              {TRACKS.map(t => (
                <Card key={t.id} className="mb-4" style={{padding:0,overflow:'hidden'}}>
                  <div style={{display:'grid',gridTemplateColumns:'200px 1fr'}}>
                    <div style={{background:`linear-gradient(135deg, oklch(0.50 0.18 ${t.color}), oklch(0.38 0.20 ${t.color}))`,padding:20,display:'flex',flexDirection:'column',justifyContent:'space-between',color:'white'}}>
                      <div>
                        <I.Book size={24}/>
                        <div className="font-heading font-bold mt-2" style={{fontSize:14,lineHeight:1.3}}>{t.title}</div>
                        <div className="text-xs mt-1" style={{opacity:0.7}}>{t.provider}</div>
                      </div>
                      <div>
                        <div style={{fontSize:28,fontFamily:'var(--font-heading)',fontWeight:700,lineHeight:1}}>{t.progress}%</div>
                        <div style={{fontSize:10,opacity:0.7,marginTop:2}}>concluído</div>
                      </div>
                    </div>
                    <div style={{padding:18}}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Chip variant="primary">+{t.xp} XP</Chip>
                          <span className="text-xs text-muted">{t.modules} módulos · {t.duration}</span>
                        </div>
                        <Button variant="ghost" size="sm" icon={<I.MoreH size={14}/>}/>
                      </div>

                      <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Progresso dos módulos</div>
                      <div style={{display:'grid',gridTemplateColumns:`repeat(${t.modules},1fr)`,gap:4,marginBottom:12}}>
                        {Array.from({length:t.modules}).map((_,i) => {
                          const done = i < Math.floor(t.modules * t.progress / 100);
                          const active = i === Math.floor(t.modules * t.progress / 100);
                          return (
                            <div key={i} style={{textAlign:'center'}}>
                              <div style={{height:8,borderRadius:999,background: done ? `oklch(0.50 0.18 ${t.color})` : active ? `oklch(0.75 0.10 ${t.color})` : 'var(--border)',marginBottom:4}}/>
                              <div className={`text-xs ${active ? 'font-semibold' : done ? 'text-muted' : 'text-subtle'}`} style={{fontSize:9}}>
                                {done ? '✓' : `M${i+1}`}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div style={{padding:'10px 12px',background:'var(--surface-2)',borderRadius:'var(--r-md)',borderLeft:`3px solid oklch(0.50 0.18 ${t.color})`,marginBottom:12}}>
                        <div className="text-xs font-semibold mb-1" style={{color:`oklch(0.45 0.18 ${t.color})`}}>Próxima aula</div>
                        <div className="text-sm font-semibold">{t.next}</div>
                        <div className="text-xs text-muted mt-1">Módulo {Math.floor(t.modules * t.progress / 100) + 1} de {t.modules}</div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="primary" size="sm" icon={<I.ArrowRight size={13}/>} style={{flex:1,justifyContent:'center'}}>Continuar de onde parou</Button>
                        <Button variant="secondary" size="sm" icon={<I.Book size={13}/>}>Ver módulos</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {tab === 'concluidas' && (
            <div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}} className="mb-4">
                <div className="stat"><div className="stat-label">Total concluídas</div><div className="stat-value">4</div><div className="stat-sub">trilhas finalizadas</div></div>
                <div className="stat"><div className="stat-label">XP conquistado</div><div className="stat-value text-success">1.000</div><div className="stat-sub">em trilhas concluídas</div></div>
                <div className="stat"><div className="stat-label">Tempo investido</div><div className="stat-value">16h</div><div className="stat-sub">de estudo acumulado</div></div>
              </div>

              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                {[
                  {title:'HTML & CSS Fundamentals',provider:'Ana Martins',modules:5,duration:'~3h',xp:200,when:'Mar 2026',color:50,nota:4.8,certificado:true},
                  {title:'JavaScript Essentials',provider:'Thiago Almeida',modules:8,duration:'~6h',xp:350,when:'Fev 2026',color:75,nota:4.5,certificado:true},
                  {title:'Introdução ao React',provider:'Rafael Oliveira',modules:6,duration:'~5h',xp:300,when:'Jan 2026',color:295,nota:4.9,certificado:true},
                  {title:'Git para Iniciantes',provider:'Pedro Costa',modules:4,duration:'~2h',xp:150,when:'Dez 2025',color:155,nota:4.2,certificado:false},
                ].map((t,i) => (
                  <Card key={i} style={{padding:0,overflow:'hidden'}}>
                    <div style={{height:8,background:`linear-gradient(90deg, var(--success), oklch(0.55 0.18 ${t.color}))`}}/>
                    <div style={{padding:16}}>
                      <div className="flex items-start gap-3 mb-3">
                        <div style={{width:42,height:42,borderRadius:'var(--r-md)',background:'var(--success)',display:'grid',placeItems:'center',flexShrink:0}}><I.Check size={18} style={{color:'white'}}/></div>
                        <div style={{flex:1}}>
                          <div className="font-heading font-semibold" style={{fontSize:14}}>{t.title}</div>
                          <div className="text-xs text-muted mt-1">{t.provider}</div>
                        </div>
                        <div style={{textAlign:'right'}}>
                          <div className="font-heading font-bold" style={{color:'var(--success-fg)'}}>+{t.xp} XP</div>
                          <div className="text-xs text-subtle">conquistado</div>
                        </div>
                      </div>

                      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:12}}>
                        <div style={{padding:'8px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
                          <div className="text-xs text-subtle">Módulos</div>
                          <div className="font-heading font-bold">{t.modules}/{t.modules}</div>
                        </div>
                        <div style={{padding:'8px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
                          <div className="text-xs text-subtle">Duração</div>
                          <div className="font-heading font-bold">{t.duration}</div>
                        </div>
                        <div style={{padding:'8px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
                          <div className="text-xs text-subtle">Nota</div>
                          <div className="font-heading font-bold" style={{color:'oklch(0.75 0.15 85)'}}>⭐ {t.nota}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-2">
                        <div className="flex gap-1" style={{flexWrap:'wrap'}}>
                          <Chip variant="success">✓ Concluída</Chip>
                          <Chip>{t.when}</Chip>
                        </div>
                      </div>

                      <div style={{display:'flex',gap:4,marginBottom:10}}>
                        {Array.from({length:t.modules}).map((_,j) => (
                          <div key={j} style={{flex:1,height:4,borderRadius:999,background:`oklch(0.55 0.18 ${t.color})`}}/>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {t.certificado && <Button variant="soft" size="sm" icon={<I.FileText size={12}/>} style={{flex:1,justifyContent:'center'}}>Ver certificado</Button>}
                        <Button variant="secondary" size="sm" icon={<I.ArrowRight size={12}/>} style={{flex:1,justifyContent:'center'}}>Revisar trilha</Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RankingScreen() {
  const [filter, setFilter] = uS('Geral');
  const rightRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = uS(600);
  const myRank = RANKING.find(r => r.isMe);
  const above = RANKING.find(r => r.pos === (myRank?.pos || 7) - 1);
  const below = RANKING.find(r => r.pos === (myRank?.pos || 7) + 1);

  useEffect(() => {
    const measure = () => {
      if (rightRef.current) {
        const h = rightRef.current.offsetHeight;
        const podium = 280;
        setListHeight(Math.max(400, h - podium));
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [filter]);

  return (
    <div className="screen">
      <Card className="mb-4" style={{padding:0,overflow:'hidden',background:'linear-gradient(135deg, oklch(0.22 0.10 295), oklch(0.18 0.08 260))'}}>
        <div style={{padding:'18px 22px',display:'grid',gridTemplateColumns:'1fr auto',gap:20,alignItems:'center',position:'relative'}}>
          <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(to right, oklch(1 0 0 / 0.03) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.03) 1px, transparent 1px)',backgroundSize:'20px 20px'}}/>
          <div style={{position:'relative'}}>
            <div className="flex items-center gap-2 mb-2">
              <Chip variant="warn">Temporada ativa</Chip>
              <span style={{color:'oklch(0.80 0.04 264)',fontSize:12}}>Temporada 4 · 2026</span>
            </div>
            <div className="font-heading font-bold text-xl" style={{color:'white',marginBottom:6}}>He4rt Championship — Abril / Junho</div>
            <div style={{color:'oklch(0.72 0.03 264)',fontSize:12.5,lineHeight:1.5}}>Compete, suba no ranking e conquiste badges exclusivas. Os 3 primeiros colocados ganham prêmios!</div>
            <div style={{display:'flex',gap:16,marginTop:14}}>
              {[
                {pos:'1º',icon:'🥇',badge:'Top 1 Global T4 2026',prize:'Badge exclusiva + destaque na comunidade',color:'oklch(0.75 0.15 85)'},
                {pos:'2º',icon:'🥈',badge:'Top 2 Global T4 2026',prize:'Badge exclusiva + visibilidade para recrutadores',color:'oklch(0.72 0.04 264)'},
                {pos:'3º',icon:'🥉',badge:'Top 3 Global T4 2026',prize:'Badge exclusiva + menção na newsletter',color:'oklch(0.62 0.12 50)'},
              ].map(p => (
                <div key={p.pos} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 12px',background:'oklch(0.16 0.06 264)',borderRadius:'var(--r-md)',border:`1px solid ${p.color}`}}>
                  <span style={{fontSize:22}}>{p.icon}</span>
                  <div>
                    <div style={{color:'white',fontSize:12,fontWeight:600}}>{p.pos} — {p.badge}</div>
                    <div style={{color:'oklch(0.65 0.03 264)',fontSize:10.5}}>{p.prize}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{position:'relative',textAlign:'center'}}>
            <div style={{color:'oklch(0.65 0.02 264)',fontSize:11,textTransform:'uppercase',letterSpacing:'.06em',fontWeight:600,marginBottom:10}}>Termina em</div>
            <div style={{display:'flex',gap:8}}>
              {[{v:'67',l:'dias'},{v:'14',l:'horas'},{v:'32',l:'min'}].map(t => (
                <div key={t.l} style={{textAlign:'center'}}>
                  <div style={{width:52,height:52,borderRadius:'var(--r-md)',background:'oklch(0.28 0.08 295)',display:'grid',placeItems:'center',fontFamily:'var(--font-heading)',fontWeight:700,fontSize:22,color:'white'}}>{t.v}</div>
                  <div style={{fontSize:10,color:'oklch(0.58 0.02 264)',marginTop:4}}>{t.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="flex gap-2 mb-4" style={{flexWrap:'wrap'}}>
        {['Geral','Frontend','Backend','Fullstack','Mobile','DevOps','Este mês','Esta semana'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'3fr 2fr',gap:16,alignItems:'start'}}>
        <div>
          <Card className="mb-4" style={{padding:0,overflow:'hidden',background:'linear-gradient(180deg, oklch(0.18 0.06 280), oklch(0.14 0.03 264))'}}>
            <div style={{padding:'24px 20px 0',display:'flex',justifyContent:'center',alignItems:'flex-end',gap:12}}>
              {[RANKING[1], RANKING[0], RANKING[2]].map((r,i) => {
                const size = [56, 72, 56][i];
                const ring = ['oklch(0.72 0.04 264)','oklch(0.80 0.16 85)','oklch(0.65 0.14 50)'][i];
                const medal = ['🥈','🥇','🥉'][i];
                const glow = ['oklch(0.72 0.04 264 / 0.2)','oklch(0.80 0.16 85 / 0.3)','oklch(0.65 0.14 50 / 0.2)'][i];
                const barH = [100, 140, 80][i];
                const barBg = ['linear-gradient(180deg, oklch(0.50 0.02 264), oklch(0.35 0.01 264))','linear-gradient(180deg, oklch(0.72 0.14 85), oklch(0.55 0.12 85))','linear-gradient(180deg, oklch(0.58 0.12 50), oklch(0.42 0.10 50))'][i];
                return (
                  <div key={r.pos} style={{display:'flex',flexDirection:'column',alignItems:'center',width: i===1 ? 160 : 130}}>
                    <div style={{position:'relative',marginBottom:8}}>
                      <div style={{width:size,height:size,borderRadius:'50%',border:`3px solid ${ring}`,boxShadow:`0 0 20px ${glow}`,overflow:'hidden',display:'grid',placeItems:'center',background:'var(--primary)',color:'white',fontWeight:700,fontSize: i===1 ? 22 : 16,fontFamily:'var(--font-heading)'}}>
                        {r.name.split(' ').map(s=>s[0]).join('')}
                      </div>
                      <div style={{position:'absolute',bottom:-4,left:'50%',transform:'translateX(-50%)',fontSize: i===1 ? 20 : 16}}>{medal}</div>
                    </div>
                    <div className="font-semibold text-sm" style={{color:'white',marginTop:4}}>{r.name}</div>
                    <div className="text-xs font-semibold" style={{color:ring}}>{r.xp.toLocaleString('pt-BR')} XP</div>
                    <div style={{width:'100%',height:barH,background:barBg,borderRadius:'8px 8px 0 0',marginTop:10,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-start',paddingTop:12}}>
                      <div style={{fontFamily:'var(--font-heading)',fontWeight:700,fontSize: i===1 ? 28 : 22,color:'white',opacity:0.9}}>#{r.pos}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{maxHeight:listHeight,overflowY:'auto'}}>
              {RANKING.slice(3).map(r => (
              <div key={r.pos} className="flex items-center gap-3" style={{padding:'12px 18px',borderBottom:'1px solid var(--border)',background: r.isMe ? 'var(--primary-soft)' : 'transparent'}}>
                <div className="font-heading font-bold text-lg text-muted" style={{minWidth:36}}>#{r.pos}</div>
                <Avatar name={r.name} color={r.color} />
                <div style={{flex:1}}>
                  <div className="font-semibold text-sm">{r.name} {r.isMe && <span className="text-xs text-primary-c font-semibold">(você)</span>}</div>
                  <div className="meta text-xs mt-0"><span>{r.articles} artigos</span><span>{r.trilhas} trilhas</span></div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-semibold text-primary-c">{r.xp.toLocaleString('pt-BR')} XP</div>
                  <div className={`text-xs ${r.trend > 0 ? 'text-success' : r.trend < 0 ? 'text-danger' : 'text-subtle'}`}>
                    {r.trend > 0 && <span>↑ {r.trend}</span>}
                    {r.trend < 0 && <span>↓ {Math.abs(r.trend)}</span>}
                    {r.trend === 0 && '—'}
                  </div>
                </div>
              </div>
            ))}
            </div>
            <div style={{padding:'10px 18px',borderTop:'1px solid var(--border)',textAlign:'center'}}>
              <span className="text-xs text-subtle">Top 100 membros · Atualizado há 1h</span>
            </div>
          </Card>
        </div>

        <div ref={rightRef}>
          <Card className="mb-4" style={{background:'linear-gradient(135deg, oklch(0.24 0.08 295), oklch(0.20 0.06 260))',border:'1px solid oklch(0.35 0.10 295)'}}>
            <div style={{textAlign:'center',color:'white'}}>
              <div style={{fontSize:14,opacity:0.7,marginBottom:4}}>Sua posição</div>
              <div className="font-heading font-bold" style={{fontSize:48,lineHeight:1}}>#{myRank?.pos || 7}</div>
              <div style={{fontSize:12,opacity:0.7,marginTop:6}}>de 1.243 membros</div>
              <div className="flex items-center justify-center gap-1 mt-2"><I.ArrowUp size={12} style={{color:'oklch(0.75 0.14 155)'}}/><span style={{fontSize:12,color:'oklch(0.75 0.14 155)',fontWeight:600}}>+2 posições esta semana</span></div>
            </div>
          </Card>

          <Card className="mb-4">
            <div className="card-title mb-3"><I.TrendUp /> Seu progresso</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}} className="mb-3">
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
                <div className="text-xs text-subtle">XP total</div>
                <div className="font-heading font-bold text-lg">{(myRank?.xp || 3410).toLocaleString('pt-BR')}</div>
              </div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
                <div className="text-xs text-subtle">XP esta semana</div>
                <div className="font-heading font-bold text-lg text-success">+210</div>
              </div>
            </div>
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Últimas 4 semanas</div>
            <div style={{display:'flex',alignItems:'flex-end',gap:4,height:60,marginBottom:8}}>
              {[120,85,190,210].map((v,i) => (
                <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
                  <div className="text-xs font-semibold" style={{color: i===3 ? 'var(--primary-soft-fg)' : 'var(--fg-muted)'}}>{v}</div>
                  <div style={{width:'100%',background: i===3 ? 'var(--primary)' : 'oklch(from var(--primary) l c h / 0.3)',borderRadius:'4px 4px 0 0',height:`${v/210*50}px`}}/>
                  <div className="text-xs text-subtle">S{i+1}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="mb-4">
            <div className="card-title mb-3"><I.Users /> Disputa de posição</div>
            <div style={{display:'flex',flexDirection:'column',gap:0}}>
              {above && (
                <div className="flex items-center gap-2" style={{padding:'10px 12px',background:'var(--surface-2)',borderRadius:'var(--r-md) var(--r-md) 0 0'}}>
                  <span className="text-xs text-subtle font-semibold">#{above.pos}</span>
                  <Avatar name={above.name} color={above.color} size="sm"/>
                  <div style={{flex:1}}><div className="font-semibold text-xs">{above.name}</div><div className="text-xs text-muted">{above.xp.toLocaleString('pt-BR')} XP</div></div>
                  <div className="text-xs text-danger font-semibold">+{above.xp - (myRank?.xp || 3410)} XP à frente</div>
                </div>
              )}
              <div className="flex items-center gap-2" style={{padding:'12px',background:'var(--primary-soft)',borderLeft:'3px solid var(--primary)'}}>
                <span className="font-heading font-bold text-sm" style={{color:'var(--primary-soft-fg)'}}>#{myRank?.pos || 7}</span>
                <Avatar name={ME.name} color={ME.color} size="sm"/>
                <div style={{flex:1}}><div className="font-semibold text-xs" style={{color:'var(--primary-soft-fg)'}}>Você</div><div className="text-xs" style={{opacity:0.7,color:'var(--primary-soft-fg)'}}>{(myRank?.xp || 3410).toLocaleString('pt-BR')} XP</div></div>
              </div>
              {below && (
                <div className="flex items-center gap-2" style={{padding:'10px 12px',background:'var(--surface-2)',borderRadius:'0 0 var(--r-md) var(--r-md)'}}>
                  <span className="text-xs text-subtle font-semibold">#{below.pos}</span>
                  <Avatar name={below.name} color={below.color} size="sm"/>
                  <div style={{flex:1}}><div className="font-semibold text-xs">{below.name}</div><div className="text-xs text-muted">{below.xp.toLocaleString('pt-BR')} XP</div></div>
                  <div className="text-xs text-success font-semibold">+{(myRank?.xp || 3410) - below.xp} XP atrás</div>
                </div>
              )}
            </div>
          </Card>

          <Card className="mb-4">
            <div className="card-title mb-3"><I.Sparkles /> Como subir no ranking</div>
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {[
                {action:'Publicar artigo no dev.to',xp:'+25–50 XP',icon:'📝',impact:'alto'},
                {action:'Completar módulo de trilha',xp:'+30–60 XP',icon:'📚',impact:'alto'},
                {action:'Participar de evento',xp:'+100–350 XP',icon:'🎪',impact:'muito alto'},
                {action:'Completar laboratório',xp:'+200–500 XP',icon:'🏗️',impact:'muito alto'},
                {action:'Ganhar competição',xp:'+200–500 XP',icon:'🏆',impact:'muito alto'},
                {action:'Atividade diária no Discord',xp:'+5–15 XP',icon:'💬',impact:'baixo'},
              ].map((a,i) => (
                <div key={i} className="flex items-center gap-3" style={{padding:'8px 10px',background:'var(--surface-2)',borderRadius:'var(--r-md)'}}>
                  <span style={{fontSize:18}}>{a.icon}</span>
                  <div style={{flex:1}}>
                    <div className="text-xs font-semibold">{a.action}</div>
                    <div className="text-xs text-subtle">Impacto: {a.impact}</div>
                  </div>
                  <Chip variant="primary">{a.xp}</Chip>
                </div>
              ))}
            </div>
          </Card>

          <Card style={{background:'var(--success-soft)',border:'1px solid var(--success)'}}>
            <div className="flex items-start gap-2">
              <I.TrendUp size={16} style={{color:'var(--success-fg)',marginTop:2}}/>
              <div>
                <div className="font-semibold text-xs mb-1" style={{color:'var(--success-fg)'}}>Projeção</div>
                <div className="text-xs text-muted" style={{lineHeight:1.6}}>
                  No seu ritmo atual (<strong>+210 XP/semana</strong>), você alcança o <strong>#6</strong> em ~1 semana e pode chegar ao <strong>Top 5</strong> em 3 semanas. Continue publicando artigos e participando de eventos!
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function LaboratorioScreen() {
  const [tab, setTab] = uS('todos');
  const LABS = [
    {id:1,title:'E-commerce API — Node.js + PostgreSQL',desc:'Construa uma API REST completa para e-commerce com autenticação, carrinho e pagamentos.',sessions:8,difficulty:'Intermediário',color:235,stack:['Node.js','Express','PostgreSQL','Prisma'],time:'~12h',enrolled:187,progress:25,started:true},
    {id:2,title:'Dashboard Analytics — React + D3',desc:'Crie um painel de métricas com gráficos interativos, filtros em tempo real e exportação de dados.',sessions:6,difficulty:'Avançado',color:295,stack:['React','D3.js','TypeScript'],time:'~8h',enrolled:134,progress:0,started:false,isNew:true},
    {id:3,title:'Chat Real-time — WebSockets + Redis',desc:'Sistema de chat em tempo real com salas, notificações push e histórico de mensagens.',sessions:5,difficulty:'Intermediário',color:155,stack:['Node.js','WebSocket','Redis'],time:'~6h',enrolled:98,progress:0,started:false,isNew:true},
    {id:4,title:'Auth System — JWT + OAuth2',desc:'Implemente autenticação completa com JWT, refresh tokens, OAuth2 (Google/GitHub) e 2FA.',sessions:4,difficulty:'Intermediário',color:50,stack:['Node.js','JWT','OAuth2','bcrypt'],time:'~5h',enrolled:210,progress:0,started:false},
    {id:5,title:'CI/CD Pipeline — GitHub Actions + Docker',desc:'Configure um pipeline completo de deploy automatizado com testes, build e deploy em staging/prod.',sessions:5,difficulty:'Avançado',color:200,stack:['Docker','GitHub Actions','AWS','Nginx'],time:'~7h',enrolled:76,progress:0,started:false,isNew:true},
    {id:6,title:'Design System — React + Storybook',desc:'Construa um Design System do zero com componentes reutilizáveis, tokens e documentação.',sessions:7,difficulty:'Intermediário',color:340,stack:['React','Storybook','Tailwind','TypeScript'],time:'~10h',enrolled:156,progress:0,started:false},
  ];

  return (
    <div className="screen">
      <div className="flex items-center gap-4 mb-4" style={{padding:'14px 18px',background:'var(--surface-2)',borderRadius:'var(--r-md)'}}>
        <div style={{textAlign:'center',minWidth:70}}>
          <div className="font-heading font-bold text-2xl" style={{color:'var(--primary-soft-fg)'}}>🏗️ 3</div>
          <div className="text-xs text-subtle">concluídos</div>
        </div>
        <div style={{flex:1}}>
          <div style={{display:'flex',gap:4}}>
            {[true,true,true,false,false,false].map((done,i) => (
              <div key={i} style={{flex:1,height:6,borderRadius:999,background: done ? 'var(--primary)' : 'var(--border)'}}/>
            ))}
          </div>
          <div className="text-xs text-muted mt-1">3 de 6 laboratórios concluídos</div>
        </div>
        <div style={{textAlign:'center',borderLeft:'1px solid var(--border)',paddingLeft:14}}>
          <div className="font-heading font-bold">1</div>
          <div className="text-xs text-subtle">em andamento</div>
        </div>
        <div style={{textAlign:'center',borderLeft:'1px solid var(--border)',paddingLeft:14}}>
          <div className="font-heading font-bold">47h</div>
          <div className="text-xs text-subtle">praticadas</div>
        </div>
      </div>

      <Tabs active={tab} onChange={setTab} items={[
        {key:'todos',label:'Todos',count:LABS.length},
        {key:'andamento',label:'Em andamento',count:1},
        {key:'novos',label:'Novos',count:3},
        {key:'concluidos',label:'Concluídos',count:3},
      ]}/>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        {LABS.filter(l => tab === 'todos' || (tab === 'andamento' && l.started) || (tab === 'novos' && l.isNew) || (tab === 'concluidos' && !l.started && !l.isNew)).map(l => (
          <Card key={l.id} style={{padding:0,overflow:'hidden'}}>
            <div style={{height:80,background:`linear-gradient(135deg, oklch(0.55 0.18 ${l.color}), oklch(0.40 0.20 ${l.color}))`,display:'grid',placeItems:'center',position:'relative'}}>
              <I.Code size={28} style={{color:'white'}}/>
              {l.isNew && <div style={{position:'absolute',top:8,right:8}}><Chip variant="primary-solid">Nova</Chip></div>}
              {l.started && <div style={{position:'absolute',top:8,right:8}}><Chip variant="success">Em andamento</Chip></div>}
            </div>
            <div style={{padding:14}}>
              <div className="font-semibold text-sm mb-1">{l.title}</div>
              <div className="text-xs text-muted mb-3" style={{lineHeight:1.5,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{l.desc}</div>
              <div className="meta text-xs mb-2"><span><I.Book />{l.sessions} sessões</span><span><I.Clock />{l.time}</span><span>{l.difficulty}</span></div>
              <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>{l.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
              {l.started && (
                <div className="mb-3">
                  <div className="flex items-center gap-2"><Progress value={l.progress}/><span className="text-xs font-semibold">{l.progress}%</span></div>
                </div>
              )}
              <div className="flex items-center justify-between">
                <Chip variant="primary">+{l.sessions * 50} XP</Chip>
                <Button variant={l.started ? 'primary' : 'soft'} size="sm" icon={l.started ? <I.ArrowRight size={12}/> : null}>
                  {l.started ? 'Continuar' : 'Iniciar'}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MonthlyInsights() {
  const [selMonth, setSelMonth] = uS(5);
  const monthsData = [
    {label:'Nov',views:320,likes:12,comments:3,articles:1},
    {label:'Dez',views:580,likes:28,comments:6,articles:1},
    {label:'Jan',views:740,likes:45,comments:9,articles:1},
    {label:'Fev',views:890,likes:67,comments:14,articles:1},
    {label:'Mar',views:1650,likes:110,comments:22,articles:1},
    {label:'Abr',views:2476,likes:89,comments:23,articles:0},
  ];
  const m = monthsData[selMonth];
  const prev = selMonth > 0 ? monthsData[selMonth - 1] : null;
  const diff = (cur, old) => {
    if (!old || old === 0) return {pct: '+100%', dir: 'up'};
    const p = Math.round(((cur - old) / old) * 100);
    return {pct: (p >= 0 ? '+' : '') + p + '%', dir: p >= 0 ? 'up' : 'down'};
  };

  return (
    <Card className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="card-title"><I.Calendar /> Detalhes por mês</div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" icon={<I.ChevronLeft size={14}/>} onClick={() => setSelMonth(i => Math.max(0, i-1))} disabled={selMonth === 0}/>
          <div className="font-semibold text-sm" style={{minWidth:60,textAlign:'center'}}>{m.label} 2026</div>
          <Button variant="ghost" size="sm" icon={<I.ChevronRight size={14}/>} onClick={() => setSelMonth(i => Math.min(monthsData.length-1, i+1))} disabled={selMonth === monthsData.length-1}/>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}}>
        {[
          {label:'Views',value:m.views.toLocaleString('pt-BR'),icon:<I.Eye size={14}/>,d:prev && diff(m.views,prev.views)},
          {label:'Curtidas',value:m.likes,icon:<I.Star size={14}/>,d:prev && diff(m.likes,prev.likes)},
          {label:'Comentários',value:m.comments,icon:<I.Chat size={14}/>,d:prev && diff(m.comments,prev.comments)},
          {label:'Artigos publicados',value:m.articles,icon:<I.FileText size={14}/>,d:null},
        ].map((s,i) => (
          <div key={i} style={{padding:'12px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)'}}>
            <div className="flex items-center gap-2 mb-1" style={{color:'var(--fg-subtle)'}}>{s.icon}<span className="text-xs font-semibold" style={{textTransform:'uppercase',letterSpacing:'.04em'}}>{s.label}</span></div>
            <div className="flex items-center gap-2">
              <div className="font-heading font-bold text-xl">{s.value}</div>
              {s.d && <span className={`text-xs font-semibold flex items-center gap-1 ${s.d.dir === 'up' ? 'text-success' : 'text-danger'}`}>{s.d.dir === 'up' ? <I.ArrowUp size={10}/> : <I.ArrowDown size={10}/>}{s.d.pct}</span>}
            </div>
            {prev && s.d && <div className="text-xs text-subtle mt-1">vs {prev.label}: {i===0 ? prev.views.toLocaleString('pt-BR') : i===1 ? prev.likes : prev.comments}</div>}
          </div>
        ))}
      </div>
    </Card>
  );
}

function ArtigosScreen() {
  const [tab, setTab] = uS('feed');
  const ARTICLES = [
    {id:1,author:'Ana Martins',color:3,role:'Backend Developer · Júnior',badges:['autor'],title:'Como estruturar um projeto Node.js escalável',tags:['Node.js','Arquitetura'],likes:48,comments:12,when:'Há 3 horas',readTime:'6 min',views:342,xp:25,preview:'Quando um projeto Node.js cresce, a estrutura inicial pode se tornar um gargalo. Neste artigo, compartilho os padrões que uso para manter o código organizado…'},
    {id:2,author:'Rafael Oliveira',color:4,role:'Fullstack Developer · Pleno',badges:['top10'],title:'React Server Components na prática: o que mudou',tags:['React','Next.js'],likes:92,comments:23,when:'Há 5 horas',readTime:'8 min',views:567,xp:30,preview:'RSCs mudaram fundamentalmente como pensamos em renderização no React. Depois de 3 meses usando em produção, aqui está o que aprendi sobre performance e DX…'},
    {id:3,author:'Camila Lima',color:7,role:'UX/UI Designer · Júnior',badges:['autor'],title:'Design Tokens: do Figma ao código em 5 passos',tags:['Design System','CSS'],likes:67,comments:15,when:'Há 1 dia',readTime:'5 min',views:289,xp:20,preview:'Design Tokens são a ponte entre design e código. Vou mostrar como extraí-los do Figma e implementei num projeto real com Tailwind e CSS custom properties…'},
    {id:4,author:'Pedro Costa',color:5,role:'DevOps Engineer · Pleno',badges:[],title:'Terraform 101: infraestrutura como código sem medo',tags:['DevOps','Terraform'],likes:35,comments:8,when:'Há 1 dia',readTime:'7 min',views:198,xp:25,preview:'Se você ainda provisiona infraestrutura manualmente, este artigo é para você. Vou guiar desde a instalação até o primeiro deploy automatizado na AWS…'},
    {id:5,author:'Thiago Almeida',color:3,role:'Frontend Developer · Sênior',badges:['top10','autor'],title:'TypeScript 5.5: 3 features que vão mudar seu código',tags:['TypeScript'],likes:124,comments:31,when:'Há 2 dias',readTime:'4 min',views:890,xp:20,preview:'A versão 5.5 trouxe inferência de predicados, expressões regulares tipadas e imports isolados. Veja exemplos práticos de cada feature e como começar a usar hoje…'},
    {id:6,author:'Lucas Ferreira',color:1,role:'Frontend Developer · Pleno',badges:['top10','autor'],title:'Performance Web: lazy loading além do básico',tags:['React','Performance'],likes:56,comments:9,when:'Há 3 dias',readTime:'6 min',views:412,xp:25,preview:'Todo mundo conhece React.lazy, mas existem técnicas avançadas como route-based splitting, prefetch on hover e intersection-based loading que fazem diferença real…'},
  ];
  const MY_ARTICLES = [
    {id:10,title:'Performance Web: lazy loading além do básico',status:'publicada',likes:56,comments:9,views:412,when:'Há 3 dias',xpEarned:75},
    {id:11,title:'Guia completo de Tailwind CSS v4: o que mudou',status:'publicada',likes:89,comments:18,views:634,when:'Há 1 semana',xpEarned:120},
    {id:12,title:'TypeScript 5.5: features que vão mudar seu código',status:'publicada',likes:124,comments:31,views:890,when:'Há 2 semanas',xpEarned:180},
    {id:13,title:'Hooks customizados reutilizáveis em React',status:'publicada',likes:34,comments:7,views:198,when:'Há 3 semanas',xpEarned:50},
    {id:14,title:'Node.js: estruturando projetos escaláveis',status:'publicada',likes:48,comments:12,views:342,when:'Há 1 mês',xpEarned:65},
  ];

  return (
    <div className="screen">
      <div className="flex items-center justify-between mb-4">
        <Tabs active={tab} onChange={setTab} items={[
          {key:'feed',label:'Feed da comunidade',count:ARTICLES.length},
          {key:'salvos',label:'Artigos salvos',count:2},
          {key:'meus',label:'Meus artigos',count:MY_ARTICLES.length},
        ]}/>
        <Button variant="primary" size="sm" icon={<I.Plus size={13}/>}>Publicar artigo na comunidade</Button>
      </div>

      {tab === 'feed' && (
        <div style={{maxWidth:680,margin:'0 auto'}}>
          {ARTICLES.map(a => (
            <Card key={a.id} className="mb-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={a.author} color={a.color} size="md"/>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{a.author}</span>
                    {a.badges.map(b => <StatusChip key={b} status={b}/>)}
                    <span className="text-xs text-subtle">·</span>
                    <span className="text-xs text-subtle">{a.when}</span>
                  </div>
                  <div className="text-xs text-muted">{a.role} · {a.readTime} de leitura</div>
                </div>
                <div className="flex items-center gap-1">
                  <span style={{fontSize:10,padding:'2px 6px',background:'var(--surface-2)',borderRadius:4,fontWeight:600,color:'var(--fg-muted)'}}>dev.to</span>
                  <Button variant="ghost" size="sm" icon={<I.MoreH size={14}/>}/>
                </div>
              </div>

              <div className="font-heading font-semibold text-lg mb-2" style={{lineHeight:1.3,cursor:'pointer'}}>{a.title}</div>
              <div className="text-sm text-muted mb-3" style={{lineHeight:1.6}}>{a.preview}</div>

              <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>
                {a.tags.map(t => <Chip key={t} variant="tech">{t}</Chip>)}
              </div>

              <div style={{borderTop:'1px solid var(--border)',paddingTop:10}} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-xs text-muted" style={{background:'none',border:'none',cursor:'pointer',padding:0,font:'inherit'}}>❤️ {a.likes}</button>
                  <button className="flex items-center gap-1 text-xs text-muted" style={{background:'none',border:'none',cursor:'pointer',padding:0,font:'inherit'}}>💬 {a.comments}</button>
                  <span className="flex items-center gap-1 text-xs text-subtle"><I.Eye size={11}/> {a.views}</span>
                  <Button variant="ghost" size="sm" icon={<I.Share size={12}/>}/>
                  <Button variant="ghost" size="sm" icon={<I.Bookmark size={12}/>} style={{color:'var(--primary-soft-fg)'}} title="Salvar artigo"/>
                </div>
                <div className="flex items-center gap-2">
                  <Chip variant="primary">+{a.xp} XP</Chip>
                  <Button variant="soft" size="sm" icon={<I.ArrowRight size={12}/>}>Ler artigo</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'salvos' && (
        <div style={{maxWidth:680,margin:'0 auto'}}>
          {[ARTICLES[1], ARTICLES[4]].map(a => (
            <Card key={a.id} className="mb-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={a.author} color={a.color} size="md"/>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{a.author}</span>
                    {a.badges.map(b => <StatusChip key={b} status={b}/>)}
                    <span className="text-xs text-subtle">·</span>
                    <span className="text-xs text-subtle">{a.when}</span>
                  </div>
                  <div className="text-xs text-muted">{a.role} · {a.readTime} de leitura</div>
                </div>
                <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} style={{color:'var(--primary-soft-fg)'}} title="Remover dos salvos"/>
              </div>
              <div className="font-heading font-semibold text-lg mb-2" style={{lineHeight:1.3}}>{a.title}</div>
              <div className="text-sm text-muted mb-3" style={{lineHeight:1.6}}>{a.preview}</div>
              <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>{a.tags.map(t => <Chip key={t} variant="tech">{t}</Chip>)}</div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted">❤️ {a.likes}</span>
                  <span className="text-xs text-muted">💬 {a.comments}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Chip variant="primary">+{a.xp} XP</Chip>
                  <Button variant="soft" size="sm" icon={<I.ArrowRight size={12}/>}>Ler artigo</Button>
                </div>
              </div>
            </Card>
          ))}
          {[ARTICLES[1], ARTICLES[4]].length === 0 && (
            <div className="empty" style={{padding:60}}>
              <I.Bookmark size={32} style={{color:'var(--fg-subtle)',margin:'0 auto 12px'}}/>
              <div className="font-semibold mb-1">Nenhum artigo salvo</div>
              <div className="text-xs text-muted">Salve artigos do feed para ler depois.</div>
            </div>
          )}
        </div>
      )}

      {tab === 'meus' && (
        <div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:12}} className="mb-4">
            {[
              {label:'Artigos',value:'5',sub:'publicados',trend:'+2',trendDir:'up'},
              {label:'Views totais',value:'6.656',sub:'acumulado geral',trend:'+32%',trendDir:'up'},
              {label:'Curtidas',value:'351',sub:'acumuladas',trend:'+18%',trendDir:'up'},
              {label:'Comentários',value:'77',sub:'recebidos',trend:'+5',trendDir:'up'},
              {label:'Via He4rt',value:'67%',sub:'4.4k de 6.6k',trend:'+4%',trendDir:'up'},
            ].map((s,i) => (
              <div key={i} className="stat">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="stat-sub">{s.sub}</span>
                  <span className={`text-xs font-semibold ${s.trendDir === 'up' ? 'text-success' : 'text-danger'}`} style={{display:'flex',alignItems:'center',gap:2}}>
                    {s.trendDir === 'up' ? <I.ArrowUp size={10}/> : <I.ArrowDown size={10}/>}{s.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}} className="mb-4">
            <Card>
              <div className="card-title mb-3"><I.TrendUp /> Views mensais</div>
              <div style={{display:'flex',alignItems:'flex-end',gap:6,height:160}}>
                {[
                  {label:'Nov',v:320},{label:'Dez',v:580},{label:'Jan',v:740},{label:'Fev',v:890},{label:'Mar',v:1650},{label:'Abr',v:2476,current:true},
                ].map((b,i) => (
                  <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
                    <div className="text-xs font-semibold" style={{color: b.current ? 'var(--primary-soft-fg)' : 'var(--fg-muted)'}}>{b.v >= 1000 ? (b.v/1000).toFixed(1)+'k' : b.v}</div>
                    <div style={{width:'100%',background: b.current ? 'var(--primary)' : 'oklch(from var(--primary) l c h / 0.35)',borderRadius:'6px 6px 0 0',height:`${Math.max(8, b.v / 2476 * 140)}px`,transition:'height .4s'}}/>
                    <div className={`text-xs ${b.current ? 'font-semibold' : 'text-subtle'}`}>{b.label}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div className="card-title mb-3"><I.Users /> Origem dos leitores</div>
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                {[
                  {label:'He4rt Hub',pct:67,color:'var(--primary)',count:'1.6k'},
                  {label:'dev.to direto',pct:21,color:'var(--info)',count:'520'},
                  {label:'Google',pct:8,color:'var(--success)',count:'198'},
                  {label:'Outros',pct:4,color:'var(--fg-subtle)',count:'98'},
                ].map((s,i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium">{s.label}</span>
                      <span className="text-xs font-semibold">{s.count} ({s.pct}%)</span>
                    </div>
                    <div style={{height:8,background:'var(--surface-2)',borderRadius:999,overflow:'hidden'}}>
                      <div style={{height:'100%',width:`${s.pct}%`,background:s.color,borderRadius:999}}/>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <MonthlyInsights />

          <Card className="mb-4">
            <div className="card-title mb-3"><I.Star /> Jornada de escritor</div>
            <div className="text-sm text-muted mb-4" style={{lineHeight:1.7}}>Escrever artigos técnicos é uma das formas mais eficazes de se destacar no mercado. <strong style={{color:'var(--fg)'}}>Recrutadores de 73% das empresas parceiras</strong> consultam artigos dos candidatos antes de enviar propostas. Membros com 5+ artigos publicados recebem <strong style={{color:'var(--fg)'}}>2.8x mais propostas</strong> e são contratados <strong style={{color:'var(--fg)'}}>40% mais rápido</strong>.</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}}>
              {[
                {icon:'✏️',name:'Primeiro Artigo',desc:'Publique seu 1º artigo',req:'1 artigo',done:true,xp:50},
                {icon:'📝',name:'Escritor Ativo',desc:'5 artigos com 50+ curtidas',req:'5 artigos',done:true,xp:150},
                {icon:'🔥',name:'Escritor Popular',desc:'3 artigos com 100+ curtidas',req:'1 de 3 artigos',done:false,progress:33,xp:300},
                {icon:'💜',name:'He4rt Writer',desc:'10 artigos + 5k views totais',req:'5 de 10 artigos · 2.4k/5k views',done:false,progress:45,xp:500},
              ].map((b,i) => (
                <div key={i} style={{padding:14,borderRadius:'var(--r-lg)',border: b.done ? '1.5px solid var(--success)' : '1px solid var(--border)',background: b.done ? 'var(--success-soft)' : 'var(--surface)',textAlign:'center',position:'relative',opacity: !b.done && b.progress === undefined ? 0.5 : 1}}>
                  <div style={{fontSize:28,marginBottom:6}}>{b.icon}</div>
                  <div className="font-semibold text-sm mb-1">{b.name}</div>
                  <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{b.desc}</div>
                  {b.done ? (
                    <Chip variant="success">✓ Conquistada · +{b.xp} XP</Chip>
                  ) : (
                    <div>
                      <div style={{height:6,background:'var(--surface-2)',borderRadius:999,overflow:'hidden',marginBottom:4}}>
                        <div style={{height:'100%',width:`${b.progress || 0}%`,background:'var(--primary)',borderRadius:999}}/>
                      </div>
                      <div className="text-xs text-subtle">{b.req}</div>
                      <div className="text-xs text-primary-c font-semibold mt-1">+{b.xp} XP ao desbloquear</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card className="mb-4" style={{background:'linear-gradient(135deg, oklch(0.24 0.08 235), oklch(0.20 0.06 260))',border:'1px solid oklch(0.35 0.10 235)'}}>
            <div className="flex items-start gap-3">
              <div style={{width:42,height:42,borderRadius:'50%',background:'oklch(0.35 0.12 235)',display:'grid',placeItems:'center',flexShrink:0}}><I.Sparkles size={18} style={{color:'oklch(0.80 0.12 235)'}}/></div>
              <div>
                <div className="font-heading font-semibold mb-1" style={{color:'oklch(0.90 0.06 235)'}}>Consultor de conteúdo</div>
                <div style={{color:'oklch(0.80 0.03 264)',fontSize:13,lineHeight:1.7}}>
                  🚀 <strong style={{color:'oklch(0.90 0.04 235)'}}>Seus artigos estão decolando!</strong> Com 2.4k views e 351 curtidas, você está no <strong>top 15%</strong> dos escritores da comunidade.
                </div>
                <div style={{color:'oklch(0.80 0.03 264)',fontSize:13,lineHeight:1.7,marginTop:6}}>
                  ⭐ O artigo <strong style={{color:'oklch(0.90 0.04 235)'}}>"TypeScript 5.5"</strong> é o seu maior hit — 890 views e 31 comentários! Ele gerou <strong>180 XP</strong> sozinho.
                </div>
                <div style={{color:'oklch(0.80 0.03 264)',fontSize:13,lineHeight:1.7,marginTop:6}}>
                  💡 <strong style={{color:'oklch(0.90 0.04 235)'}}>Próximo objetivo:</strong> Publique mais 2 artigos com 100+ curtidas para desbloquear a badge <strong>"Escritor Popular" 🔥</strong> e ganhar +300 XP. Artigos com exemplos de código geram 2.5x mais engajamento — aposte nisso!
                </div>
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="font-semibold">Seus artigos</div>
              <Chip>{MY_ARTICLES.length} publicados</Chip>
            </div>
            <div style={{padding:'6px 14px',background:'var(--primary-soft)',borderRadius:'var(--r-full)'}}>
              <span className="text-xs text-muted">XP total ganho com artigos: </span>
              <span className="font-heading font-bold" style={{color:'var(--primary-soft-fg)'}}>490 XP</span>
            </div>
          </div>
          {MY_ARTICLES.map(a => (
            <Card key={a.id} className="mb-3">
              <div className="flex items-center gap-3">
                <div style={{width:44,height:44,borderRadius:'var(--r-md)',background:'var(--primary-soft)',color:'var(--primary-soft-fg)',display:'grid',placeItems:'center',flexShrink:0,fontFamily:'var(--font-heading)',fontWeight:700,fontSize:14}}>+{a.xpEarned}</div>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{a.title}</span>
                    <StatusChip status={a.status}/>
                  </div>
                  <div className="meta text-xs mt-1">
                    <span>{a.when}</span>
                    <span>❤️ {a.likes}</span>
                    <span>💬 {a.comments}</span>
                    <span><I.Eye size={11}/> {a.views}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" icon={<I.TrendUp size={13}/>} title="Métricas"/>
                  <Button variant="ghost" size="sm" icon={<I.Edit size={13}/>} title="Editar"/>
                  <Button variant="ghost" size="sm" icon={<I.Share size={13}/>} title="Compartilhar"/>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function CompeticoesScreen() {
  const [tab, setTab] = uS('ativas');

  const COMPETITIONS = [
    {id:1,title:'Hackathon He4rt: Edição Open Source',desc:'Forme um time de até 4 pessoas e construa um projeto open source em 48h. Os melhores projetos ganham prêmios e destaque na comunidade.',type:'hackathon',status:'inscricoes',deadline:'01 Mai 2026',prize:'R$ 5.000 + mentoria',xp:500,participants:48,maxTeam:4,tags:['React','Node.js','Open Source'],daysLeft:14,difficulty:'Todos os níveis'},
    {id:2,title:'Desafio Frontend: Clone UI',desc:'Recrie uma interface famosa usando apenas HTML, CSS e JavaScript. Sem frameworks! Avaliação por design fidelity e clean code.',type:'desafio',status:'em_andamento',deadline:'25 Abr 2026',prize:'Badge exclusiva + 300 XP',xp:300,participants:127,maxTeam:1,tags:['HTML','CSS','JavaScript'],daysLeft:8,difficulty:'Júnior / Pleno'},
    {id:3,title:'Code Golf: Menor código possível',desc:'Resolva 5 problemas usando o menor número de caracteres. Linguagem livre. Criatividade e conhecimento profundo são essenciais.',type:'torneio',status:'em_andamento',deadline:'20 Abr 2026',prize:'Top 3 no ranking + 200 XP',xp:200,participants:89,maxTeam:1,tags:['Algoritmos','Lógica'],daysLeft:3,difficulty:'Pleno / Sênior'},
    {id:4,title:'Battle Royale: API Performance',desc:'Construa a API mais rápida para um caso de uso específico. Benchmark automatizado. Quem aguentar mais requests/segundo vence.',type:'torneio',status:'inscricoes',deadline:'10 Mai 2026',prize:'R$ 2.000 + Badge "Speed Demon"',xp:400,participants:32,maxTeam:2,tags:['Node.js','Go','Performance'],daysLeft:23,difficulty:'Pleno / Sênior'},
    {id:5,title:'Design System Challenge',desc:'Crie um mini Design System completo: tokens, 5 componentes, documentação e tema dark. Avaliação por qualidade e consistência.',type:'desafio',status:'inscricoes',deadline:'15 Mai 2026',prize:'Mentoria com designer sênior + 350 XP',xp:350,participants:56,maxTeam:1,tags:['Figma','React','Storybook'],daysLeft:28,difficulty:'Todos os níveis'},
  ];

  const PAST = [
    {id:10,title:'Hackathon He4rt: Edição 2025',result:'🥉 3º lugar',xpEarned:350,team:'Time Pixel',when:'Dez 2025'},
    {id:11,title:'Desafio Backend: API REST',result:'✅ Concluído (Top 20)',xpEarned:200,team:'Solo',when:'Nov 2025'},
    {id:12,title:'Code Golf: Edição Halloween',result:'🏆 1º lugar',xpEarned:250,team:'Solo',when:'Out 2025'},
  ];

  const typeColors = {hackathon:'var(--primary)',desafio:'var(--info)',torneio:'var(--warn)'};
  const typeLabels = {hackathon:'🏗️ Hackathon',desafio:'🎯 Desafio',torneio:'⚔️ Torneio'};

  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}} className="mb-4">
        <div className="stat"><div className="stat-label">Ativas agora</div><div className="stat-value">5</div><div className="stat-sub">2 em andamento · 3 inscrições abertas</div></div>
        <div className="stat"><div className="stat-label">Participações</div><div className="stat-value">6</div><div className="stat-sub">3 premiações conquistadas</div></div>
        <div className="stat"><div className="stat-label">XP em competições</div><div className="stat-value">800</div><div className="stat-sub">acumulado total</div></div>
        <div className="stat"><div className="stat-label">Melhor resultado</div><div className="stat-value">🏆 1º</div><div className="stat-sub">Code Golf Halloween</div></div>
      </div>

      <Tabs active={tab} onChange={setTab} items={[
        {key:'ativas',label:'Ativas',count:5},
        {key:'inscrito',label:'Minhas inscrições',count:2},
        {key:'historico',label:'Histórico',count:3},
      ]}/>

      {(tab === 'ativas' || tab === 'inscrito') && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          {COMPETITIONS.filter(c => tab === 'ativas' || [1,3].includes(c.id)).map(c => (
            <Card key={c.id} style={{padding:0,overflow:'hidden'}}>
              <div style={{height:6,background:typeColors[c.type]}}/>
              <div style={{padding:16}}>
                <div className="flex items-center gap-2 mb-2">
                  <Chip variant={c.type === 'hackathon' ? 'primary' : c.type === 'desafio' ? 'info' : 'warn'}>{typeLabels[c.type]}</Chip>
                  <Chip variant={c.status === 'em_andamento' ? 'success' : 'default'} dot>{c.status === 'em_andamento' ? 'Em andamento' : 'Inscrições abertas'}</Chip>
                  <span className="text-xs text-subtle" style={{marginLeft:'auto'}}>{c.difficulty}</span>
                </div>
                <div className="font-heading font-semibold text-sm mb-2">{c.title}</div>
                <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>{c.desc}</div>
                <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>{c.tags.map(t => <Chip key={t} variant="tech">{t}</Chip>)}</div>
                <div className="meta text-xs mb-3">
                  <span><I.Users /> {c.participants} participantes</span>
                  <span><I.Users /> Time: {c.maxTeam === 1 ? 'Solo' : 'até ' + c.maxTeam}</span>
                  <span><I.Calendar /> Até {c.deadline}</span>
                </div>
                <div className="flex items-center justify-between" style={{borderTop:'1px solid var(--border)',paddingTop:10}}>
                  <div className="flex items-center gap-2">
                    <Chip variant="primary">+{c.xp} XP</Chip>
                    <span className="text-xs text-muted">🏆 {c.prize}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-sm" style={{color: c.daysLeft <= 5 ? 'var(--danger-fg)' : 'var(--primary-soft-fg)'}}>{c.daysLeft}d</span>
                    <Button variant={c.status === 'em_andamento' ? 'primary' : 'soft'} size="sm" icon={c.status === 'em_andamento' ? <I.ArrowRight size={12}/> : <I.Check size={12}/>}>
                      {c.status === 'em_andamento' ? 'Acessar' : 'Inscrever-se'}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'historico' && (
        <div>
          {PAST.map(p => (
            <Card key={p.id} className="mb-3" style={{borderLeft:`3px solid ${p.result.includes('1º') ? 'var(--warn)' : p.result.includes('3º') ? 'var(--info)' : 'var(--success)'}`}}>
              <div className="flex items-center gap-3">
                <div style={{fontSize:28,lineHeight:1}}>{p.result.includes('1º') ? '🏆' : p.result.includes('3º') ? '🥉' : '✅'}</div>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{p.title}</span>
                    <Chip variant={p.result.includes('1º') ? 'warn' : p.result.includes('3º') ? 'info' : 'success'}>{p.result}</Chip>
                  </div>
                  <div className="meta text-xs">
                    <span>{p.when}</span>
                    <span>Time: {p.team}</span>
                  </div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-heading font-bold" style={{color:'var(--primary-soft-fg)'}}>+{p.xpEarned} XP</div>
                  <div className="text-xs text-subtle">conquistado</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function EventosScreen() {
  const [tab, setTab] = uS('proximos');
  const [monthIdx, setMonthIdx] = uS(0);
  const [selectedDay, setSelectedDay] = uS(null);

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
  const eventMap = {};
  m.events.forEach(e => { eventMap[e.d] = e; });
  const dayEvents = selectedDay && eventMap[selectedDay] ? [eventMap[selectedDay]] : [];

  const typeColors = {
    online: { bg: 'var(--info-soft)', fg: 'var(--info-fg)', dot: 'var(--info)', label: 'Online' },
    presencial: { bg: 'var(--success-soft)', fg: 'var(--success-fg)', dot: 'var(--success)', label: 'Presencial' },
    live: { bg: 'var(--warn-soft)', fg: 'var(--warn-fg)', dot: 'var(--warn)', label: 'Live / Podcast' },
  };

  const days = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const cells = [];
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
                  background: isSel ? 'var(--primary)' : ev ? tc.bg : 'transparent',
                  color: isSel ? 'white' : d ? (ev ? tc.fg : 'var(--fg-muted)') : 'transparent',
                  fontWeight: ev ? 600 : 400,fontSize:14,position:'relative',
                  border: isSel ? 'none' : ev ? `1px solid ${tc.dot}` : '1px solid transparent',
                  transition: 'all .15s',
                }}>
                  {d || '.'}
                  {ev && !isSel && <div style={{position:'absolute',bottom:3,left:'50%',transform:'translateX(-50%)',width:6,height:6,borderRadius:999,background:tc.dot,border:'2px solid var(--surface)'}}/>}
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
          const mMap = {'ABR':4,'MAI':5,'JUN':6};
          return (mMap[a.month]||0)*100+parseInt(a.day) - ((mMap[b.month]||0)*100+parseInt(b.day));
        }).map((e,idx) => {
          const mMap = {'ABR':4,'MAI':5,'JUN':6};
          const evDate = new Date(2026, (mMap[e.month]||4)-1, parseInt(e.day));
          const today = new Date(2026, 3, 17);
          const daysLeft = Math.max(0, Math.ceil((evDate - today) / 86400000));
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

const SKILL_AREAS = {
  'Frontend': ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Sass', 'Svelte', 'Redux', 'Webpack', 'Vite', 'Jest', 'Cypress', 'Storybook'],
  'Backend': ['Node.js', 'Python', 'Go', 'Java', 'C#', 'Ruby', 'PHP', 'Express', 'Fastify', 'NestJS', 'Django', 'FastAPI', 'Spring Boot', 'Laravel', 'GraphQL', 'gRPC'],
  'Mobile': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase', 'iOS', 'Android'],
  'DevOps': ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Linux', 'Nginx', 'Ansible'],
  'Data': ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch', 'Python', 'Power BI', 'Tableau', 'Spark', 'Kafka'],
  'QA': ['Jest', 'Cypress', 'Playwright', 'Selenium', 'Testing Library', 'Vitest', 'Postman', 'JMeter', 'BDD', 'TDD'],
  'Design': ['Figma', 'Design System', 'Prototyping', 'UX Research', 'UI Design', 'Adobe XD', 'Sketch', 'Framer', 'Motion Design'],
  'Security': ['OWASP', 'Pentest', 'OAuth2', 'JWT', 'SSL/TLS', 'WAF', 'SAST', 'DAST', 'SOC'],
  'Marketing': ['SEO', 'Google Analytics', 'Google Ads', 'Meta Ads', 'Email Marketing', 'Growth Hacking', 'CRO', 'HubSpot'],
};
const MY_SKILLS = ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'Jest'];
const MY_FEATURED = ['React', 'TypeScript', 'Next.js'];

function SkillsCard() {
  const [activeArea, setActiveArea] = uS('Frontend');
  const [selected, setSelected] = uS(new Set(MY_SKILLS));
  const [featured, setFeatured] = uS(new Set(MY_FEATURED));

  const toggleSkill = (s) => {
    setSelected(prev => {
      const n = new Set(prev);
      if (n.has(s)) { n.delete(s); setFeatured(f => { const nf = new Set(f); nf.delete(s); return nf; }); }
      else { n.add(s); setFeatured(f => { const nf = new Set(f); if (nf.size < 6) nf.add(s); return nf; }); }
      return n;
    });
  };
  const toggleFeatured = (s) => {
    if (!selected.has(s)) return;
    setFeatured(prev => { const n = new Set(prev); n.has(s) ? n.delete(s) : (n.size < 6 ? n.add(s) : n); return n; });
  };

  return (
    <Card className="mb-4">
      <div className="card-title mb-2"><I.Code /> Habilidades técnicas <Chip variant="primary">{selected.size} selecionadas</Chip></div>
      <div className="text-xs text-muted mb-4" style={{lineHeight:1.5}}>Escolha sua área principal e selecione as tecnologias que domina. Marque com ★ até 6 skills para destacar no perfil.</div>

      <div className="flex gap-1 mb-4" style={{flexWrap:'wrap'}}>
        {Object.keys(SKILL_AREAS).map(area => (
          <button key={area} className={`btn btn-sm ${activeArea === area ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveArea(area)}>
            {area}
          </button>
        ))}
      </div>

      <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Skills de {activeArea}</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6}}>
        {SKILL_AREAS[activeArea].map(s => {
          const isSel = selected.has(s);
          const isFeat = featured.has(s);
          return (
            <div key={s} onClick={() => toggleSkill(s)} style={{
              padding:'8px 10px', borderRadius:'var(--r-md)', cursor:'pointer',
              border: isSel ? '1.5px solid var(--primary)' : '1px solid var(--border)',
              background: isSel ? 'var(--primary-soft)' : 'var(--surface)',
              display:'flex', alignItems:'center', justifyContent:'space-between', gap:4,
            }}>
              <span className={`text-xs ${isSel ? 'font-semibold' : ''}`} style={{color: isSel ? 'var(--primary-soft-fg)' : 'var(--fg-muted)'}}>{s}</span>
              {isSel && (
                <button onClick={(e) => { e.stopPropagation(); toggleFeatured(s); }} style={{fontSize:16,color: isFeat ? 'var(--warn)' : 'var(--fg-subtle)',lineHeight:1}} title={isFeat ? 'Remover destaque' : 'Destacar no perfil'}>
                  {isFeat ? '★' : '☆'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {featured.size > 0 && (
        <div className="mt-4">
          <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>★ Destaques no perfil ({featured.size}/6)</div>
          <div className="flex gap-1" style={{flexWrap:'wrap'}}>
            {[...featured].map(s => <Chip key={s} variant="primary">★ {s}</Chip>)}
          </div>
        </div>
      )}

      <BadgesCard />
    </Card>
  );
}

function BadgesCard() {
  const ALL_BADGES = [
    { id: 1, icon: '🏆', name: '1º Hackathon He4rt 2026', type: 'conquista', when: 'Mar 2026', desc: 'Primeiro lugar no Hackathon Open Source' },
    { id: 2, icon: '⚡', name: 'React Performance Master', type: 'badge', when: 'Fev 2026', desc: 'Completou a trilha de Performance com nota máxima' },
    { id: 3, icon: '💙', name: 'TypeScript Expert', type: 'badge', when: 'Jan 2026', desc: 'Domínio comprovado em TypeScript avançado' },
    { id: 4, icon: '🔥', name: 'Top 10 Ranking', type: 'conquista', when: 'Dez 2025', desc: 'Alcançou o Top 10 do ranking geral da temporada' },
    { id: 5, icon: '📝', name: 'Autor Destaque', type: 'badge', when: 'Nov 2025', desc: '5+ artigos publicados com mais de 100 curtidas' },
    { id: 6, icon: '🎯', name: 'Desafio 30 dias', type: 'conquista', when: 'Out 2025', desc: 'Completou 30 dias consecutivos de atividade' },
    { id: 7, icon: '🤝', name: 'Mentor da Comunidade', type: 'badge', when: 'Set 2025', desc: 'Ajudou 10+ membros em sessões de mentoria' },
    { id: 8, icon: '🥇', name: 'Code Review Champion', type: 'conquista', when: 'Ago 2025', desc: 'Participou de 50+ code reviews na comunidade' },
  ];

  const [selectedIds, setSelectedIds] = uS(new Set([1, 2, 3, 4]));

  const toggle = (id) => {
    setSelectedIds(prev => {
      const n = new Set(prev);
      if (n.has(id)) { n.delete(id); }
      else if (n.size < 4) { n.add(id); }
      return n;
    });
  };

  return (
    <div className="mt-4" style={{borderTop:'1px solid var(--border)',paddingTop:16}}>
      <div className="flex items-center justify-between mb-2">
        <div className="card-title"><I.Star /> Badges e conquistas</div>
        <Chip variant="primary">{selectedIds.size}/4 no perfil</Chip>
      </div>
      <div className="text-xs text-muted mb-4" style={{lineHeight:1.5}}>Escolha até 4 badges ou conquistas para exibir no seu perfil público. Mostre aos recrutadores suas maiores realizações.</div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
        {ALL_BADGES.map(b => {
          const isSel = selectedIds.has(b.id);
          return (
            <div key={b.id} onClick={() => toggle(b.id)} style={{
              padding:'10px 12px', borderRadius:'var(--r-md)', cursor:'pointer',
              border: isSel ? '1.5px solid var(--primary)' : '1px solid var(--border)',
              background: isSel ? 'var(--primary-soft)' : 'var(--surface)',
              display:'flex', alignItems:'center', gap:10,
              opacity: !isSel && selectedIds.size >= 4 ? 0.5 : 1,
            }}>
              <div style={{fontSize:22,lineHeight:1}}>{b.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold ${isSel ? '' : ''}`} style={{color: isSel ? 'var(--primary-soft-fg)' : 'var(--fg)'}}>{b.name}</span>
                  <Chip variant={b.type === 'conquista' ? 'warn' : 'info'}>{b.type === 'conquista' ? '🏅 Conquista' : '🎖️ Badge'}</Chip>
                </div>
                <div className="text-xs text-muted mt-1">{b.desc}</div>
                <div className="text-xs text-subtle mt-1">{b.when}</div>
              </div>
              <div style={{width:20,height:20,borderRadius:4,border: isSel ? '2px solid var(--primary)' : '2px solid var(--border-strong)',background: isSel ? 'var(--primary)' : 'transparent',display:'grid',placeItems:'center',flexShrink:0}}>
                {isSel && <I.Check size={12} style={{color:'white'}}/>}
              </div>
            </div>
          );
        })}
      </div>

      {selectedIds.size > 0 && (
        <div className="mt-3">
          <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Exibindo no perfil</div>
          <div className="flex gap-2" style={{flexWrap:'wrap'}}>
            {ALL_BADGES.filter(b => selectedIds.has(b.id)).map(b => (
              <div key={b.id} className="flex items-center gap-2" style={{padding:'6px 10px',background:'var(--surface-2)',borderRadius:'var(--r-md)'}}>
                <span style={{fontSize:16}}>{b.icon}</span>
                <span className="text-xs font-semibold">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ExperienceCard() {
  const experiences = [
    { id: 1, company: 'Tech Karriere', role: 'Frontend Developer Pleno', period: 'Jan 2024 — Atual', duration: '1 ano e 3 meses', desc: 'Desenvolvimento de interfaces com React, TypeScript e Next.js. Responsável pelo Design System interno e otimização de performance. Reduzi o bundle size em 40% e implementei SSR em páginas críticas.', current: true },
    { id: 2, company: 'DevHouse Studio', role: 'Frontend Developer Júnior', period: 'Mar 2022 — Dez 2023', duration: '1 ano e 10 meses', desc: 'Atuei em projetos de consultoria para clientes variados. Foco em React, integração com APIs REST e desenvolvimento de dashboards analíticos.', current: false },
    { id: 3, company: 'Freelancer', role: 'Desenvolvedor Web', period: 'Jun 2021 — Fev 2022', duration: '9 meses', desc: 'Projetos freelance de landing pages, e-commerces e sistemas de gestão usando React, Node.js e Firebase.', current: false },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.Briefcase /> Experiência profissional</div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      {experiences.map((exp, i) => (
        <div key={exp.id} style={{padding:'12px 0',borderBottom: i < experiences.length - 1 ? '1px solid var(--border)' : 'none'}}>
          <div className="flex items-start gap-3">
            <div style={{width:36,height:36,borderRadius:8,background: exp.current ? 'var(--primary-soft)' : 'var(--surface-2)',color: exp.current ? 'var(--primary-soft-fg)' : 'var(--fg-subtle)',display:'grid',placeItems:'center',flexShrink:0,marginTop:2}}><I.Building size={16}/></div>
            <div style={{flex:1}}>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{exp.role}</span>
                {exp.current && <Chip variant="success" dot>Atual</Chip>}
              </div>
              <div className="text-xs text-muted mt-1">{exp.company}</div>
              <div className="meta text-xs mt-1">
                <span><I.Calendar size={11}/>{exp.period}</span>
                <span>·</span>
                <span>{exp.duration}</span>
              </div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>{exp.desc}</div>
            </div>
            <Button variant="ghost" size="sm" icon={<I.Edit size={13}/>}/>
          </div>
        </div>
      ))}
    </Card>
  );
}

function ProjectsCard() {
  const projects = [
    { id: 1, name: 'pixel-ui', desc: 'Design System open source com React + Tailwind. 1.2k stars no GitHub.', url: 'github.com/lucasferreira/pixel-ui', stars: 1200, lang: 'TypeScript' },
    { id: 2, name: 'devtools-dashboard', desc: 'Dashboard de métricas para desenvolvedores com gráficos em tempo real.', url: 'github.com/lucasferreira/devtools-dash', stars: 340, lang: 'TypeScript' },
    { id: 3, name: 'h4rt-cli', desc: 'CLI para scaffolding de projetos com templates da comunidade He4rt.', url: 'github.com/lucasferreira/h4rt-cli', stars: 89, lang: 'JavaScript' },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.Code /> Projetos do GitHub <Chip>{projects.length}/4</Chip></div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Destaque até 4 repositórios do GitHub que demonstrem suas habilidades. Recrutadores valorizam código público.</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
        {projects.map(p => (
          <div key={p.id} className="row bordered" style={{padding:12,flexDirection:'column',alignItems:'stretch'}}>
            <div className="flex items-center gap-2 mb-1">
              <div style={{width:24,height:24,borderRadius:5,background:'var(--surface-2)',display:'grid',placeItems:'center',flexShrink:0,fontSize:10,fontWeight:700,color:'var(--fg-muted)'}}>G</div>
              <span className="font-semibold text-xs">{p.name}</span>
              <span className="text-xs text-subtle" style={{marginLeft:'auto'}}>⭐ {p.stars >= 1000 ? (p.stars/1000).toFixed(1)+'k' : p.stars}</span>
            </div>
            <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{p.desc}</div>
            <div className="flex items-center justify-between">
              <Chip variant="tech">{p.lang}</Chip>
              <a className="text-xs text-primary-c" style={{cursor:'pointer'}}>{p.url}</a>
            </div>
          </div>
        ))}
        {projects.length < 4 && (
          <div style={{padding:12,border:'2px dashed var(--border)',borderRadius:'var(--r-md)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',minHeight:100}}>
            <div style={{textAlign:'center',color:'var(--fg-subtle)'}}>
              <I.Plus size={18}/>
              <div className="text-xs mt-1">Adicionar repositório</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

function CertificationsCard() {
  const certs = [
    { id: 1, title: 'Bacharelado em Ciência da Computação', issuer: 'Universidade de São Paulo (USP)', year: '2021', type: 'diploma', icon: '🎓' },
    { id: 2, title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024', type: 'certificacao', icon: '☁️' },
    { id: 3, title: 'Meta Front-End Developer Professional Certificate', issuer: 'Meta (Coursera)', year: '2023', type: 'certificacao', icon: '📜' },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.FileText /> Certificações e formação</div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Diplomas, certificações profissionais e cursos relevantes. Você pode anexar o comprovante em PDF ou imagem (JPG, PNG).</div>
      {certs.map((c, i) => (
        <div key={c.id} className="row bordered mb-2" style={{padding:12}}>
          <div style={{fontSize:22,lineHeight:1}}>{c.icon}</div>
          <div style={{flex:1}}>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs">{c.title}</span>
              <Chip variant={c.type === 'diploma' ? 'info' : 'primary'}>{c.type === 'diploma' ? '🎓 Diploma' : '📜 Certificação'}</Chip>
            </div>
            <div className="text-xs text-muted mt-1">{c.issuer} · {c.year}</div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" icon={<I.FileText size={13}/>} title="Anexar PDF"/>
            <Button variant="ghost" size="sm" icon={<I.Eye size={13}/>} title="Anexar imagem"/>
            <Button variant="ghost" size="sm" icon={<I.Edit size={13}/>} title="Editar"/>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm w-full mt-2" style={{justifyContent:'center'}}>
        <I.Plus size={13}/> Adicionar certificação ou formação
      </button>
    </Card>
  );
}

function ProfileScoreCard() {
  const checks = [
    { label: 'Nome e headline preenchidos', done: true },
    { label: 'Bio com pelo menos 100 caracteres', done: true },
    { label: 'Foto de perfil', done: false },
    { label: 'Imagem de capa', done: false },
    { label: 'LinkedIn preenchido', done: true },
    { label: 'GitHub preenchido', done: true },
    { label: 'Pelo menos 3 skills selecionadas', done: true },
    { label: 'Skills destacadas no perfil (★)', done: true },
    { label: 'Badges/conquistas selecionadas', done: true },
    { label: 'Disponibilidade configurada', done: true },
    { label: 'Pretensão salarial definida', done: true },
    { label: 'Instagram profissional', done: false },
  ];
  const done = checks.filter(c => c.done).length;
  const pct = Math.round((done / checks.length) * 100);
  const level = pct >= 90 ? 'perfeito' : pct >= 65 ? 'bom' : 'precisa melhorar';
  const color = pct >= 90 ? 'var(--success)' : pct >= 65 ? 'var(--warn)' : 'var(--danger)';
  const colorFg = pct >= 90 ? 'var(--success-fg)' : pct >= 65 ? 'var(--warn-fg)' : 'var(--danger-fg)';
  const colorSoft = pct >= 90 ? 'var(--success-soft)' : pct >= 65 ? 'var(--warn-soft)' : 'var(--danger-soft)';
  const tips = pct >= 90
    ? ['Excelente! Seu perfil está otimizado para atrair recrutadores.']
    : pct >= 65
    ? ['Adicione uma foto profissional — perfis com foto recebem 3x mais visualizações.', 'Uma imagem de capa personalizada diferencia seu perfil.']
    : ['Complete as informações básicas para aparecer nas buscas.', 'Adicione suas skills para matchear com vagas.', 'Uma foto profissional é essencial.'];

  return (
    <Card className="mt-3">
      <div className="flex items-center gap-3 mb-3">
        <div style={{width:48,height:48,borderRadius:'50%',background:colorSoft,display:'grid',placeItems:'center',flexShrink:0}}>
          <span className="font-heading font-bold" style={{color:colorFg,fontSize:16}}>{pct}%</span>
        </div>
        <div style={{flex:1}}>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">Força do perfil:</span>
            <span className="font-heading font-bold text-sm" style={{color:colorFg,textTransform:'capitalize'}}>{level}</span>
          </div>
          <div style={{height:6,background:'var(--surface-2)',borderRadius:999,overflow:'hidden',marginTop:6}}>
            <div style={{height:'100%',width:`${pct}%`,background:color,borderRadius:999,transition:'width .4s'}}/>
          </div>
        </div>
      </div>

      <div className="mb-3">
        {tips.map((t,i) => (
          <div key={i} className="flex items-start gap-2 mb-1">
            <span style={{color:colorFg,fontSize:12,marginTop:1}}>💡</span>
            <span className="text-xs text-muted" style={{lineHeight:1.5}}>{t}</span>
          </div>
        ))}
      </div>

      <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Checklist ({done}/{checks.length})</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:4}}>
        {checks.map((c,i) => (
          <div key={i} className="flex items-center gap-2" style={{padding:'4px 0'}}>
            <div style={{width:16,height:16,borderRadius:4,background: c.done ? 'var(--success)' : 'var(--surface-2)',border: c.done ? 'none' : '1.5px solid var(--border-strong)',display:'grid',placeItems:'center',flexShrink:0}}>
              {c.done && <I.Check size={10} style={{color:'white'}}/>}
            </div>
            <span className={`text-xs ${c.done ? 'text-muted' : 'font-medium'}`} style={{textDecoration: c.done ? 'line-through' : 'none', opacity: c.done ? 0.6 : 1}}>{c.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PerfilMember() {
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
        <div>
          <Card className="mb-4">
            <div className="card-title mb-4"><I.User /> Informações pessoais <Chip variant="success" style={{marginLeft:'auto'}}>Completo</Chip></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <div><label className="label">Nome completo</label><input className="input" defaultValue="Lucas Ferreira"/></div>
              <div><label className="label">Username</label><input className="input" defaultValue="@lucasferreira"/></div>
              <div><label className="label">Headline (cargo atual)</label><input className="input" defaultValue="Frontend Developer"/></div>
              <div><label className="label">Senioridade</label><select className="select" defaultValue="Pleno"><option>Júnior</option><option>Pleno</option><option>Sênior</option></select></div>
              <div><label className="label">Localização</label><input className="input" defaultValue="São Paulo, SP"/></div>
              <div><label className="label">Anos de experiência</label><input className="input" defaultValue="3"/></div>
            </div>
            <div className="mt-3"><label className="label">Bio</label><textarea className="textarea" defaultValue={ME.bio}/></div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <div className="flex items-center justify-between mb-2">
              <label className="label" style={{margin:0}}>Redes sociais <span className="text-subtle">(opcional)</span></label>
              <Chip variant="info">💡 Perfis com redes sociais recebem 2x mais visualizações</Chip>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}} className="mb-1">
              <div>
                <label className="label">LinkedIn</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'#0A66C2',color:'white',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>in</span>
                  <input className="input" placeholder="linkedin.com/in/seu-perfil" style={{paddingLeft:36}} defaultValue="linkedin.com/in/lucasferreira"/>
                </div>
              </div>
              <div>
                <label className="label">GitHub</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'var(--fg)',color:'var(--surface)',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>G</span>
                  <input className="input" placeholder="github.com/seu-user" style={{paddingLeft:36}} defaultValue="github.com/lucasferreira"/>
                </div>
              </div>
              <div>
                <label className="label">Instagram profissional</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)',color:'white',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>📷</span>
                  <input className="input" placeholder="@seu-usuario" style={{paddingLeft:36}}/>
                </div>
              </div>
            </div>
            <div className="text-xs text-muted mt-3" style={{lineHeight:1.5}}>Recrutadores verificam redes sociais para entender seu perfil profissional. Um LinkedIn atualizado e GitHub ativo demonstram comprometimento e transparência.</div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              <div>
                <label className="label">Foto de perfil</label>
                <div className="flex items-center gap-3">
                  <Avatar name={ME.name} color={ME.color} size="lg"/>
                  <div style={{flex:1}}>
                    <button className="btn btn-secondary btn-sm" style={{marginBottom:6}}><I.Edit size={12}/> Alterar foto</button>
                    <div className="text-xs text-muted" style={{lineHeight:1.4}}>Uma boa foto profissional aumenta em até <strong>3x</strong> as chances de recrutadores visualizarem seu perfil. Use uma imagem nítida, com fundo neutro.</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="label">Imagem de capa</label>
                <div style={{height:80,background:'var(--surface-2)',border:'2px dashed var(--border-strong)',borderRadius:'var(--r-md)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',marginBottom:6}}>
                  <div style={{textAlign:'center',color:'var(--fg-subtle)'}}>
                    <I.Plus size={18}/>
                    <div className="text-xs mt-1">Fazer upload da capa</div>
                  </div>
                </div>
                <div className="text-xs text-muted" style={{lineHeight:1.4}}>Recomendado: 1400×400px. A capa aparece no topo do seu perfil público.</div>
              </div>
            </div>
          </Card>

          <SkillsCard />

          <ExperienceCard />
          <ProjectsCard />
          <CertificationsCard />

          <Card>
            <div className="card-title mb-4"><I.Briefcase /> Disponibilidade e preferências <Chip variant="success" style={{marginLeft:'auto'}}>Completo</Chip></div>
            <div className="row bordered mb-4">
              <div style={{flex:1}}>
                <div className="font-semibold text-sm">Disponível para propostas</div>
                <div className="text-xs text-muted">Quando ativo, recrutadores verão um badge verde no seu perfil</div>
              </div>
              <div style={{width:42,height:24,background:'var(--primary)',borderRadius:999,position:'relative'}}>
                <div style={{position:'absolute',top:2,right:2,width:20,height:20,background:'white',borderRadius:999}}/>
              </div>
            </div>

            <div className="mb-4">
              <label className="label">Disponibilidade para início</label>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.5}}>Ajuda recrutadores a entender quando você pode começar em uma nova posição.</div>
              <div className="flex gap-2" style={{flexWrap:'wrap'}}>
                {['Imediato','1 semana','2 semanas','3 semanas','1 mês','2 meses','A combinar'].map((opt,i) => (
                  <button key={opt} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{opt}</button>
                ))}
              </div>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="mb-4">
              <div>
                <label className="label">Modelo de trabalho <span className="text-subtle">(selecione todos que aceita)</span></label>
                <div className="flex flex-col gap-2" style={{display:'flex',flexDirection:'column',gap:8}}>
                  {['Remoto','Presencial','Híbrido'].map((m,i) => (
                    <label key={m} className="flex items-center gap-2" style={{cursor:'pointer',fontSize:13,padding:'8px 12px',background: [0,2].includes(i) ? 'var(--primary-soft)' : 'var(--surface)',border: [0,2].includes(i) ? '1.5px solid var(--primary)' : '1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <input type="checkbox" defaultChecked={[0,2].includes(i)} style={{accentColor:'var(--primary)'}}/>
                      <span style={{flex:1}}>{m}</span>
                      <span className="text-xs text-subtle">{m === 'Remoto' ? '100% à distância' : m === 'Presencial' ? 'No escritório' : 'Parte remoto, parte presencial'}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Tipo de contrato <span className="text-subtle">(selecione todos que aceita)</span></label>
                <div className="flex flex-col gap-2" style={{display:'flex',flexDirection:'column',gap:8}}>
                  {[{n:'CLT',d:'Carteira assinada',c:true},{n:'PJ',d:'Pessoa jurídica',c:true},{n:'Estágio',d:'Contrato de estágio',c:false},{n:'Temporário',d:'Contrato por tempo determinado',c:false}].map(ct => (
                    <label key={ct.n} className="flex items-center gap-2" style={{cursor:'pointer',fontSize:13,padding:'8px 12px',background: ct.c ? 'var(--primary-soft)' : 'var(--surface)',border: ct.c ? '1.5px solid var(--primary)' : '1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <input type="checkbox" defaultChecked={ct.c} style={{accentColor:'var(--primary)'}}/>
                      <span style={{flex:1}}>{ct.n}</span>
                      <span className="text-xs text-subtle">{ct.d}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <label className="label">Pretensão salarial</label>
            <div className="flex gap-2 mb-3">
              {['Definir valores','Disposto a negociar','Manter oculto'].map((opt,i) => (
                <button key={opt} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{opt}</button>
              ))}
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mb-4">
              <div><label className="label">Pretensão mínima</label><input className="input" defaultValue="R$ 6.000"/></div>
              <div><label className="label">Pretensão máxima</label><input className="input" defaultValue="R$ 8.000"/></div>
            </div>

            <div style={{padding:'12px 14px',background:'var(--info-soft)',borderRadius:'var(--r-md)',border:'1px solid var(--info)'}}>
              <div className="flex items-center gap-2 mb-2">
                <I.TrendUp size={14} style={{color:'var(--info-fg)'}}/>
                <span className="font-semibold text-xs" style={{color:'var(--info-fg)'}}>Orientação salarial — baseada no seu perfil</span>
              </div>
              <div className="text-xs text-muted" style={{lineHeight:1.6}}>
                Com base no seu perfil (<strong>Frontend Developer · Pleno · 3 anos · React/TypeScript</strong>), a média salarial dos membros da plataforma com perfil semelhante é:
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginTop:10}}>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)'}}>
                  <div className="text-xs text-subtle">Mínimo</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 5.500</div>
                </div>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)',border:'1.5px solid var(--info)'}}>
                  <div className="text-xs text-subtle">Média</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 7.200</div>
                </div>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)'}}>
                  <div className="text-xs text-subtle">Máximo</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 9.800</div>
                </div>
              </div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>💡 Sua pretensão de <strong>R$ 6.000 — R$ 8.000</strong> está dentro da média. Perfis com pretensão alinhada ao mercado recebem <strong>40% mais propostas</strong>.</div>
            </div>
          </Card>
        </div>

        <div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{padding:'8px 14px',background:'var(--surface-2)',fontSize:11,color:'var(--fg-subtle)',fontWeight:600,textTransform:'uppercase',letterSpacing:'.05em',display:'flex',alignItems:'center',gap:5}}><I.Eye size={13}/> Preview — como recrutadores veem</div>
            <div className="banner-gradient" style={{borderRadius:0,height:80}}/>
            <div style={{padding:'0 16px 16px',marginTop:-30,position:'relative',zIndex:2}}>
              <Avatar name={ME.name} color={ME.color} size="lg" />
              <div className="font-heading font-semibold text-lg mt-2">{ME.name}</div>
              <div className="text-sm text-muted">{ME.role} · {ME.seniority} · {ME.years} anos</div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>{ME.bio.slice(0, 120)}…</div>
              <div className="flex gap-1 mt-3" style={{flexWrap:'wrap'}}>
                {ME.status.map(s => <StatusChip key={s} status={s}/>)}
              </div>
              <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                {ME.stack.slice(0,6).map(s => <Chip key={s} variant="tech">{s}</Chip>)}
              </div>
              <div className="divider" />
              <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,textAlign:'center'}}>
                <div><div className="font-heading font-bold">#{ME.ranking}</div><div className="text-xs text-subtle">Ranking</div></div>
                <div><div className="font-heading font-bold">{ME.articles}</div><div className="text-xs text-subtle">Artigos</div></div>
                <div><div className="font-heading font-bold">{ME.events}</div><div className="text-xs text-subtle">Eventos</div></div>
                <div><div className="font-heading font-bold">{ME.trilhasDone}</div><div className="text-xs text-subtle">Trilhas</div></div>
              </div>
            </div>
          </Card>

          <ProfileScoreCard />
        </div>
      </div>
    </div>
  );
}

export { HomeMember, VagasMember, VagaDetail, PropostasMember, TrilhasMember, RankingScreen, LaboratorioScreen, ArtigosScreen, CompeticoesScreen, EventosScreen, PerfilMember };
