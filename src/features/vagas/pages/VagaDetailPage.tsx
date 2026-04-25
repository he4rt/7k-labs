import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, MatchScore } from '../../../shared/ui/primitives';
import { JOBS } from '../data/jobs';

export function VagaDetailPage({ goto: _goto }: { goto: (k: string) => void }) {
  const j = JOBS[0];
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
        <div>
          <Card className="mb-4">
            <div className="flex gap-3 mb-3">
              <Avatar name={j.company} color={j.cColor} size="lg" />
              <div style={{flex:1}}>
                <div className="flex items-center gap-2"><span className="text-sm text-muted">{j.company}</span><span className="text-subtle">·</span><span className="text-sm text-muted">São Paulo, SP</span><MatchScore value={j.match}/></div>
                <h2 className="font-heading text-2xl mt-1">{j.title}</h2>
                <div className="font-heading font-semibold text-success mt-1" style={{fontSize:16}}>{j.sal}</div>
                <div className="meta mt-2">
                  <span><I.FileText />{j.contract}</span>
                  <span><I.MapPin />{j.model}</span>
                  <span><I.Users />{j.vagas} vagas</span>
                  <span><I.User />Pleno</span>
                  <span><I.Clock />{j.when}</span>
                </div>
                <div className="flex gap-1 mt-3" style={{flexWrap:'wrap'}}>
                  {j.stack.map(s => <Chip key={s} variant="primary">{s}</Chip>)}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="primary" icon={<I.Check size={14}/>}>Tenho interesse</Button>
                  <Button icon={<I.Share size={14}/>}>Compartilhar</Button>
                  <Button icon={<I.Bookmark size={14}/>} title="Salvar" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <div className="card-title mb-3"><I.FileText /> Descrição da vaga</div>
            <p className="text-sm text-muted" style={{lineHeight:1.6}}>Buscamos um <strong>Frontend Developer Pleno</strong> para integrar nosso time de produto. Você vai trabalhar com React, TypeScript e Next.js construindo interfaces performáticas e acessíveis que impactam mais de 500 mil usuários.</p>
            <div className="text-sm font-semibold mt-4 mb-2">Responsabilidades</div>
            <ul className="text-sm text-muted" style={{paddingLeft:18,lineHeight:1.8}}>
              <li>Desenvolver features novas e manter features existentes</li>
              <li>Colaborar diretamente com designers e time de backend</li>
              <li>Escrever testes automatizados (Jest + Testing Library)</li>
              <li>Participar das code reviews e decisões técnicas do time</li>
            </ul>
            <div className="text-sm font-semibold mt-4 mb-2">Requisitos</div>
            <ul className="text-sm text-muted" style={{paddingLeft:18,lineHeight:1.8}}>
              <li>3+ anos de experiência em desenvolvimento frontend</li>
              <li>Domínio de React, TypeScript e Next.js</li>
              <li>Experiência com testes automatizados</li>
              <li>Familiaridade com Design Systems é um diferencial</li>
            </ul>
          </Card>

          <Card>
            <div className="card-title mb-3"><I.Sparkles /> Benefícios</div>
            <div className="flex gap-2" style={{flexWrap:'wrap'}}>
              {['VR','Plano de Saúde','Home Office','Gympass','Day Off','Vale Transporte'].map(b => (
                <Chip key={b} variant="success">✓ {b}</Chip>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Avatar name={j.company} color={j.cColor} size="md" />
              <div style={{flex:1}}>
                <div className="font-semibold text-sm">{j.company}</div>
                <div className="text-xs text-muted">Empresa de tecnologia focada em produt…</div>
              </div>
            </div>
            <a className="card-link">Ver perfil da empresa <I.ArrowRight size={12}/></a>
          </Card>

          <Card>
            <div className="font-semibold mb-3">Vagas similares</div>
            {JOBS.slice(1).map(s => (
              <div key={s.id} className="row mb-1" style={{cursor:'pointer'}}>
                <div style={{flex:1,minWidth:0}}>
                  <div className="text-sm font-semibold truncate">{s.title}</div>
                  <div className="text-xs text-muted">{s.company}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-semibold text-success">{s.sal}</span>
                    <MatchScore value={s.match} />
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
