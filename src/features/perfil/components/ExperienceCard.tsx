import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card } from '../../../shared/ui/primitives';

export function ExperienceCard() {
  const experiences = [
    { id: 1, company: 'Tech Karriere', role: 'Frontend Developer Pleno', period: 'Jan 2024 — Atual', duration: '1 ano e 3 meses', desc: 'Desenvolvimento de interfaces com React, TypeScript e Next.js. Responsável pelo Design System interno e otimização de performance. Reduzi o bundle size em 40% e implementei SSR em páginas críticas.', current: true },
    { id: 2, company: 'DevHouse Studio', role: 'Frontend Developer Júnior', period: 'Mar 2022 — Dez 2023', duration: '1 ano e 10 meses', desc: 'Atuei em projetos de consultoria para clientes variados. Foco em React, integração com APIs REST e desenvolvimento de dashboards analíticos.', current: false },
    { id: 3, company: 'Freelancer', role: 'Desenvolvedor Web', period: 'Jun 2021 — Fev 2022', duration: '9 meses', desc: 'Projetos freelance de landing pages, e-commerces e sistemas de gestão usando React, Node.js e Firebase.', current: false },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.Briefcase /> Experiência profissional</div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      {experiences.map((exp, i) => (
        <div key={exp.id} style={{padding:'12px 0',borderBottom: i < experiences.length - 1 ? '1px solid var(--border)' : 'none'}}>
          <div className="flex items-start gap-3">
            <div style={{width:36,height:36,borderRadius:8,background: exp.current ? 'var(--primary-soft)' : 'var(--surface-2)',color: exp.current ? 'var(--primary-soft-fg)' : 'var(--fg-subtle)',display:'grid',placeItems:'center',flexShrink:0,marginTop:2}}><I.Building size={16}/></div>
            <div style={{flex:1}}>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{exp.role}</span>
                {exp.current && <Chip variant="success" dot>Atual</Chip>}
              </div>
              <div className="text-xs text-muted mt-1">{exp.company}</div>
              <div className="meta text-xs mt-1">
                <span><I.Calendar size={11}/>{exp.period}</span>
                <span>·</span>
                <span>{exp.duration}</span>
              </div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>{exp.desc}</div>
            </div>
            <Button variant="ghost" size="sm" icon={<I.Edit size={13}/>}/>
          </div>
        </div>
      ))}
    </Card>
  );
}
