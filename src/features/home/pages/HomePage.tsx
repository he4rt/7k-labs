import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, Progress, StatusChip } from '../../../shared/ui/primitives';
import { ME } from '../../../shared/types';
import { JOBS } from '../../vagas/data/jobs';
import { PROPOSALS } from '../../propostas/data/propostas';
import { TRACKS } from '../../trilhas/data/tracks';
import { EventsCalendarSection } from '../../eventos';

export function HomePage({ goto }: { goto: (key: string) => void }) {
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
