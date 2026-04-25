import { I } from '../../../shared/ui/icons';
import { Chip, Button, Card } from '../../../shared/ui/primitives';

export function CertificationsCard() {
  const certs = [
    { id: 1, title: 'Bacharelado em Ciência da Computação', issuer: 'Universidade de São Paulo (USP)', year: '2021', type: 'diploma', icon: '🎓' },
    { id: 2, title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024', type: 'certificacao', icon: '☁️' },
    { id: 3, title: 'Meta Front-End Developer Professional Certificate', issuer: 'Meta (Coursera)', year: '2023', type: 'certificacao', icon: '📜' },
  ];

  return (
    <Card className="mb-4">
      <div className="card-header">
        <div className="card-title"><I.FileText /> Certificações e formação</div>
        <Button size="sm" variant="soft" icon={<I.Plus size={13}/>}>Adicionar</Button>
      </div>
      <div className="text-xs text-muted mb-3" style={{lineHeight:1.5}}>Diplomas, certificações profissionais e cursos relevantes. Você pode anexar o comprovante em PDF ou imagem (JPG, PNG).</div>
      {certs.map((c, i) => (
        <div key={c.id} className="row bordered mb-2" style={{padding:12}}>
          <div style={{fontSize:22,lineHeight:1}}>{c.icon}</div>
          <div style={{flex:1}}>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs">{c.title}</span>
              <Chip variant={c.type === 'diploma' ? 'info' : 'primary'}>{c.type === 'diploma' ? '🎓 Diploma' : '📜 Certificação'}</Chip>
            </div>
            <div className="text-xs text-muted mt-1">{c.issuer} · {c.year}</div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" icon={<I.FileText size={13}/>} title="Anexar PDF"/>
            <Button variant="ghost" size="sm" icon={<I.Eye size={13}/>} title="Anexar imagem"/>
            <Button variant="ghost" size="sm" icon={<I.Edit size={13}/>} title="Editar"/>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm w-full mt-2" style={{justifyContent:'center'}}>
        <I.Plus size={13}/> Adicionar certificação ou formação
      </button>
    </Card>
  );
}
