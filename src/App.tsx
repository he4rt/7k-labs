import { useState, useEffect, type ReactNode } from 'react';
import { I } from './shared/ui/icons';
import { AppShell, applyTweaks } from './shared/layouts';
import type { NavItem, ScreenMeta } from './shared/layouts';
import { TweaksPanel } from './shared/layouts/TweaksPanel';
import { ME } from './shared/types';
import {
  HomeMember,
} from './screens/screens-member';
import { VagasPage, VagaDetailPage } from './features/vagas';
import { PropostasPage } from './features/propostas';
import { LabPage } from './features/lab';
import { PerfilPage } from './features/perfil';
import { RankingPage } from './features/ranking';
import { EventosPage } from './features/eventos';
import { ArtigosPage } from './features/artigos';
import { CompeticoesPage } from './features/competicoes';
import { TrilhasPage } from './features/trilhas';

const TWEAKS_DEFAULT = { primary: 'rose' as string, density: 'compact' as string };

const USER = { name: ME.name, role: ME.role, color: ME.color };

const NAV: NavItem[] = [
  { key: 'm-home', label: 'Home', icon: <I.Home /> },
  { key: 'm-perfil', label: 'Meu perfil', icon: <I.User /> },
  { key: 'm-vagas', label: 'Buscar vagas', icon: <I.Briefcase /> },
  { key: 'm-propostas', label: 'Oportunidades', icon: <I.Chat />, badge: 3 },
  { key: 'm-trilhas', label: 'Trilhas', icon: <I.Book /> },
  { key: 'm-ranking', label: 'Ranking', icon: <I.Trophy /> },
  { key: 'm-lab', label: 'Laboratório', icon: <I.Code /> },
  { key: 'm-artigos', label: 'Artigos', icon: <I.FileText /> },
  { key: 'm-comp', label: 'Competições', icon: <I.Trophy /> },
  { key: 'm-eventos', label: 'Eventos', icon: <I.Calendar /> },
];

const SCREEN_META: Record<string, ScreenMeta> = {
  'm-home':       { title: () => { const h = new Date().getHours(); const g = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; return `${g}, Lucas 👋`; }, sub: 'O que vamos fazer hoje?' },
  'm-perfil':     { title: 'Meu Perfil', sub: 'Edite suas informações e veja como recrutadores te veem', actions: [{label:'Ver como recrutador', variant:'secondary', icon:<I.Eye size={14}/>},{label:'Salvar alterações', variant:'primary'}] },
  'm-vagas':      { title: 'Buscar Vagas', sub: 'Vagas que combinam com seu perfil' },
  'm-vaga':       { title: 'Frontend Developer Pleno', sub: 'Tech Karriere · São Paulo, SP', back: 'm-vagas', backLabel: 'Buscar Vagas' },
  'm-propostas':  { title: 'Oportunidades', sub: 'Propostas recebidas, vagas aplicadas e salvas' },
  'm-trilhas':    { title: 'Trilhas de Aprendizado', sub: 'Aprenda na prática e evolua' },
  'm-ranking':    { title: 'Ranking', sub: '1.243 membros competindo esta temporada' },
  'm-lab':        { title: 'Laboratório', sub: 'Pratique com projetos reais do mercado' },
  'm-artigos':    { title: 'Artigos', sub: 'Leia e publique artigos na comunidade' },
  'm-comp':       { title: 'Competições', sub: 'Desafios, hackathons e torneios da comunidade' },
  'm-eventos':    { title: 'Eventos', sub: '5 eventos próximos' },
};

export default function App() {
  const [screen, setScreen] = useState(() => localStorage.getItem('h4m-screen') || 'm-home');
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweaks] = useState(TWEAKS_DEFAULT);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('h4-dark') === 'true');

  const toggleDark = () => {
    setDarkMode(d => {
      const next = !d;
      localStorage.setItem('h4-dark', String(next));
      document.documentElement.classList.toggle('dark', next);
      setTimeout(() => applyTweaks(tweaks), 0);
      return next;
    });
  };

  useEffect(() => { document.documentElement.classList.toggle('dark', darkMode); applyTweaks(tweaks); }, []);
  useEffect(() => { localStorage.setItem('h4m-screen', screen); }, [screen]);

  const goto = (key: string) => setScreen(key);
  const meta = SCREEN_META[screen] || SCREEN_META['m-home'];

  const SCREENS: Record<string, ReactNode> = {
    'm-home': <HomeMember goto={goto}/>,
    'm-perfil': <PerfilPage/>,
    'm-vagas': <VagasPage goto={goto}/>,
    'm-vaga': <VagaDetailPage goto={goto}/>,
    'm-propostas': <PropostasPage/>,
    'm-trilhas': <TrilhasPage/>,
    'm-ranking': <RankingPage/>,
    'm-lab': <LabPage/>,
    'm-artigos': <ArtigosPage/>,
    'm-comp': <CompeticoesPage/>,
    'm-eventos': <EventosPage/>,
  };

  return (
    <AppShell
      navItems={NAV}
      currentScreen={screen}
      onNavigate={goto}
      user={USER}
      meta={meta}
      darkMode={darkMode}
      onToggleDark={toggleDark}
      onToggleTweaks={() => setTweaksOpen(o => !o)}
      overlay={<TweaksPanel open={tweaksOpen} onClose={() => setTweaksOpen(false)} tweaks={tweaks} setTweaks={setTweaks}/>}
    >
      {SCREENS[screen]}
    </AppShell>
  );
}
