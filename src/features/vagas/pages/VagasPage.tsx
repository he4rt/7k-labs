import { useState } from 'react';
import { I } from '../../../shared/ui/icons';
import { Chip, Avatar, Button, Card, MatchScore } from '../../../shared/ui/primitives';
import { JOBS } from '../data/jobs';

export function VagasPage({ goto }: { goto: (k: string) => void }) {
  const [_view, _setView] = useState('todas');
  return (
    <div className="screen">
      <div style={{display:'grid',gridTemplateColumns:'240px 1fr',gap:20}}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Filtros</div>
            <a className="text-xs text-primary-c font-semibold" style={{cursor:'pointer'}}>Limpar</a>
          </div>

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Localização</div>
            <div className="input-group" style={{position:'relative'}}>
              <I.MapPin />
              <input className="input" placeholder="Buscar por cidade ou estado..." defaultValue="São Paulo, SP" style={{paddingLeft:38,paddingRight:36}}/>
              <button style={{position:'absolute',right:6,top:'50%',transform:'translateY(-50%)',width:26,height:26,borderRadius:6,background:'var(--primary-soft)',color:'var(--primary-soft-fg)',display:'grid',placeItems:'center',border:'none',cursor:'pointer'}} title="Usar minha localização">
                <I.MapPin size={12}/>
              </button>
            </div>
            <div className="text-xs text-muted mt-1">📍 Usando sua localização: <strong>São Paulo, SP</strong></div>
          </div>

          {[
            { label: 'Modelo', opts: ['Remoto','Híbrido','Presencial'], checked:[0] },
            { label: 'Senioridade', opts: ['Júnior','Pleno','Sênior'], checked:[1] },
            { label: 'Contrato', opts: ['CLT','PJ','Estágio','Temporário'], checked:[] as number[] },
          ].map((f,i) => (
            <div key={i} className="mb-4">
              <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>{f.label}</div>
              {f.opts.map((o,j) => (
                <label key={j} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                  <input type="checkbox" defaultChecked={f.checked.includes(j)} style={{accentColor:'var(--primary)'}} />
                  {o}
                </label>
              ))}
            </div>
          ))}

          <div className="mb-4">
            <div className="text-xs text-subtle font-semibold mb-2" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Início da contratação</div>
            {['Imediato','Próximo mês','A combinar','Banco de talentos'].map((o,j) => (
              <label key={j} className="flex items-center gap-2 mb-1" style={{cursor:'pointer',fontSize:13}}>
                <input type="checkbox" defaultChecked={j === 0} style={{accentColor:'var(--primary)'}} />
                {o}
              </label>
            ))}
          </div>

        </div>

        <div>
          <div className="flex gap-2 mb-4">
            <div className="input-group" style={{flex:1}}><I.Search /><input className="input" placeholder="Buscar vagas..."/></div>
            <Button variant="primary" icon={<I.Search size={14}/>}>Buscar</Button>
          </div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-muted">Mostrando <strong>{JOBS.length + 5}</strong> vagas que combinam com seu perfil</div>
            <div className="flex gap-2 items-center">
              <span className="text-xs text-subtle">Ordenar por:</span>
              <select className="select" style={{width:180,height:32,fontSize:12.5}}>
                <option>Mais recentes</option>
                <option>Maior salário</option>
                <option>Menor salário</option>
                <option>Contratação imediata</option>
                <option>Mais relevantes</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="text-xs text-subtle font-semibold" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Vagas patrocinadas</div>
              <Chip variant="warn">AD</Chip>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              {[
                {id:101,title:'Senior React Engineer',company:'Nubank',cColor:3,sal:'R$ 18k–25k',model:'Remoto',contract:'CLT',area:'Fintech',stack:['React','TypeScript','GraphQL'],desc:'Construir a próxima geração de produtos financeiros para milhões de brasileiros.',when:'Há 1 dia',inicio:'Imediato',verified:true,partner:true},
                {id:102,title:'Fullstack Developer Pleno',company:'iFood',cColor:6,sal:'R$ 10k–14k',model:'Híbrido',contract:'CLT',area:'Foodtech',stack:['React','Node.js','Kafka'],desc:'Time de logística — otimizar o sistema de entregas em tempo real.',when:'Há 2 dias',inicio:'Próximo mês',verified:true,partner:false},
                {id:103,title:'Mobile Developer Sênior',company:'PicPay',cColor:4,sal:'R$ 15k–20k',model:'Remoto',contract:'PJ',area:'Fintech',stack:['React Native','TypeScript','Firebase'],desc:'Liderar o desenvolvimento do app mobile com mais de 30M de usuários ativos.',when:'Há 3 dias',inicio:'Imediato',verified:true,partner:true},
                {id:104,title:'Backend Engineer Pleno',company:'Stone',cColor:2,sal:'R$ 9k–13k',model:'Remoto',contract:'CLT',area:'Fintech',stack:['Go','gRPC','PostgreSQL','Docker'],desc:'Desenvolvimento de microsserviços de alta performance para processamento de pagamentos.',when:'Há 12 horas',inicio:'A combinar',verified:true,partner:false},
                {id:105,title:'Data Engineer Júnior',company:'Agrofy',cColor:5,sal:'R$ 4.5k–6.5k',model:'Presencial',contract:'CLT',area:'Agro',stack:['Python','Spark','AWS','SQL'],desc:'Pipeline de dados para análise preditiva de safras e inteligência agrícola.',when:'Há 1 dia',inicio:'Imediato',verified:false,partner:false},
              ].map(j => (
                <Card key={j.id} style={{borderTop:'2px solid var(--warn)',cursor:'pointer'}} onClick={() => goto('m-vaga')}>
                  <div className="flex items-start gap-2 mb-2">
                    <Avatar name={j.company} color={j.cColor} size="md"/>
                    <div style={{flex:1,minWidth:0}}>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-sm">{j.company}</span>
                        {j.verified && <I.Verified size={14}/>}
                        {j.partner && <Chip variant="primary" style={{fontSize:9,padding:'1px 5px'}}>Parceira He4rt</Chip>}
                      </div>
                      <div className="text-xs text-muted">{j.area}</div>
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div className="font-semibold text-success text-sm">{j.sal}</div>
                      <div className="text-xs text-subtle">{j.when}</div>
                    </div>
                  </div>
                  <div className="font-semibold text-sm mb-1">{j.title}</div>
                  <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{j.desc}</div>
                  <div className="meta text-xs mb-2"><span><I.MapPin />{j.model}</span><span><I.FileText />{j.contract}</span><span><I.Clock />{j.inicio}</span></div>
                  <div className="flex gap-1" style={{flexWrap:'wrap'}}>{j.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
                </Card>
              ))}
            </div>
          </div>

          <div className="divider mb-3"/>
          <div className="text-xs text-subtle font-semibold mb-3" style={{textTransform:'uppercase',letterSpacing:'.05em'}}>Todas as vagas</div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {JOBS.map(j => (
            <Card key={j.id} style={{cursor:'pointer'}} onClick={() => goto('m-vaga')}>
              <div className="flex items-start gap-2 mb-2">
                <Avatar name={j.company} color={j.cColor} size="md"/>
                <div style={{flex:1,minWidth:0}}>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-sm">{j.company}</span>
                    {j.verified && <I.Verified size={14}/>}
                  </div>
                  <div className="text-xs text-muted">{j.area}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="font-semibold text-success text-sm">{j.sal}</div>
                  <div className="text-xs text-subtle">{j.when}</div>
                </div>
              </div>
              <div className="font-semibold text-sm mb-1">{j.title}</div>
              <div className="text-xs text-muted mb-2" style={{lineHeight:1.4}}>{j.desc}</div>
              <div className="meta text-xs mb-2"><span><I.MapPin />{j.model}</span><span><I.FileText />{j.contract}</span><span><I.Clock />{j.inicio}</span><span><I.Users />{j.vagas} {j.vagas === 1 ? 'vaga' : 'vagas'}</span></div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1" style={{flexWrap:'wrap'}}>{j.stack.map(s => <Chip key={s} variant="tech">{s}</Chip>)}</div>
                <Button variant="ghost" size="sm" icon={<I.Bookmark size={14}/>} title="Salvar vaga" onClick={(e) => e.stopPropagation()}/>
              </div>
            </Card>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
