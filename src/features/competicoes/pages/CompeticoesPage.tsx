import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card, Tabs } from '../../../shared/ui/primitives';
import { COMPETITIONS, PAST } from '../data/competitions';

const typeColors = {hackathon:'var(--primary)',desafio:'var(--info)',torneio:'var(--warn)'};
const typeLabels = {hackathon:'🏗️ Hackathon',desafio:'🎯 Desafio',torneio:'⚔️ Torneio'};

export function CompeticoesPage() {
  const [tab, setTab] = uS('ativas');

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
