import { useState as uS } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, Progress } from '../../../shared/ui/primitives';

function AppliedJobsTab({ APPLIED, STEPS }: { APPLIED: any; STEPS: any }) {
  const [expanded, setExpanded] = uS(null);

  const STAGE_ACTIONS = {
    0: { label: 'Currículo em análise', desc: 'Seu currículo está sendo avaliado pelo recrutador. Você será notificado quando houver atualização.', actions: [] },
    1: { label: 'Conversa agendada', desc: 'Uma conversa foi agendada com o recrutador. Prepare-se!', actions: [
      { label: 'Confirmar presença', variant: 'primary', icon: <I.Check size={13}/> },
      { label: 'Reagendar', variant: 'secondary', icon: <I.Calendar size={13}/> },
      { label: 'Cancelar aplicação', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
    2: { label: 'Teste técnico', desc: 'Você recebeu um teste técnico. Envie sua solução dentro do prazo.', actions: [
      { label: 'Enviar teste', variant: 'primary', icon: <I.Send size={13}/> },
      { label: 'Tirar dúvidas', variant: 'secondary', icon: <I.Chat size={13}/> },
      { label: 'Desistir', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
    3: { label: 'Envio de documentação', desc: 'A empresa solicitou documentos para prosseguir. Envie os arquivos necessários.', actions: [
      { label: 'Enviar documentos', variant: 'primary', icon: <I.FileText size={13}/> },
      { label: 'Ver lista de documentos', variant: 'secondary', icon: <I.Eye size={13}/> },
    ]},
    4: { label: 'Proposta final', desc: 'Parabéns! Você recebeu uma proposta. Analise os detalhes e decida.', actions: [
      { label: 'Aceitar proposta', variant: 'primary', icon: <I.Check size={13}/> },
      { label: 'Negociar', variant: 'secondary', icon: <I.Chat size={13}/> },
      { label: 'Recusar', variant: 'ghost', icon: <I.X size={13}/> },
    ]},
  };

  return (
    <div>
      {APPLIED.map(a => {
        const isOpen = expanded === a.id;
        const stage = STAGE_ACTIONS[a.currentStep] || STAGE_ACTIONS[0];
        return (
          <Card key={a.id} className="mb-4" style={{cursor:'pointer',border: isOpen ? '1.5px solid var(--primary)' : undefined}}>
            <div className="flex items-center gap-3 mb-4" onClick={() => setExpanded(isOpen ? null : a.id)}>
              <Avatar name={a.company} color={a.cColor} size="md"/>
              <div style={{flex:1}}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{a.title}</span>
                  <Chip variant="tech">{a.area}</Chip>
                </div>
                <div className="text-sm text-muted">{a.company} · {a.sal}</div>
              </div>
              <span className="text-xs text-subtle">{a.when}</span>
              <I.ChevronDown size={14} style={{color:'var(--fg-subtle)',transform: isOpen ? 'rotate(180deg)' : 'none',transition:'transform .2s'}}/>
            </div>

            <div style={{position:'relative',display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:16}}>
              <div style={{position:'absolute',top:12,left:'10%',right:'10%',height:3,background:'var(--border)',borderRadius:999,zIndex:0}}/>
              <div style={{position:'absolute',top:12,left:'10%',height:3,background:'var(--primary)',borderRadius:999,zIndex:1,width:`${Math.min(100, (a.currentStep / (STEPS.length - 1)) * 80)}%`,transition:'width .4s'}}/>
              {STEPS.map((step, i) => {
                const done = i < a.currentStep;
                const active = i === a.currentStep;
                return (
                  <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',width:`${100/STEPS.length}%`,position:'relative',zIndex:2}}>
                    <div style={{
                      width: active ? 26 : 22, height: active ? 26 : 22,
                      borderRadius:'50%',
                      background: done ? 'var(--primary)' : active ? 'var(--surface)' : 'var(--surface)',
                      border: active ? '3px solid var(--primary)' : done ? 'none' : '2px solid var(--border)',
                      display:'grid',placeItems:'center',
                      boxShadow: active ? '0 0 0 4px var(--primary-soft)' : 'none',
                    }}>
                      {done && <I.Check size={12} style={{color:'white'}}/>}
                      {active && <div style={{width:8,height:8,borderRadius:'50%',background:'var(--primary)'}}/>}
                    </div>
                    <div className={`text-xs mt-2 ${active ? 'font-semibold' : done ? 'text-muted' : 'text-subtle'}`} style={{textAlign:'center',lineHeight:1.3,maxWidth:90}}>
                      {step}
                    </div>
                  </div>
                );
              })}
            </div>

            {a.nextAction && (
              <div style={{padding:'10px 14px',background:'var(--surface-2)',borderRadius:'var(--r-md)',borderLeft:'3px solid var(--primary)',marginBottom: isOpen ? 14 : 0}}>
                <div className="text-xs font-semibold" style={{color:'var(--primary-soft-fg)'}}>Próximo passo</div>
                <div className="text-xs text-muted mt-1">{a.nextAction}</div>
                {a.nextDate && <div className="text-xs text-subtle mt-1">{a.nextDate}</div>}
              </div>
            )}

            {isOpen && (
              <div style={{borderTop:'1px solid var(--border)',paddingTop:14,marginTop:14}}>
                <div className="font-semibold text-sm mb-1">{stage.label}</div>
                <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>{stage.desc}</div>
                {stage.actions.length > 0 && (
                  <div className="flex gap-2">
                    {stage.actions.map((act,i) => (
                      <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
                    ))}
                  </div>
                )}
                {stage.actions.length === 0 && (
                  <div style={{padding:'10px 14px',background:'var(--info-soft)',borderRadius:'var(--r-md)'}}>
                    <div className="text-xs" style={{color:'var(--info-fg)'}}>⏳ Aguardando retorno do recrutador. Você será notificado por e-mail e na plataforma.</div>
                  </div>
                )}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

export { AppliedJobsTab };
