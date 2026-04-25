import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, MatchScore, StatusChip, Tabs } from '../../../shared/ui/primitives';
import { PROPOSALS } from '../data/propostas';
import { AppliedJobsTab } from '../components/AppliedJobsTab';

function PropostasPage() {
  const [tab, setTab] = uS('propostas');
  const [selected, setSelected] = uS(0);
  const p = PROPOSALS[selected];

  const STEPS = ['Currículo em análise', 'Conversa agendada', 'Teste técnico', 'Envio de documentação', 'Proposta final'];

  const APPLIED = [
    { id: 1, title: 'Frontend Developer Pleno', company: 'Tech Karriere', cColor: 1, sal: 'R$ 6k–8.5k', when: 'Aplicou há 3 dias', currentStep: 1, area: 'SaaS', nextAction: 'Aguardando análise do recrutador', nextDate: 'Previsão: 2 dias úteis' },
    { id: 2, title: 'Fullstack Developer Pleno', company: 'DevHouse Studio', cColor: 3, sal: 'R$ 7k–9k', when: 'Aplicou há 5 dias', currentStep: 2, area: 'Consultoria', nextAction: 'Conversa agendada para Quinta, 10/04 às 14:00', nextDate: '' },
    { id: 3, title: 'React Native Developer', company: 'FabCode', cColor: 6, sal: 'R$ 5k–7k', when: 'Aplicou há 1 semana', currentStep: 3, area: 'Saúde', nextAction: 'Teste técnico enviado — prazo até 20/04', nextDate: '' },
  ];

  const SAVED = [
    { id: 1, title: 'Senior React Engineer', company: 'Nubank', cColor: 3, sal: 'R$ 18k–25k', model: 'Remoto', area: 'Fintech', when: 'Salva há 2 dias', contract: 'CLT', inicio: 'Imediato', desc: 'Construir a próxima geração de produtos financeiros para milhões de brasileiros.', stack: ['React','TypeScript','GraphQL'], verified: true },
    { id: 2, title: 'Mobile Developer Sênior', company: 'PicPay', cColor: 4, sal: 'R$ 15k–20k', model: 'Remoto', area: 'Fintech', when: 'Salva há 4 dias', contract: 'PJ', inicio: 'Próximo mês', desc: 'Liderar o desenvolvimento do app mobile com mais de 30M de usuários ativos.', stack: ['React Native','TypeScript','Firebase'], verified: true },
    { id: 3, title: 'Frontend Engineer Sênior', company: 'NexTech Solutions', cColor: 2, sal: 'R$ 13k–18k', model: 'Remoto', area: 'Fintech', when: 'Salva há 1 semana', contract: 'PJ', inicio: 'A combinar', desc: 'Liderar o time de frontend e definir a arquitetura do Design System interno.', stack: ['React','TypeScript','GraphQL'], verified: true },
    { id: 4, title: 'Tech Lead Backend', company: 'LogiMove', cColor: 4, sal: 'R$ 16k–22k', model: 'Híbrido', area: 'Logística', when: 'Salva há 1 semana', contract: 'PJ', inicio: 'Próximo mês', desc: 'Liderar time de 6 devs na construção de microsserviços para rastreamento em tempo real.', stack: ['Go','Kafka','Kubernetes'], verified: true },
  ];

  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}} className="mb-4">
        <div className="stat"><div className="stat-label">Propostas recebidas</div><div className="stat-value">6</div><div className="stat-sub">3 novas · 1 aceita</div></div>
        <div className="stat"><div className="stat-label">Vagas aplicadas</div><div className="stat-value">3</div><div className="stat-sub">1 em entrevista</div></div>
        <div className="stat"><div className="stat-label">Vagas salvas</div><div className="stat-value">4</div><div className="stat-sub">2 com contratação imediata</div></div>
        <div className="stat"><div className="stat-label">Taxa de resposta</div><div className="stat-value">2.4h</div><div className="stat-sub">mais rápido que 78% dos membros</div></div>
      </div>

      <Tabs active={tab} onChange={setTab} items={[
        {key:'propostas',label:'Propostas recebidas',count:3},
        {key:'aceitas',label:'Propostas aceitas',count:5},
        {key:'aplicadas',label:'Vagas aplicadas',count:3},
        {key:'salvas',label:'Vagas salvas',count:4},
        {key:'recusadas',label:'Propostas recusadas',count:3},
      ]}/>

      {tab === 'propostas' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:16,minHeight:500}}>
          <div>
            {PROPOSALS.map((pr,i) => (
              <div key={pr.id} onClick={() => setSelected(i)} style={{
                padding:'12px',borderRadius:'var(--r-md)',cursor:'pointer',marginBottom:6,
                border: selected === i ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                background: selected === i ? 'var(--primary-soft)' : 'var(--surface)',
              }}>
                <div className="flex items-center gap-2 mb-1">
                  <Avatar name={pr.company} color={pr.cColor} size="sm"/>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-xs truncate">{pr.company}</span>
                      <StatusChip status={pr.status}/>
                    </div>
                  </div>
                  <Chip variant={pr.type === 'convite' ? 'info' : 'primary'} style={{fontSize:9,padding:'1px 5px'}}>{pr.type === 'convite' ? '📞' : '📄'}</Chip>
                </div>
                <div className="text-xs font-medium truncate">{pr.role}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-success font-semibold">{pr.sal}</span>
                  <span className="text-xs text-subtle">·</span>
                  <span className="text-xs text-subtle">{pr.when}</span>
                </div>
                {pr.type !== 'convite' && <Button variant="soft" size="sm" className="mt-2 w-full" style={{justifyContent:'center'}} icon={<I.ArrowRight size={12}/>}>Abrir proposta</Button>}
                {pr.type === 'convite' && <Button variant="soft" size="sm" className="mt-2 w-full" style={{justifyContent:'center'}} icon={<I.Calendar size={12}/>}>Agendar conversa</Button>}
              </div>
            ))}
          </div>

          <Card style={{display:'flex',flexDirection:'column'}}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar name={p.company} color={p.cColor} size="lg"/>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-semibold text-lg">{p.company}</span>
                    <StatusChip status={p.status}/>
                    <Chip variant={p.type === 'convite' ? 'info' : 'primary'}>{p.type === 'convite' ? '📞 Convite p/ conversa' : '📄 Proposta direta'}</Chip>
                  </div>
                  <div className="text-sm text-muted">{p.type === 'convite' ? 'Consultoria de software' : 'Recrutador · Empresa de tecnologia'}</div>
                </div>
              </div>
              <span className="text-xs text-subtle">{p.when}</span>
            </div>
            <div className="divider" style={{margin:'0 0 14px'}}/>
            <div className="font-heading font-semibold text-lg mb-3">{p.role}</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:10}} className="mb-4">
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Salário</div><div className="font-heading font-bold text-success">{p.sal}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Contrato</div><div className="font-heading font-bold">{p.contract}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Modelo</div><div className="font-heading font-bold">{p.model}</div></div>
              <div style={{padding:'10px',background:'var(--surface-2)',borderRadius:'var(--r-md)',textAlign:'center'}}><div className="text-xs text-subtle">Início</div><div className="font-heading font-bold">{p.inicio || 'Imediato'}</div></div>
            </div>
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Benefícios</div>
            <div className="flex gap-1 mb-4" style={{flexWrap:'wrap'}}>{p.benefits.map(b => <Chip key={b} variant="success">✓ {b}</Chip>)}</div>

            <div style={{padding:'12px 14px',background:'var(--success-soft)',borderRadius:'var(--r-md)',border:'1px solid var(--success)',marginBottom:14}}>
              <div className="flex items-center gap-2 mb-2">
                <I.Sparkles size={14} style={{color:'var(--success-fg)'}}/>
                <span className="font-semibold text-xs" style={{color:'var(--success-fg)'}}>Análise da proposta — baseada no seu perfil</span>
              </div>
              <div className="text-xs text-muted" style={{lineHeight:1.6}}>
                {(() => {
                  const salNum = parseInt(p.sal.replace(/\D/g,''));
                  const good = salNum >= 6000;
                  const bCount = p.benefits.length;
                  return good
                    ? `✅ Salário compatível com seu perfil (Pleno · 3 anos). ${bCount >= 4 ? '✅ Pacote de benefícios acima da média (' + bCount + ' benefícios).' : '⚠️ Poucos benefícios listados.'} ✅ Modelo ${p.model} está alinhado com suas preferências.`
                    : `⚠️ Salário abaixo da média para seu perfil. A média para Frontend Pleno é R$ 7.200. ${bCount >= 4 ? '✅ Benefícios compensam parcialmente.' : '⚠️ Poucos benefícios.'} Considere negociar.`;
                })()}
              </div>
            </div>

            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Mensagem do recrutador</div>
            <div style={{padding:'12px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)',borderLeft:'3px solid var(--primary)',fontSize:13,color:'var(--fg-muted)',fontStyle:'italic',lineHeight:1.6,marginBottom:16}}>"{p.msg}"</div>
            <div style={{marginTop:'auto',display:'flex',gap:8}}>
              {p.status === 'nova' && <><Button variant="primary" icon={<I.Check size={14}/>} style={{flex:1,justifyContent:'center'}}>Aceitar proposta</Button><Button icon={<I.Chat size={14}/>} style={{flex:1,justifyContent:'center'}}>Quero conversar antes</Button><Button variant="ghost" icon={<I.X size={14}/>}>Recusar</Button></>}
              {p.status === 'convite' && <><Button variant="primary" icon={<I.Calendar size={14}/>} style={{flex:1,justifyContent:'center'}}>Agendar conversa</Button><Button variant="ghost" icon={<I.X size={14}/>}>Recusar</Button></>}
            </div>
          </Card>
        </div>
      )}

      {tab === 'aplicadas' && (
        <AppliedJobsTab APPLIED={APPLIED} STEPS={STEPS} />
      )}

      {tab === 'salvas' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {SAVED.map(s => (
            <Card key={s.id}>
              <div className="flex items-start gap-2 mb-2">
                <Avatar name={s.company} color={s.cColor} size="md"/>
                <div style={{flex:1,minWidth:0}}>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-sm">{s.company}</span>
                    {s.verified && <I.Verified size={14}/>}
                  </div>
                  <div className="text-xs text-muted">{s.area}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-semibold text-success text-sm">{s.sal}</div>
                  <div className="text-xs text-subtle">{s.when}</div>
                </div>
              </div>
              <div className="font-semibold text-sm mb-1">{s.title}</div>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{s.desc}</div>
              <div className="meta text-xs mb-2"><span><I.MapPin />{s.model}</span><span><I.FileText />{s.contract}</span><span><I.Clock />{s.inicio}</span></div>
              <div className="flex gap-1 mb-3" style={{flexWrap:'wrap'}}>{s.stack.map(sk => <Chip key={sk} variant="tech">{sk}</Chip>)}</div>
              <div className="flex items-center justify-between">
                <Button variant="soft" size="sm" icon={<I.Check size={12}/>}>Aplicar agora</Button>
                <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} style={{color:'var(--primary-soft-fg)'}} title="Remover dos salvos"/>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'aceitas' && (
        <div>
          <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Propostas que você aceitou ou está em negociação. Acompanhe o andamento de cada uma.</div>
          {[
            { id: 20, company: 'Tech Karriere', cColor: 1, role: 'Frontend Developer Pleno', sal: 'R$ 6k–8.5k', contract: 'CLT', model: 'Remoto', stage: 'reading', stageLabel: 'Lendo a proposta', stageColor: 'info', stageDesc: 'Você recebeu a proposta formal. Leia com atenção os termos e benefícios.', actions: [{label:'Abrir proposta',variant:'primary',icon:<I.Eye size={13}/>},{label:'Aceitar termos',variant:'soft',icon:<I.Check size={13}/>},{label:'Enviar contraproposta',variant:'secondary',icon:<I.Edit size={13}/>},{label:'Recusar',variant:'ghost',icon:<I.X size={13}/>}] },
            { id: 21, company: 'NexTech Solutions', cColor: 2, role: 'React Developer — Produto', sal: 'R$ 10k–12k', contract: 'PJ', model: 'Remoto', stage: 'counter', stageLabel: 'Contraproposta enviada', stageColor: 'warn', stageDesc: 'Você enviou uma contraproposta de R$ 11.000. Aguardando retorno da empresa.', actions: [{label:'Ver contraproposta',variant:'secondary',icon:<I.Eye size={13}/>}] },
            { id: 22, company: 'FinanceCore', cColor: 2, role: 'QA Engineer Pleno', sal: 'R$ 8k–10k', contract: 'PJ', model: 'Remoto', stage: 'call_scheduled', stageLabel: 'Ligação marcada', stageColor: 'primary', stageDesc: 'Call agendada para Sexta, 18/04 às 10:00 — alinhamento final com o gestor.', actions: [{label:'Confirmar presença',variant:'primary',icon:<I.Check size={13}/>},{label:'Reagendar',variant:'secondary',icon:<I.Calendar size={13}/>}] },
            { id: 23, company: 'GreenEnergy', cColor: 3, role: 'Mobile Developer Pleno', sal: 'R$ 9k–11k', contract: 'CLT', model: 'Remoto', stage: 'call_done', stageLabel: 'Ligação realizada', stageColor: 'success', stageDesc: 'A conversa aconteceu em 14/04. A empresa está preparando a proposta formal com os termos discutidos.', actions: [{label:'Aguardando proposta formal',variant:'soft',icon:<I.Clock size={13}/>}] },
            { id: 24, company: 'DevHouse Studio', cColor: 3, role: 'Fullstack Developer Pleno', sal: 'R$ 7.5k–9k', contract: 'CLT', model: 'Híbrido', stage: 'final', stageLabel: 'Proposta final recebida', stageColor: 'success', stageDesc: 'A empresa enviou a proposta final: R$ 8.500 CLT + VR + Saúde + Home Office. Você precisa dar um retorno.', actions: [{label:'Abrir proposta',variant:'primary',icon:<I.Eye size={13}/>},{label:'Aceitar e iniciar onboarding',variant:'soft',icon:<I.Check size={13}/>},{label:'Negociar novamente',variant:'secondary',icon:<I.Chat size={13}/>},{label:'Recusar',variant:'ghost',icon:<I.X size={13}/>}] },
          ].map(a => {
            const cMap = {info:'var(--info)',warn:'var(--warn)',primary:'var(--primary)',success:'var(--success)'};
            const cSoftMap = {info:'var(--info-soft)',warn:'var(--warn-soft)',primary:'var(--primary-soft)',success:'var(--success-soft)'};
            const cFgMap = {info:'var(--info-fg)',warn:'var(--warn-fg)',primary:'var(--primary-soft-fg)',success:'var(--success-fg)'};
            return (
              <Card key={a.id} className="mb-3" style={{borderLeft:`3px solid ${cMap[a.stageColor]}`}}>
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={a.company} color={a.cColor} size="md"/>
                  <div style={{flex:1}}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{a.role}</span>
                      <Chip variant={a.stageColor}>{a.stageLabel}</Chip>
                    </div>
                    <div className="text-sm text-muted">{a.company} · {a.sal} · {a.contract} · {a.model}</div>
                  </div>
                </div>
                <div style={{padding:'10px 14px',background:cSoftMap[a.stageColor],borderRadius:'var(--r-md)',marginBottom:12}}>
                  <div className="text-xs" style={{color:cFgMap[a.stageColor],lineHeight:1.6}}>{a.stageDesc}</div>
                </div>
                <div className="flex gap-2">
                  {a.actions.map((act,i) => (
                    <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'recusadas' && (
        <div>
          <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Propostas que você recusou. Você pode reabrir o contato caso mude de ideia.</div>
          {[
            { id: 10, company: 'ByteForge', cColor: 5, role: 'Frontend Developer Júnior', sal: 'R$ 3.000 — R$ 4.500', contract: 'CLT', model: 'Presencial', when: 'Recusada há 2 semanas', reason: 'Salário abaixo da pretensão' },
            { id: 11, company: 'CodeFactory', cColor: 4, role: 'React Developer', sal: 'R$ 5.000 — R$ 7.000', contract: 'PJ', model: 'Remoto', when: 'Recusada há 1 mês', reason: 'Não aceitou PJ' },
            { id: 12, company: 'DataStream', cColor: 7, role: 'Fullstack Pleno', sal: 'R$ 6.500 — R$ 8.000', contract: 'CLT', model: 'Híbrido', when: 'Recusada há 1 mês', reason: 'Preferência por remoto' },
          ].map(r => (
            <Card key={r.id} className="mb-2" style={{opacity:0.6,borderLeft:'3px solid var(--border)'}}>
              <div className="flex items-center gap-3">
                <Avatar name={r.company} color={r.cColor} size="md"/>
                <div style={{flex:1}}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm" style={{textDecoration:'line-through',textDecorationColor:'var(--fg-subtle)'}}>{r.role}</span>
                    <StatusChip status="recusada"/>
                  </div>
                  <div className="text-sm text-muted">{r.company} · {r.sal}</div>
                  <div className="meta text-xs mt-1"><span><I.FileText />{r.contract}</span><span><I.MapPin />{r.model}</span></div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="text-xs text-subtle mb-1">{r.when}</div>
                  <div className="text-xs text-muted" style={{fontStyle:'italic'}}>Motivo: {r.reason}</div>
                  <Button variant="ghost" size="sm" className="mt-1" style={{fontSize:11}}>Reabrir contato</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export { PropostasPage };
