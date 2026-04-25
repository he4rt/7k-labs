export const ME = {
  name: 'Lucas Ferreira', handle: '@lucasferreira', role: 'Frontend Developer',
  seniority: 'Pleno', loc: 'São Paulo, SP', years: 3, color: 1,
  xp: 4850, xpNext: 5500, level: 12, ranking: 7,
  articles: 5, trilhasDone: 4, events: 8,
  bio: 'Desenvolvedor Frontend apaixonado por performance e acessibilidade. Nos últimos 3 anos trabalhei com React, TypeScript e Next.js em produtos que impactaram mais de 500 mil usuários.',
  stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'Jest'],
  salary: [6000, 8000],
  status: ['disponivel', 'top10', 'autor'],
};

export const RECRUITER = { name: 'Tech Karriere', role: 'Recrutador', sub: 'Tech Karriere', color: 1 };

export const CANDIDATES = [
  { id: 1, name: 'Lucas Ferreira', role: 'Frontend Developer', sen: 'Pleno', loc: 'São Paulo, SP', model: 'Remoto', years: 3, articles: 5, xp: 4850, stack: ['React','TypeScript','Next.js','Tailwind'], status: ['disponivel','top10'], color: 1 },
  { id: 2, name: 'Ana Martins', role: 'Backend Developer', sen: 'Júnior', loc: 'São Paulo, SP', model: 'Híbrido', years: 1, articles: 12, xp: 3200, stack: ['Node.js','Express','PostgreSQL'], status: ['disponivel','autor'], color: 3 },
  { id: 3, name: 'Rafael Oliveira', role: 'Fullstack Developer', sen: 'Pleno', loc: 'Campinas, SP', model: 'Remoto', years: 4, articles: 0, xp: 2780, stack: ['React','Node.js','MongoDB','Docker'], status: ['ativo'], color: 4 },
  { id: 4, name: 'Julia Santos', role: 'Mobile Developer', sen: 'Júnior', loc: 'São Paulo, SP', model: 'Remoto', years: 2, articles: 0, xp: 3950, stack: ['React Native','TypeScript','Firebase'], status: ['disponivel','top10'], color: 6 },
  { id: 5, name: 'Pedro Costa', role: 'DevOps Engineer', sen: 'Pleno', loc: 'Guarulhos, SP', model: 'Remoto', years: 5, articles: 0, xp: 1450, stack: ['AWS','Docker','Kubernetes','Terraform'], status: ['disponivel'], color: 5 },
  { id: 6, name: 'Camila Lima', role: 'UX/UI Designer', sen: 'Júnior', loc: 'São Paulo, SP', model: 'Presencial', years: 1.5, articles: 3, xp: 2100, stack: ['Figma','Design System','Prototyping'], status: ['ativo','autor'], color: 7 },
];

