import { I } from '../../../shared/ui/icons';
import { Card } from '../../../shared/ui/primitives';

export function ProfileScoreCard() {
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
