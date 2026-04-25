import { useState as uS, useRef, useEffect } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Card, Progress } from '../../../shared/ui/primitives';
import { ME } from '../../../shared/types';
import { RANKING } from '../data/ranking';

export function RankingPage() {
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
