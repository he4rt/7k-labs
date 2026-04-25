import { useState, useEffect, type ReactNode } from 'react';
import { I } from './components/icons';
import { Avatar, Button, Chip } from './components/primitives';
import { ME } from './data';
import {
  HomeMember, VagasMember, VagaDetail, PropostasMember,
  TrilhasMember, RankingScreen, LaboratorioScreen,
  ArtigosScreen, CompeticoesScreen, EventosScreen, PerfilMember,
} from './screens/screens-member';

const TWEAKS_DEFAULT = { primary: 'rose' as string, density: 'compact' as string };

const PRIMARIES: Record<string, { c: string; hover: string; soft: string; softFg: string }> = {
  purple: { c: 'oklch(0.56 0.22 295)', hover: 'oklch(0.50 0.22 295)', soft: 'oklch(0.95 0.04 295)', softFg: 'oklch(0.42 0.20 295)' },
  teal:   { c: 'oklch(0.60 0.12 195)', hover: 'oklch(0.54 0.13 195)', soft: 'oklch(0.94 0.04 195)', softFg: 'oklch(0.42 0.12 195)' },
  blue:   { c: 'oklch(0.58 0.18 255)', hover: 'oklch(0.52 0.19 255)', soft: 'oklch(0.94 0.05 255)', softFg: 'oklch(0.42 0.18 255)' },
  rose:   { c: 'oklch(0.60 0.20 12)',  hover: 'oklch(0.54 0.22 12)',  soft: 'oklch(0.95 0.04 12)',  softFg: 'oklch(0.44 0.20 12)' },
  zinc:   { c: 'oklch(0.35 0.02 264)', hover: 'oklch(0.28 0.02 264)', soft: 'oklch(0.95 0.005 264)', softFg: 'oklch(0.30 0.02 264)' },
};
const PRIMARIES_DARK: Record<string, { c: string; hover: string; soft: string; softFg: string }> = {
  purple: { c: 'oklch(0.70 0.16 295)', hover: 'oklch(0.65 0.18 295)', soft: 'oklch(0.24 0.04 295)', softFg: 'oklch(0.78 0.10 295)' },
  teal:   { c: 'oklch(0.72 0.10 195)', hover: 'oklch(0.66 0.12 195)', soft: 'oklch(0.22 0.04 195)', softFg: 'oklch(0.75 0.10 195)' },
  blue:   { c: 'oklch(0.70 0.14 255)', hover: 'oklch(0.64 0.16 255)', soft: 'oklch(0.22 0.04 255)', softFg: 'oklch(0.75 0.10 255)' },
  rose:   { c: 'oklch(0.72 0.16 12)',  hover: 'oklch(0.66 0.18 12)',  soft: 'oklch(0.22 0.04 12)',  softFg: 'oklch(0.78 0.10 12)' },
  zinc:   { c: 'oklch(0.65 0.01 264)', hover: 'oklch(0.58 0.01 264)', soft: 'oklch(0.22 0.005 264)', softFg: 'oklch(0.70 0.01 264)' },
};

interface NavItem { key: string; label: string; icon: ReactNode; badge?: number }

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

interface ScreenMeta {
  title: string | (() => string);
  sub?: string;
  back?: string;
  backLabel?: string;
  actions?: { label: string; variant: string; icon?: ReactNode }[];
}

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

function applyTweaks(t: { primary: string; density: string }) {
  const isDark = document.documentElement.classList.contains('dark');
  const p = isDark ? (PRIMARIES_DARK[t.primary] || PRIMARIES_DARK.purple) : (PRIMARIES[t.primary] || PRIMARIES.purple);
  const r = document.documentElement;
  r.style.setProperty('--primary', p.c);
  r.style.setProperty('--primary-hover', p.hover);
  r.style.setProperty('--primary-soft', p.soft);
  r.style.setProperty('--primary-soft-fg', p.softFg);
  r.style.setProperty('--primary-fg', isDark ? 'oklch(0.14 0.006 264)' : 'oklch(0.99 0 0)');
  document.body.className = `density-${t.density}`;
}