export const JOBS = [
  { id: 1, title: 'Frontend Developer Pleno', company: 'Tech Karriere', cColor: 1, sal: 'R$ 6k–8.5k', model: 'Remoto', contract: 'CLT', vagas: 2, match: 92, stack: ['React','TypeScript','Next.js','Tailwind'], status: 'ativo', when: 'Há 5 dias', area: 'SaaS', inicio: 'Imediato', desc: 'Buscamos dev frontend para atuar no produto principal, construindo interfaces performáticas com foco em UX.', verified: true },
  { id: 2, title: 'Frontend Engineer Sênior', company: 'NexTech Solutions', cColor: 2, sal: 'R$ 13k–18k', model: 'Remoto', contract: 'PJ', vagas: 1, match: 87, stack: ['React','TypeScript','GraphQL'], status: 'ativo', when: 'Há 3 dias', area: 'Fintech', inicio: 'Próximo mês', desc: 'Liderar o time de frontend e definir a arquitetura do Design System interno da plataforma financeira.', verified: true },
  { id: 3, title: 'Fullstack Developer Pleno', company: 'DevHouse Studio', cColor: 3, sal: 'R$ 7k–9k', model: 'Híbrido', contract: 'CLT', vagas: 3, match: 78, stack: ['React','Node.js','TypeScript','PostgreSQL'], status: 'ativo', when: 'Há 1 dia', area: 'Consultoria', inicio: 'Imediato', desc: 'Projetos variados para clientes de diferentes segmentos. Atuação em squads multidisciplinares.', verified: false },
  { id: 4, title: 'React Native Developer', company: 'FabCode', cColor: 6, sal: 'R$ 5k–7k', model: 'Remoto', contract: 'PJ', vagas: 1, match: 65, stack: ['React Native','TypeScript','Firebase'], status: 'ativo', when: 'Há 2 dias', area: 'Saúde', inicio: 'A combinar', desc: 'Desenvolvimento do app mobile para agendamento e teleconsulta em plataforma de saúde digital.', verified: false },
  { id: 5, title: 'Backend Developer Júnior', company: 'AgroTech Brasil', cColor: 4, sal: 'R$ 3.5k–5k', model: 'Presencial', contract: 'CLT', vagas: 2, match: 45, stack: ['Python','Django','PostgreSQL'], status: 'ativo', when: 'Há 6 horas', area: 'Agro', inicio: 'Imediato', desc: 'Construir APIs para monitoramento de safras e integração com sensores IoT no campo.', verified: false },
  { id: 6, title: 'DevOps Engineer Pleno', company: 'JurisTech', cColor: 5, sal: 'R$ 9k–12k', model: 'Híbrido', contract: 'CLT', vagas: 1, match: 52, stack: ['AWS','Docker','Kubernetes','Terraform'], status: 'ativo', when: 'Há 4 dias', area: 'Jurídico', inicio: 'Próximo mês', desc: 'Automatizar pipelines de deploy e gerenciar infraestrutura cloud para plataforma de gestão jurídica.', verified: true },
  { id: 7, title: 'UX/UI Designer Júnior', company: 'HealthPlus', cColor: 7, sal: 'R$ 4k–5.5k', model: 'Remoto', contract: 'Estágio', vagas: 1, match: 40, stack: ['Figma','Design System','Prototyping'], status: 'ativo', when: 'Há 1 dia', area: 'Saúde', inicio: 'Imediato', desc: 'Criar protótipos e interfaces para o app de bem-estar e acompanhamento de pacientes.', verified: false },
  { id: 8, title: 'QA Engineer Pleno', company: 'FinanceCore', cColor: 2, sal: 'R$ 7k–10k', model: 'Remoto', contract: 'PJ', vagas: 2, match: 58, stack: ['Cypress','Playwright','Jest','TypeScript'], status: 'ativo', when: 'Há 8 horas', area: 'Fintech', inicio: 'A combinar', desc: 'Garantir qualidade do produto com testes E2E, integração e performance em plataforma de pagamentos.', verified: true },
  { id: 9, title: 'Frontend Developer Júnior', company: 'EduTech Pro', cColor: 3, sal: 'R$ 3k–4.5k', model: 'Remoto', contract: 'CLT', vagas: 2, match: 70, stack: ['React','JavaScript','CSS'], status: 'ativo', when: 'Há 2 horas', area: 'EdTech', inicio: 'Imediato', desc: 'Desenvolver interfaces para plataforma de ensino online com foco em acessibilidade.', verified: false },
  { id: 10, title: 'Tech Lead Backend', company: 'LogiMove', cColor: 4, sal: 'R$ 16k–22k', model: 'Híbrido', contract: 'PJ', vagas: 1, match: 42, stack: ['Go','Kafka','Kubernetes','PostgreSQL'], status: 'ativo', when: 'Há 1 dia', area: 'Logística', inicio: 'Próximo mês', desc: 'Liderar time de 6 devs na construção de microsserviços para rastreamento em tempo real.', verified: true },
  { id: 11, title: 'Data Analyst Pleno', company: 'RetailMax', cColor: 6, sal: 'R$ 6k–8k', model: 'Presencial', contract: 'CLT', vagas: 1, match: 35, stack: ['Python','SQL','Power BI','Excel'], status: 'ativo', when: 'Há 3 dias', area: 'Varejo', inicio: 'Imediato', desc: 'Análise de dados de vendas e comportamento do consumidor para tomada de decisão estratégica.', verified: false },
  { id: 12, title: 'Mobile Developer Pleno', company: 'GreenEnergy', cColor: 3, sal: 'R$ 8k–11k', model: 'Remoto', contract: 'CLT', vagas: 2, match: 72, stack: ['Flutter','Dart','Firebase','REST'], status: 'ativo', when: 'Há 5 horas', area: 'Energia', inicio: 'A combinar', desc: 'App para monitoramento de consumo energético residencial com IoT e painéis solares.', verified: true },
  { id: 13, title: 'Security Engineer Sênior', company: 'CyberShield', cColor: 5, sal: 'R$ 14k–19k', model: 'Remoto', contract: 'PJ', vagas: 1, match: 30, stack: ['OWASP','Pentest','AWS','SAST'], status: 'ativo', when: 'Há 2 dias', area: 'Cybersecurity', inicio: 'Próximo mês', desc: 'Realizar pentests, auditorias de segurança e implementar práticas DevSecOps.', verified: true },
  { id: 14, title: 'Product Designer Pleno', company: 'WellnessApp', cColor: 7, sal: 'R$ 7k–9.5k', model: 'Remoto', contract: 'CLT', vagas: 1, match: 55, stack: ['Figma','Design System','UX Research'], status: 'ativo', when: 'Há 12 horas', area: 'Saúde', inicio: 'Imediato', desc: 'Redesign completo do app de bem-estar com foco em retenção e experiência do usuário.', verified: false },
  { id: 15, title: 'SRE Engineer Pleno', company: 'CloudBase', cColor: 1, sal: 'R$ 11k–15k', model: 'Remoto', contract: 'PJ', vagas: 1, match: 48, stack: ['AWS','Terraform','Prometheus','Grafana'], status: 'ativo', when: 'Há 4 dias', area: 'SaaS', inicio: 'A combinar', desc: 'Garantir 99.99% de uptime em infraestrutura cloud multi-região para plataforma B2B.', verified: true },
  { id: 16, title: 'Estagiário Fullstack', company: 'StartupHub', cColor: 4, sal: 'R$ 1.8k–2.5k', model: 'Presencial', contract: 'Estágio', vagas: 3, match: 60, stack: ['React','Node.js','MongoDB'], status: 'ativo', when: 'Há 1 dia', area: 'Aceleradora', inicio: 'Imediato', desc: 'Programa de estágio com mentoria — atue em projetos reais de startups early-stage.', verified: false },
  { id: 17, title: 'Backend Developer Sênior', company: 'MedTech Solutions', cColor: 2, sal: 'R$ 14k–18k', model: 'Híbrido', contract: 'CLT', vagas: 1, match: 50, stack: ['Java','Spring Boot','PostgreSQL','RabbitMQ'], status: 'ativo', when: 'Há 6 horas', area: 'Saúde', inicio: 'Próximo mês', desc: 'Desenvolver APIs para integração de prontuários eletrônicos entre hospitais e clínicas.', verified: true },
  { id: 18, title: 'Marketing Developer Júnior', company: 'GrowthLab', cColor: 6, sal: 'R$ 3.5k–5k', model: 'Remoto', contract: 'Temporário', vagas: 1, match: 38, stack: ['HTML/CSS','JavaScript','Google Tag Manager'], status: 'ativo', when: 'Há 3 dias', area: 'Marketing', inicio: 'Imediato', desc: 'Criar landing pages, implementar tracking e otimizar funis de conversão para clientes.', verified: false },
];

