import { useState } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card, Tabs } from '../../../shared/ui/primitives';
import { TRACKS, EXPLORE_TRACKS } from '../data/tracks';

export function TrilhasPage() {
  const [tab, setTab] = useState('explorar');
  const [search, setSearch] = useState('');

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
