import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Avatar, Button, Card, Chip, StatusChip, Tabs } from '../../../shared/ui/primitives';
import { MonthlyInsights } from '../components/MonthlyInsights';
import { ARTICLES, MY_ARTICLES } from '../data/articles';

export function ArtigosPage() {
  const [tab, setTab] = uS('feed');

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
