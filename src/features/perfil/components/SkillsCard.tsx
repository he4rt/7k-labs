import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Card } from '../../../shared/ui/primitives';
import { BadgesCard } from './BadgesCard';

const SKILL_AREAS = {
  'Frontend': ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Sass', 'Svelte', 'Redux', 'Webpack', 'Vite', 'Jest', 'Cypress', 'Storybook'],
  'Backend': ['Node.js', 'Python', 'Go', 'Java', 'C#', 'Ruby', 'PHP', 'Express', 'Fastify', 'NestJS', 'Django', 'FastAPI', 'Spring Boot', 'Laravel', 'GraphQL', 'gRPC'],
  'Mobile': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase', 'iOS', 'Android'],
  'DevOps': ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Linux', 'Nginx', 'Ansible'],
  'Data': ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch', 'Python', 'Power BI', 'Tableau', 'Spark', 'Kafka'],
  'QA': ['Jest', 'Cypress', 'Playwright', 'Selenium', 'Testing Library', 'Vitest', 'Postman', 'JMeter', 'BDD', 'TDD'],
  'Design': ['Figma', 'Design System', 'Prototyping', 'UX Research', 'UI Design', 'Adobe XD', 'Sketch', 'Framer', 'Motion Design'],
  'Security': ['OWASP', 'Pentest', 'OAuth2', 'JWT', 'SSL/TLS', 'WAF', 'SAST', 'DAST', 'SOC'],
  'Marketing': ['SEO', 'Google Analytics', 'Google Ads', 'Meta Ads', 'Email Marketing', 'Growth Hacking', 'CRO', 'HubSpot'],
};
const MY_SKILLS = ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'Jest'];
const MY_FEATURED = ['React', 'TypeScript', 'Next.js'];

export function SkillsCard() {
  const [activeArea, setActiveArea] = uS('Frontend');
  const [selected, setSelected] = uS(new Set(MY_SKILLS));
  const [featured, setFeatured] = uS(new Set(MY_FEATURED));

  const toggleSkill = (s) => {
    setSelected(prev => {
      const n = new Set(prev);
      if (n.has(s)) { n.delete(s); setFeatured(f => { const nf = new Set(f); nf.delete(s); return nf; }); }
      else { n.add(s); setFeatured(f => { const nf = new Set(f); if (nf.size < 6) nf.add(s); return nf; }); }
      return n;
    });
  };
  const toggleFeatured = (s) => {
    if (!selected.has(s)) return;
    setFeatured(prev => { const n = new Set(prev); n.has(s) ? n.delete(s) : (n.size < 6 ? n.add(s) : n); return n; });
  };

  return (
    <Card className="mb-4">
      <div className="card-title mb-2"><I.Code /> Habilidades técnicas <Chip variant="primary">{selected.size} selecionadas</Chip></div>
      <div className="text-xs text-muted mb-4" style={{lineHeight:1.5}}>Escolha sua área principal e selecione as tecnologias que domina. Marque com ★ até 6 skills para destacar no perfil.</div>

      <div className="flex gap-1 mb-4" style={{flexWrap:'wrap'}}>
        {Object.keys(SKILL_AREAS).map(area => (
          <button key={area} className={`btn btn-sm ${activeArea === area ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveArea(area)}>
            {area}
          </button>
        ))}
      </div>

      <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Skills de {activeArea}</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6}}>
        {SKILL_AREAS[activeArea].map(s => {
          const isSel = selected.has(s);
          const isFeat = featured.has(s);
          return (
            <div key={s} onClick={() => toggleSkill(s)} style={{
              padding:'8px 10px', borderRadius:'var(--r-md)', cursor:'pointer',
              border: isSel ? '1.5px solid var(--primary)' : '1px solid var(--border)',
              background: isSel ? 'var(--primary-soft)' : 'var(--surface)',
              display:'flex', alignItems:'center', justifyContent:'space-between', gap:4,
            }}>
              <span className={`text-xs ${isSel ? 'font-semibold' : ''}`} style={{color: isSel ? 'var(--primary-soft-fg)' : 'var(--fg-muted)'}}>{s}</span>
              {isSel && (
                <button onClick={(e) => { e.stopPropagation(); toggleFeatured(s); }} style={{fontSize:16,color: isFeat ? 'var(--warn)' : 'var(--fg-subtle)',lineHeight:1}} title={isFeat ? 'Remover destaque' : 'Destacar no perfil'}>
                  {isFeat ? '★' : '☆'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {featured.size > 0 && (
        <div className="mt-4">
          <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>★ Destaques no perfil ({featured.size}/6)</div>
          <div className="flex gap-1" style={{flexWrap:'wrap'}}>
            {[...featured].map(s => <Chip key={s} variant="primary">★ {s}</Chip>)}
          </div>
        </div>
      )}

      <BadgesCard />
    </Card>
  );
}