export const MY_JOBS = [
  { id: 1, title: 'Frontend Developer Pleno', sal: 'R$ 6k–8.5k', contract: 'CLT', model: 'Remoto', when: 'Publicada há 5 dias', stack: ['React','TypeScript','Next.js'], status: 'ativo', applicants: 23 },
  { id: 2, title: 'Backend Developer Sênior', sal: 'R$ 12k–15k', contract: 'PJ', model: 'Remoto', when: 'Publicada há 12 dias', stack: ['Go','Python','gRPC','PostgreSQL'], status: 'ativo', applicants: 17 },
  { id: 3, title: 'DevOps Engineer Pleno', sal: 'R$ 9k–12k', contract: 'CLT', model: 'Híbrido · São Paulo', when: 'Publicada há 3 dias', stack: ['AWS','Docker','Kubernetes','Terraform'], status: 'ativo', applicants: 9 },
  { id: 4, title: 'UX/UI Designer Júnior', sal: 'R$ 4k–5.5k', contract: 'CLT', model: 'Presencial · São Paulo', when: 'Pausada há 2 dias', stack: ['Figma','Design System'], status: 'pausada', applicants: 31 },
  { id: 5, title: 'Data Analyst Júnior', sal: 'R$ 3k–4.5k', contract: 'CLT', model: 'Remoto', when: 'Vaga preenchida em 18 dias', stack: ['Python','SQL','Power BI'], status: 'fechada', applicants: 42 },
];

