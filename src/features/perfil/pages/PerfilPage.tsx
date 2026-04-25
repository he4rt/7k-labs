import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, StatusChip } from '../../../shared/ui/primitives';
import { ME } from '../../../shared/types';
import { SkillsCard } from '../components/SkillsCard';
import { ExperienceCard } from '../components/ExperienceCard';
import { ProjectsCard } from '../components/ProjectsCard';
import { CertificationsCard } from '../components/CertificationsCard';
import { ProfileScoreCard } from '../components/ProfileScoreCard';

export function PerfilPage() {
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:16}}>
        <div>
          <Card className="mb-4">
            <div className="card-title mb-4"><I.User /> Informações pessoais <Chip variant="success" style={{marginLeft:'auto'}}>Completo</Chip></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <div><label className="label">Nome completo</label><input className="input" defaultValue="Lucas Ferreira"/></div>
              <div><label className="label">Username</label><input className="input" defaultValue="@lucasferreira"/></div>
              <div><label className="label">Headline (cargo atual)</label><input className="input" defaultValue="Frontend Developer"/></div>
              <div><label className="label">Senioridade</label><select className="select" defaultValue="Pleno"><option>Júnior</option><option>Pleno</option><option>Sênior</option></select></div>
              <div><label className="label">Localização</label><input className="input" defaultValue="São Paulo, SP"/></div>
              <div><label className="label">Anos de experiência</label><input className="input" defaultValue="3"/></div>
            </div>
            <div className="mt-3"><label className="label">Bio</label><textarea className="textarea" defaultValue={ME.bio}/></div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <div className="flex items-center justify-between mb-2">
              <label className="label" style={{margin:0}}>Redes sociais <span className="text-subtle">(opcional)</span></label>
              <Chip variant="info">💡 Perfis com redes sociais recebem 2x mais visualizações</Chip>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}} className="mb-1">
              <div>
                <label className="label">LinkedIn</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'#0A66C2',color:'white',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>in</span>
                  <input className="input" placeholder="linkedin.com/in/seu-perfil" style={{paddingLeft:36}} defaultValue="linkedin.com/in/lucasferreira"/>
                </div>
              </div>
              <div>
                <label className="label">GitHub</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'var(--fg)',color:'var(--surface)',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>G</span>
                  <input className="input" placeholder="github.com/seu-user" style={{paddingLeft:36}} defaultValue="github.com/lucasferreira"/>
                </div>
              </div>
              <div>
                <label className="label">Instagram profissional</label>
                <div className="input-group">
                  <span style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',width:18,height:18,borderRadius:3,background:'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)',color:'white',display:'grid',placeItems:'center',fontSize:10,fontWeight:700}}>📷</span>
                  <input className="input" placeholder="@seu-usuario" style={{paddingLeft:36}}/>
                </div>
              </div>
            </div>
            <div className="text-xs text-muted mt-3" style={{lineHeight:1.5}}>Recrutadores verificam redes sociais para entender seu perfil profissional. Um LinkedIn atualizado e GitHub ativo demonstram comprometimento e transparência.</div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              <div>
                <label className="label">Foto de perfil</label>
                <div className="flex items-center gap-3">
                  <Avatar name={ME.name} color={ME.color} size="lg"/>
                  <div style={{flex:1}}>
                    <button className="btn btn-secondary btn-sm" style={{marginBottom:6}}><I.Edit size={12}/> Alterar foto</button>
                    <div className="text-xs text-muted" style={{lineHeight:1.4}}>Uma boa foto profissional aumenta em até <strong>3x</strong> as chances de recrutadores visualizarem seu perfil. Use uma imagem nítida, com fundo neutro.</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="label">Imagem de capa</label>
                <div style={{height:80,background:'var(--surface-2)',border:'2px dashed var(--border-strong)',borderRadius:'var(--r-md)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',marginBottom:6}}>
                  <div style={{textAlign:'center',color:'var(--fg-subtle)'}}>
                    <I.Plus size={18}/>
                    <div className="text-xs mt-1">Fazer upload da capa</div>
                  </div>
                </div>
                <div className="text-xs text-muted" style={{lineHeight:1.4}}>Recomendado: 1400×400px. A capa aparece no topo do seu perfil público.</div>
              </div>
            </div>
          </Card>

          <SkillsCard />

          <ExperienceCard />
          <ProjectsCard />
          <CertificationsCard />

          <Card>
            <div className="card-title mb-4"><I.Briefcase /> Disponibilidade e preferências <Chip variant="success" style={{marginLeft:'auto'}}>Completo</Chip></div>
            <div className="row bordered mb-4">
              <div style={{flex:1}}>
                <div className="font-semibold text-sm">Disponível para propostas</div>
                <div className="text-xs text-muted">Quando ativo, recrutadores verão um badge verde no seu perfil</div>
              </div>
              <div style={{width:42,height:24,background:'var(--primary)',borderRadius:999,position:'relative'}}>
                <div style={{position:'absolute',top:2,right:2,width:20,height:20,background:'white',borderRadius:999}}/>
              </div>
            </div>

            <div className="mb-4">
              <label className="label">Disponibilidade para início</label>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.5}}>Ajuda recrutadores a entender quando você pode começar em uma nova posição.</div>
              <div className="flex gap-2" style={{flexWrap:'wrap'}}>
                {['Imediato','1 semana','2 semanas','3 semanas','1 mês','2 meses','A combinar'].map((opt,i) => (
                  <button key={opt} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{opt}</button>
                ))}
              </div>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} className="mb-4">
              <div>
                <label className="label">Modelo de trabalho <span className="text-subtle">(selecione todos que aceita)</span></label>
                <div className="flex flex-col gap-2" style={{display:'flex',flexDirection:'column',gap:8}}>
                  {['Remoto','Presencial','Híbrido'].map((m,i) => (
                    <label key={m} className="flex items-center gap-2" style={{cursor:'pointer',fontSize:13,padding:'8px 12px',background: [0,2].includes(i) ? 'var(--primary-soft)' : 'var(--surface)',border: [0,2].includes(i) ? '1.5px solid var(--primary)' : '1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <input type="checkbox" defaultChecked={[0,2].includes(i)} style={{accentColor:'var(--primary)'}}/>
                      <span style={{flex:1}}>{m}</span>
                      <span className="text-xs text-subtle">{m === 'Remoto' ? '100% à distância' : m === 'Presencial' ? 'No escritório' : 'Parte remoto, parte presencial'}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Tipo de contrato <span className="text-subtle">(selecione todos que aceita)</span></label>
                <div className="flex flex-col gap-2" style={{display:'flex',flexDirection:'column',gap:8}}>
                  {[{n:'CLT',d:'Carteira assinada',c:true},{n:'PJ',d:'Pessoa jurídica',c:true},{n:'Estágio',d:'Contrato de estágio',c:false},{n:'Temporário',d:'Contrato por tempo determinado',c:false}].map(ct => (
                    <label key={ct.n} className="flex items-center gap-2" style={{cursor:'pointer',fontSize:13,padding:'8px 12px',background: ct.c ? 'var(--primary-soft)' : 'var(--surface)',border: ct.c ? '1.5px solid var(--primary)' : '1px solid var(--border)',borderRadius:'var(--r-md)'}}>
                      <input type="checkbox" defaultChecked={ct.c} style={{accentColor:'var(--primary)'}}/>
                      <span style={{flex:1}}>{ct.n}</span>
                      <span className="text-xs text-subtle">{ct.d}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="divider" style={{margin:'16px 0'}}/>

            <label className="label">Pretensão salarial</label>
            <div className="flex gap-2 mb-3">
              {['Definir valores','Disposto a negociar','Manter oculto'].map((opt,i) => (
                <button key={opt} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{opt}</button>
              ))}
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}} className="mb-4">
              <div><label className="label">Pretensão mínima</label><input className="input" defaultValue="R$ 6.000"/></div>
              <div><label className="label">Pretensão máxima</label><input className="input" defaultValue="R$ 8.000"/></div>
            </div>

            <div style={{padding:'12px 14px',background:'var(--info-soft)',borderRadius:'var(--r-md)',border:'1px solid var(--info)'}}>
              <div className="flex items-center gap-2 mb-2">
                <I.TrendUp size={14} style={{color:'var(--info-fg)'}}/>
                <span className="font-semibold text-xs" style={{color:'var(--info-fg)'}}>Orientação salarial — baseada no seu perfil</span>
              </div>
              <div className="text-xs text-muted" style={{lineHeight:1.6}}>
                Com base no seu perfil (<strong>Frontend Developer · Pleno · 3 anos · React/TypeScript</strong>), a média salarial dos membros da plataforma com perfil semelhante é:
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginTop:10}}>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)'}}>
                  <div className="text-xs text-subtle">Mínimo</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 5.500</div>
                </div>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)',border:'1.5px solid var(--info)'}}>
                  <div className="text-xs text-subtle">Média</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 7.200</div>
                </div>
                <div style={{textAlign:'center',padding:'8px',background:'var(--surface)',borderRadius:'var(--r-md)'}}>
                  <div className="text-xs text-subtle">Máximo</div>
                  <div className="font-heading font-bold" style={{color:'var(--info-fg)'}}>R$ 9.800</div>
                </div>
              </div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>💡 Sua pretensão de <strong>R$ 6.000 — R$ 8.000</strong> está dentro da média. Perfis com pretensão alinhada ao mercado recebem <strong>40% mais propostas</strong>.</div>
            </div>
          </Card>
        </div>

        <div>
          <Card style={{padding:0,overflow:'hidden'}}>
            <div style={{padding:'8px 14px',background:'var(--surface-2)',fontSize:11,color:'var(--fg-subtle)',fontWeight:600,textTransform:'uppercase',letterSpacing:'.05em',display:'flex',alignItems:'center',gap:5}}><I.Eye size={13}/> Preview — como recrutadores veem</div>
            <div className="banner-gradient" style={{borderRadius:0,height:80}}/>
            <div style={{padding:'0 16px 16px',marginTop:-30,position:'relative',zIndex:2}}>
              <Avatar name={ME.name} color={ME.color} size="lg" />
              <div className="font-heading font-semibold text-lg mt-2">{ME.name}</div>
              <div className="text-sm text-muted">{ME.role} · {ME.seniority} · {ME.years} anos</div>
              <div className="text-xs text-muted mt-2" style={{lineHeight:1.5}}>{ME.bio.slice(0, 120)}…</div>
              <div className="flex gap-1 mt-3" style={{flexWrap:'wrap'}}>
                {ME.status.map(s => <StatusChip key={s} status={s}/>)}
              </div>
              <div className="flex gap-1 mt-2" style={{flexWrap:'wrap'}}>
                {ME.stack.slice(0,6).map(s => <Chip key={s} variant="tech">{s}</Chip>)}
              </div>
              <div className="divider" />
              <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,textAlign:'center'}}>
                <div><div className="font-heading font-bold">#{ME.ranking}</div><div className="text-xs text-subtle">Ranking</div></div>
                <div><div className="font-heading font-bold">{ME.articles}</div><div className="text-xs text-subtle">Artigos</div></div>
                <div><div className="font-heading font-bold">{ME.events}</div><div className="text-xs text-subtle">Eventos</div></div>
                <div><div className="font-heading font-bold">{ME.trilhasDone}</div><div className="text-xs text-subtle">Trilhas</div></div>
              </div>
            </div>
          </Card>

          <ProfileScoreCard />
        </div>
      </div>
    </div>
  );
}