function Sidebar({ current, goto }: { current: string; goto: (k: string) => void }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo"><I.Logo size={16} color="white"/></div>
        <div><div>He4rtLabs</div><div className="sub">Hub de carreira</div></div>
      </div>
      <div className="sidebar-section" style={{flex:1,overflowY:'auto'}}>
        <div className="sidebar-label">Navegação</div>
        {NAV.map(n => (
          <button key={n.key} className={`nav-item ${current === n.key ? 'active' : ''}`} onClick={() => goto(n.key)}>
            {n.icon}<span>{n.label}</span>
            {n.badge && <span className="badge">{n.badge}</span>}
          </button>
        ))}
      </div>
      <div className="sidebar-footer">
        <Avatar name={ME.name} color={ME.color} size="sm"/>
        <div style={{flex:1,minWidth:0}}>
          <div className="text-sm font-semibold truncate">{ME.name}</div>
          <div className="text-xs text-subtle truncate">{ME.role}</div>
        </div>
        <Button variant="ghost" size="sm" icon={<I.Settings size={14}/>}/>
      </div>
    </aside>
  );
}

function TopBar({ meta, goto, onToggleTweaks, darkMode, onToggleDark }: {
  meta: ScreenMeta; goto: (k: string) => void; onToggleTweaks: () => void; darkMode: boolean; onToggleDark: () => void;
}) {
  return (
    <div className="topbar">
      <div>
        {meta.back && <button className="btn btn-ghost btn-sm" onClick={() => goto(meta.back!)} style={{marginBottom:4,paddingLeft:0}}><I.ChevronLeft size={14}/> {meta.backLabel}</button>}
        <div className="topbar-title"><h1>{typeof meta.title === 'function' ? meta.title() : meta.title}</h1>{meta.sub && <p>{meta.sub}</p>}</div>
      </div>
      <div className="topbar-right">
        {meta.actions?.map((a,i) => <Button key={i} variant={a.variant} icon={a.icon}>{a.label}</Button>)}
        <Button variant="ghost" size="sm" icon={<I.Bell size={14}/>} className="notif-dot" title="Notificações"/>
        <Button variant="ghost" size="sm" icon={darkMode ? <I.Sun size={14}/> : <I.Moon size={14}/>} onClick={onToggleDark} title={darkMode ? 'Modo claro' : 'Modo escuro'}/>
        <Button variant="ghost" size="sm" icon={<I.Sliders size={14}/>} onClick={onToggleTweaks} title="Tweaks"/>
      </div>
    </div>
  );
}

function TweaksPanel({ open, onClose, tweaks, setTweaks }: {
  open: boolean; onClose: () => void;
  tweaks: { primary: string; density: string }; setTweaks: (t: { primary: string; density: string }) => void;
}) {
  const save = (patch: Partial<{ primary: string; density: string }>) => {
    const next = {...tweaks,...patch};
    setTweaks(next);
    applyTweaks(next);
  };
  return (
    <div className={`tweaks-panel ${open ? 'open' : ''}`}>
      <h4>Tweaks <button className="btn btn-ghost btn-sm btn-icon" onClick={onClose}><I.X size={14}/></button></h4>
      <div className="tweak-row"><div className="label">Cor primária</div><div className="swatch-row">{Object.entries(PRIMARIES).map(([k,v]) => <button key={k} className={`swatch ${tweaks.primary===k?'selected':''}`} style={{background:v.c}} onClick={()=>save({primary:k})} title={k}/>)}</div></div>
      <div className="tweak-row"><div className="label">Densidade</div><div className="seg">{['compact','comfortable','cozy'].map(d => <button key={d} className={tweaks.density===d?'active':''} onClick={()=>save({density:d})}>{d==='compact'?'Densa':d==='comfortable'?'Confort':'Arejada'}</button>)}</div></div>
    </div>
  );
}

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
    'm-perfil': <PerfilMember/>,
    'm-vagas': <VagasMember goto={goto}/>,
    'm-vaga': <VagaDetail goto={goto}/>,
    'm-propostas': <PropostasMember/>,
    'm-trilhas': <TrilhasMember/>,
    'm-ranking': <RankingScreen/>,
    'm-lab': <LaboratorioScreen/>,
    'm-artigos': <ArtigosScreen/>,
    'm-comp': <CompeticoesScreen/>,
    'm-eventos': <EventosScreen/>,
  };

  return (
    <div className="app" data-screen-label={screen}>
      <Sidebar current={screen} goto={goto}/>
      <main className="main">
        <TopBar meta={meta} goto={goto} onToggleTweaks={() => setTweaksOpen(o => !o)} darkMode={darkMode} onToggleDark={toggleDark}/>
        <div className="content" key={screen}>{SCREENS[screen]}</div>
      </main>
      <TweaksPanel open={tweaksOpen} onClose={() => setTweaksOpen(false)} tweaks={tweaks} setTweaks={setTweaks}/>
    </div>
  );
}
