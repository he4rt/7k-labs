import { useState as uS } from 'react';
import { I } from '../shared/ui/icons';
import { Chip, Avatar, Button, Card, Progress, MatchScore, StatusChip } from '../shared/ui/primitives';
import { ME } from '../shared/types';
import { JOBS } from '../features/vagas/data/jobs';
import { PROPOSALS } from '../features/propostas/data/propostas';
import { TRACKS } from '../features/trilhas/data/tracks';
import { EventsCalendarSection } from '../features/eventos';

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

export { HomeMember, VagasMember, VagaDetail };
