import { useState } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card, Progress, Tabs } from '../../../shared/ui/primitives';
import { LABS } from '../data/labs';

export function LabPage() {
  const [tab, setTab] = useState('todos');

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
