import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Card, Button } from '../../../shared/ui/primitives';

export function MonthlyInsights() {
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

