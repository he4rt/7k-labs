import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card } from '../../../shared/ui/primitives';

export function ProjectsCard() {
  const projects = [
    { id: 1, name: 'pixel-ui', desc: 'Design System open source com React + Tailwind. 1.2k stars no GitHub.', url: 'github.com/lucasferreira/pixel-ui', stars: 1200, lang: 'TypeScript' },
    { id: 2, name: 'devtools-dashboard', desc: 'Dashboard de métricas para desenvolvedores com gráficos em tempo real.', url: 'github.com/lucasferreira/devtools-dash', stars: 340, lang: 'TypeScript' },
    { id: 3, name: 'h4rt-cli', desc: 'CLI para scaffolding de projetos com templates da comunidade He4rt.', url: 'github.com/lucasferreira/h4rt-cli', stars: 89, lang: 'JavaScript' },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.Code /> Projetos do GitHub <Chip>{projects.length}/4</Chip></div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Destaque até 4 repositórios do GitHub que demonstrem suas habilidades. Recrutadores valorizam código público.</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
        {projects.map(p => (
          <div key={p.id} className="row bordered" style={{padding:12,flexDirection:'column',alignItems:'stretch'}}>
            <div className="flex items-center gap-2 mb-1">
              <div style={{width:24,height:24,borderRadius:5,background:'var(--surface-2)',display:'grid',placeItems:'center',flexShrink:0,fontSize:10,fontWeight:700,color:'var(--fg-muted)'}}>G</div>
              <span className="font-semibold text-xs">{p.name}</span>
              <span className="text-xs text-subtle" style={{marginLeft:'auto'}}>⭐ {p.stars >= 1000 ? (p.stars/1000).toFixed(1)+'k' : p.stars}</span>
            </div>
            <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{p.desc}</div>
            <div className="flex items-center justify-between">
              <Chip variant="tech">{p.lang}</Chip>
              <a className="text-xs text-primary-c" style={{cursor:'pointer'}}>{p.url}</a>
            </div>
          </div>
        ))}
        {projects.length < 4 && (
          <div style={{padding:12,border:'2px dashed var(--border)',borderRadius:'var(--r-md)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',minHeight:100}}>
            <div style={{textAlign:'center',color:'var(--fg-subtle)'}}>
              <I.Plus size={18}/>
              <div className="text-xs mt-1">Adicionar repositório</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