export const PROPOSALS = [
  { id: 1, company: 'Tech Karriere', cColor: 1, role: 'Frontend Developer Pleno', sal: 'R$ 6.000 — R$ 8.500', contract: 'CLT', model: 'Remoto', inicio: 'Imediato', benefits: ['VR','Saúde','Home Office','Gympass','Day Off'], msg: 'Oi Lucas! Vi seus artigos sobre performance web e me impressionaram muito.', when: 'Há 2 horas', status: 'nova', type: 'proposta' },
  { id: 2, company: 'NexTech Solutions', cColor: 2, role: 'React Developer — Produto', sal: 'R$ 8.000 — R$ 12.000', contract: 'PJ', model: 'Remoto', inicio: 'Próximo mês', benefits: ['Home Office','PLR'], msg: 'Seu projeto PixelUI chamou atenção do nosso CTO. Gostaríamos de conversar sobre uma posição no time de Design System.', when: 'Há 5 horas', status: 'nova', type: 'proposta' },
  { id: 3, company: 'DevHouse Studio', cColor: 3, role: 'Fullstack Developer Pleno', sal: 'R$ 7.000 — R$ 9.000', contract: 'CLT', model: 'Híbrido', inicio: 'A combinar', benefits: ['Home Office','PLR'], msg: 'Oi Lucas! Somos a DevHouse, consultoria com projetos variados. Quero entender seu momento e ver se faz sentido trocar uma ideia.', when: 'Ontem', status: 'convite', type: 'convite' },
];

export const TRACKS = [
  { id: 1, title: 'React Avançado — Performance', provider: 'Thiago Almeida', next: 'Code Splitting com lazy()', progress: 60, modules: 6, duration: '~4h', xp: 300, color: 295 },
  { id: 2, title: 'TypeScript na Prática', provider: 'Ana Martins', next: 'Generics avançados', progress: 35, modules: 8, duration: '~8h', xp: 350, color: 235 },
  { id: 3, title: 'Git & GitHub Pro', provider: 'Rafael Oliveira', next: 'Rebase interativo', progress: 15, modules: 5, duration: '~3h', xp: 200, color: 155 },
];

export const EXPLORE_TRACKS = [
  { id: 10, title: 'Design Tokens na Prática', desc: 'Aprenda a criar e gerenciar design tokens para manter consistência visual.', provider: 'Camila Lima', xp: 300, modules: 5, duration: '~4h', enrolled: 234, color: 295, isNew: true },
  { id: 11, title: 'Git & GitHub para Devs', desc: 'Domine git avançado, workflows profissionais e colaboração eficiente em times.', provider: 'Rafael Oliveira', xp: 350, modules: 6, duration: '~5h', enrolled: 567, color: 235 },
  { id: 12, title: 'Deploy com Docker & CI/CD', desc: 'Configure pipelines de deploy automatizado com Docker, GitHub Actions e ambientes de…', provider: 'Pedro Costa', xp: 500, modules: 8, duration: '~6h', enrolled: 189, color: 155 },
  { id: 13, title: 'Testes Automatizados com Jest', desc: 'Escreva testes unitários, de integração e snapshots com Jest + Testing Library.', provider: 'Ana Martins', xp: 250, modules: 4, duration: '~3h', enrolled: 312, color: 50 },
];

export const EVENTS = [
  { id: 1, day: '15', month: 'ABR', title: 'Workshop: Construindo APIs com Fastify', when: 'Quarta-feira · 19:00 – 21:00 (2h)', where: 'Discord He4rt', tags: ['online'], xp: 200, people: 87 },
  { id: 2, day: '19', month: 'ABR', title: 'Meetup Frontend: React Server Components', when: 'Domingo · 14:00 – 17:00 (3h)', where: 'Google for Startups, SP', tags: ['presencial'], xp: 350, people: 42, confirmed: true },
  { id: 3, day: '22', month: 'ABR', title: 'Code Review ao Vivo: Boas práticas em TypeScript', when: 'Quarta-feira · 20:00 – 21:30', where: 'Discord He4rt', tags: ['online'], xp: 150, people: 134 },
  { id: 4, day: '03', month: 'MAI', title: 'Hackathon He4rt: Edição Open Source', when: 'Sábado · 09:00 – 18:00', where: 'Cubo Itaú, SP', tags: ['presencial'], xp: 500, people: 60 },
  { id: 5, day: '10', month: 'MAI', title: 'Palestra: Carreira em DevOps — do zero ao SRE', when: 'Sábado · 19:30 – 21:00', where: 'Discord He4rt', tags: ['online'], xp: 150, people: 95 },
];

