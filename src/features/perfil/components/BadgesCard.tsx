import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip } from '../../../shared/ui/primitives';

export function BadgesCard() {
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