export const RANKING = (() => {
  const names = ['Rafael Oliveira','Thiago Almeida','Ana Martins','Carlos Silva','Julia Mendes','Pedro Rocha','Lucas Ferreira','Mariana Santos','Diego Lima','Fernanda Costa','Bruno Nascimento','Isabela Souza','Gabriel Pereira','Larissa Rodrigues','Matheus Barbosa','Juliana Ferreira','Vinícius Araújo','Amanda Gomes','Felipe Cardoso','Camila Ribeiro','Leonardo Dias','Beatriz Nunes','Ricardo Melo','Patrícia Lopes','Eduardo Martins','Letícia Oliveira','Gustavo Santos','Natália Cruz','André Moreira','Daniela Alves','Henrique Costa','Priscila Lima','Rodrigo Souza','Tatiana Rocha','Fábio Teixeira','Carolina Vieira','Marcos Paulo','Vanessa Mendes','João Victor','Aline Barros','Renato Freitas','Bianca Torres','Caio Monteiro','Débora Reis','Igor Pinto','Raquel Duarte','Leandro Carvalho','Sabrina Machado','Thiago Ramos','Cláudia Nogueira','Samuel Correia','Jéssica Campos','Alex Ferreira','Luciana Azevedo','Roberto Fonseca','Emanuela Castro','William Batista','Simone Cardoso','Fernando Braga','Adriana Farias','Luiz Henrique','Luana Pires','Victor Hugo','Milena Borges','Davi Cunha','Karina Medeiros','Lucas Andrade','Rafaela Pereira','Pablo Moura','Elisa Tavares','Nicolas Brito','Marina Guimarães','Cauã Rezende','Letícia Sampaio','Otávio Rangel','Manuela Valente','Pietro Lacerda','Helena Guedes','Benjamim Serra','Alice Amorim','Lorenzo Vasconcelos','Clara Magalhães','Ian Siqueira','Valentina Bastos','Miguel Assunção','Laura Pinheiro','Arthur Queiroz','Sophia Montiel','Noah Andrade','Heloísa Franco','Bernardo Figueiredo','Emanuelly Xavier','Davi Lucca Gonçalves','Melissa Araujo','Enzo Cabral','Cecília Dantas','Gael Esteves','Eloá Marques','Samuel Aguiar','Lívia Teixeira'];
  const r: { pos: number; name: string; xp: number; color: number; articles: number; trilhas: number; trend: number; isMe: boolean }[] = [];
  for (let i = 0; i < 100; i++) {
    const xp = Math.max(200, 5840 - Math.round(i * 56 + Math.random() * 20));
    r.push({
      pos: i + 1,
      name: names[i] || 'Membro #' + (i+1),
      xp,
      color: (i % 7) + 1,
      articles: Math.max(0, 15 - Math.floor(i / 4) + Math.floor(Math.random() * 3)),
      trilhas: Math.max(0, 7 - Math.floor(i / 8) + Math.floor(Math.random() * 2)),
      trend: i < 3 ? 0 : [2, 1, 0, -1, -2, 3, 1, 0, -1, 2][i % 10],
      isMe: i === 6,
    });
  }
  return r;
})();

export const CONVERSATIONS = [
  { id: 1, name: 'Lucas Ferreira', color: 1, last: 'Ótimo! Fico muito feliz com a proposta…', when: 'Hoje, 14:32', tag: 'aceita', unread: 0, role: 'Frontend Developer · Pleno · São Paulo, SP' },
  { id: 2, name: 'Thiago Almeida', color: 3, last: 'Passa na quinta às 10h, funciona?', when: 'Hoje, 11:05', tag: 'agendada', unread: 1 },
  { id: 3, name: 'Ana Martins', color: 3, last: 'Muito obrigada pelo interesse! Vou analisar…', when: 'Ontem', tag: 'pendente', unread: 1 },
  { id: 4, name: 'Rafael Oliveira', color: 4, last: 'Proposta enviada — aguardando resposta', when: '05/04', tag: 'enviada', unread: 0 },
  { id: 5, name: 'Julia Santos', color: 6, last: 'No momento não estou buscando…', when: '03/04', tag: 'recusada', unread: 0 },
  { id: 6, name: 'Camila Lima', color: 7, last: 'Convite enviado — aguardando resposta', when: '01/04', tag: 'enviada', unread: 0 },
];
