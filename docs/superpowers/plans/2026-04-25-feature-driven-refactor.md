# Feature-Driven Architecture Refactor — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the monolithic He4rtLabs prototype into a feature-driven architecture with shared agnostic UI components and isolated feature modules.

**Architecture:** Feature-driven with shared headless-ish components. `shared/` contains UI primitives, composed layout components, and layouts. `features/` contains 10 isolated feature modules (home, vagas, propostas, trilhas, ranking, lab, artigos, competicoes, eventos, perfil), each with `components/`, `data/`, `pages/`, and `types.ts`. Features own their data. App.tsx is a thin shell with useState routing.

**Tech Stack:** React 18, TypeScript, Vite

**Constraints:**
- Zero TypeScript errors after each task (`npx tsc --noEmit`)
- Identical browser rendering after each task
- Each task independently committable
- No new npm dependencies

---

## File Structure

### Files to Create

**Shared UI (moved from components/)**
- `src/shared/ui/icons.tsx` — icons (moved from `src/components/icons.tsx`)
- `src/shared/ui/primitives.tsx` — UI primitives (moved from `src/components/primitives.tsx`)
- `src/shared/ui/index.ts` — barrel export

**Shared Composed Components (new)**
- `src/shared/components/ListItemCard.tsx` — generic list-item card with left/title/meta/chips/right slots
- `src/shared/components/StatGrid.tsx` — grid of stat boxes
- `src/shared/components/FilterSidebar.tsx` — grouped checkbox/radio filters
- `src/shared/components/HeroBanner.tsx` — gradient hero banner
- `src/shared/components/StepProgress.tsx` — named-step progress bar
- `src/shared/components/TimelineCard.tsx` — card with colored left border + status + actions
- `src/shared/components/index.ts` — barrel export

**Shared Layouts (extracted from App.tsx)**
- `src/shared/layouts/Sidebar.tsx` — sidebar navigation
- `src/shared/layouts/TopBar.tsx` — top bar with title/actions
- `src/shared/layouts/TweaksPanel.tsx` — theme customization panel
- `src/shared/layouts/AppShell.tsx` — full app shell (grid + sidebar + topbar + content)
- `src/shared/layouts/index.ts` — barrel export

**Shared Types**
- `src/shared/types/index.ts` — ME type, shared data (ME, RECRUITER, CANDIDATES)

**Features (10 features, each with components/data/pages/index.ts)**
- `src/features/home/pages/HomePage.tsx`
- `src/features/home/index.ts`
- `src/features/vagas/components/SponsoredJobs.tsx`
- `src/features/vagas/data/jobs.ts`
- `src/features/vagas/types.ts`
- `src/features/vagas/pages/VagasPage.tsx`
- `src/features/vagas/pages/VagaDetailPage.tsx`
- `src/features/vagas/index.ts`
- `src/features/propostas/components/AppliedJobsTab.tsx`
- `src/features/propostas/data/propostas.ts`
- `src/features/propostas/types.ts`
- `src/features/propostas/pages/PropostasPage.tsx`
- `src/features/propostas/index.ts`
- `src/features/trilhas/data/tracks.ts`
- `src/features/trilhas/types.ts`
- `src/features/trilhas/pages/TrilhasPage.tsx`
- `src/features/trilhas/index.ts`
- `src/features/ranking/data/ranking.ts`
- `src/features/ranking/types.ts`
- `src/features/ranking/pages/RankingPage.tsx`
- `src/features/ranking/index.ts`
- `src/features/lab/data/labs.ts`
- `src/features/lab/pages/LabPage.tsx`
- `src/features/lab/index.ts`
- `src/features/artigos/components/MonthlyInsights.tsx`
- `src/features/artigos/data/articles.ts`
- `src/features/artigos/pages/ArtigosPage.tsx`
- `src/features/artigos/index.ts`
- `src/features/competicoes/data/competitions.ts`
- `src/features/competicoes/pages/CompeticoesPage.tsx`
- `src/features/competicoes/index.ts`
- `src/features/eventos/components/EventsCalendarSection.tsx`
- `src/features/eventos/data/events.ts`
- `src/features/eventos/types.ts`
- `src/features/eventos/pages/EventosPage.tsx`
- `src/features/eventos/index.ts`
- `src/features/perfil/components/SkillsCard.tsx`
- `src/features/perfil/components/BadgesCard.tsx`
- `src/features/perfil/components/ExperienceCard.tsx`
- `src/features/perfil/components/ProjectsCard.tsx`
- `src/features/perfil/components/CertificationsCard.tsx`
- `src/features/perfil/components/ProfileScoreCard.tsx`
- `src/features/perfil/pages/PerfilPage.tsx`
- `src/features/perfil/index.ts`

### Files to Modify
- `src/App.tsx` — replace inline layouts with AppShell, update imports to features
- `src/main.tsx` — no changes needed

### Files to Delete (after migration complete)
- `src/screens/screens-member.tsx`
- `src/components/icons.tsx`
- `src/components/primitives.tsx`
- `src/data/index.ts`

---

## Task 1: Move UI primitives to shared/ui/

**Files:**
- Create: `src/shared/ui/icons.tsx`
- Create: `src/shared/ui/primitives.tsx`
- Create: `src/shared/ui/index.ts`
- Modify: `src/screens/screens-member.tsx:1-4`
- Modify: `src/App.tsx:2-3`

This task moves existing files to their new location and updates all import paths. No functional changes.

- [ ] **Step 1: Create shared/ui/ directory and copy files**

```bash
mkdir -p src/shared/ui
cp src/components/icons.tsx src/shared/ui/icons.tsx
cp src/components/primitives.tsx src/shared/ui/primitives.tsx
```

- [ ] **Step 2: Create barrel export**

Create `src/shared/ui/index.ts`:
```ts
export { I } from './icons';
export {
  Chip, Avatar, Button, Card, Progress, MatchScore,
  DatePill, Tabs, StatusChip, MiniCalendar, PlatformIcon,
} from './primitives';
```

- [ ] **Step 3: Update imports in screens-member.tsx**

Change lines 2-3 from:
```ts
import { I } from '../components/icons';
import { Chip, Avatar, Button, Card, Progress, MatchScore, DatePill, Tabs, StatusChip, MiniCalendar, PlatformIcon } from '../components/primitives';
```
To:
```ts
import { I } from '../shared/ui/icons';
import { Chip, Avatar, Button, Card, Progress, MatchScore, DatePill, Tabs, StatusChip, MiniCalendar, PlatformIcon } from '../shared/ui/primitives';
```

- [ ] **Step 4: Update imports in App.tsx**

Change lines 2-3 from:
```ts
import { I } from './components/icons';
import { Avatar, Button, Chip } from './components/primitives';
```
To:
```ts
import { I } from './shared/ui/icons';
import { Avatar, Button, Chip } from './shared/ui/primitives';
```

- [ ] **Step 5: Delete old files**

```bash
rm -rf src/components/
```

- [ ] **Step 6: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK` with exit code 0.

- [ ] **Step 7: Commit**

```bash
git add src/shared/ui/ src/screens/screens-member.tsx src/App.tsx
git add -u src/components/
git commit -m "refactor: move UI primitives to shared/ui/"
```

---

## Task 2: Extract layouts from App.tsx to shared/layouts/

**Files:**
- Create: `src/shared/layouts/Sidebar.tsx`
- Create: `src/shared/layouts/TopBar.tsx`
- Create: `src/shared/layouts/TweaksPanel.tsx`
- Create: `src/shared/layouts/AppShell.tsx`
- Create: `src/shared/layouts/index.ts`
- Modify: `src/App.tsx`

Extract the `Sidebar`, `TopBar`, `TweaksPanel` components and the theme constants/logic (`PRIMARIES`, `PRIMARIES_DARK`, `applyTweaks`, `SCREEN_META`, `NAV`) into layout files. App.tsx becomes a thin shell.

- [ ] **Step 1: Create Sidebar.tsx**

Create `src/shared/layouts/Sidebar.tsx`:
```tsx
import type { ReactNode } from 'react';
import { I } from '../ui/icons';
import { Avatar, Button } from '../ui/primitives';

export interface NavItem {
  key: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

export interface SidebarUser {
  name: string;
  role: string;
  color: number;
}

interface SidebarProps {
  items: NavItem[];
  current: string;
  onNavigate: (key: string) => void;
  user: SidebarUser;
}

export function Sidebar({ items, current, onNavigate, user }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo"><I.Logo size={16} color="white"/></div>
        <div><div>He4rtLabs</div><div className="sub">Hub de carreira</div></div>
      </div>
      <div className="sidebar-section" style={{flex:1,overflowY:'auto'}}>
        <div className="sidebar-label">Navegação</div>
        {items.map(n => (
          <button key={n.key} className={`nav-item ${current === n.key ? 'active' : ''}`} onClick={() => onNavigate(n.key)}>
            {n.icon}<span>{n.label}</span>
            {n.badge && <span className="badge">{n.badge}</span>}
          </button>
        ))}
      </div>
      <div className="sidebar-footer">
        <Avatar name={user.name} color={user.color} size="sm"/>
        <div style={{flex:1,minWidth:0}}>
          <div className="text-sm font-semibold truncate">{user.name}</div>
          <div className="text-xs text-subtle truncate">{user.role}</div>
        </div>
        <Button variant="ghost" size="sm" icon={<I.Settings size={14}/>}/>
      </div>
    </aside>
  );
}
```

- [ ] **Step 2: Create TopBar.tsx**

Create `src/shared/layouts/TopBar.tsx`:
```tsx
import type { ReactNode } from 'react';
import { I } from '../ui/icons';
import { Button } from '../ui/primitives';

export interface ScreenMeta {
  title: string | (() => string);
  sub?: string;
  back?: string;
  backLabel?: string;
  actions?: { label: string; variant: string; icon?: ReactNode }[];
}

interface TopBarProps {
  meta: ScreenMeta;
  onBack?: (key: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onToggleTweaks: () => void;
}

export function TopBar({ meta, onBack, darkMode, onToggleDark, onToggleTweaks }: TopBarProps) {
  return (
    <div className="topbar">
      <div>
        {meta.back && onBack && (
          <button className="btn btn-ghost btn-sm" onClick={() => onBack(meta.back!)} style={{marginBottom:4,paddingLeft:0}}>
            <I.ChevronLeft size={14}/> {meta.backLabel}
          </button>
        )}
        <div className="topbar-title">
          <h1>{typeof meta.title === 'function' ? meta.title() : meta.title}</h1>
          {meta.sub && <p>{meta.sub}</p>}
        </div>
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
```

- [ ] **Step 3: Create TweaksPanel.tsx**

Create `src/shared/layouts/TweaksPanel.tsx`:
```tsx
import { I } from '../ui/icons';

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

export function applyTweaks(t: { primary: string; density: string }) {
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

interface TweaksPanelProps {
  open: boolean;
  onClose: () => void;
  tweaks: { primary: string; density: string };
  setTweaks: (t: { primary: string; density: string }) => void;
}

export function TweaksPanel({ open, onClose, tweaks, setTweaks }: TweaksPanelProps) {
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
```

- [ ] **Step 4: Create AppShell.tsx**

Create `src/shared/layouts/AppShell.tsx`:
```tsx
import type { ReactNode } from 'react';
import { Sidebar, type NavItem, type SidebarUser } from './Sidebar';
import { TopBar, type ScreenMeta } from './TopBar';

interface AppShellProps {
  navItems: NavItem[];
  currentScreen: string;
  onNavigate: (key: string) => void;
  user: SidebarUser;
  meta: ScreenMeta;
  darkMode: boolean;
  onToggleDark: () => void;
  onToggleTweaks: () => void;
  children: ReactNode;
}

export function AppShell({
  navItems, currentScreen, onNavigate, user,
  meta, darkMode, onToggleDark, onToggleTweaks, children,
}: AppShellProps) {
  return (
    <div className="app" data-screen-label={currentScreen}>
      <Sidebar items={navItems} current={currentScreen} onNavigate={onNavigate} user={user}/>
      <main className="main">
        <TopBar meta={meta} onBack={onNavigate} darkMode={darkMode} onToggleDark={onToggleDark} onToggleTweaks={onToggleTweaks}/>
        <div className="content" key={currentScreen}>{children}</div>
      </main>
    </div>
  );
}
```

- [ ] **Step 5: Create barrel export**

Create `src/shared/layouts/index.ts`:
```ts
export { AppShell } from './AppShell';
export { Sidebar, type NavItem, type SidebarUser } from './Sidebar';
export { TopBar, type ScreenMeta } from './TopBar';
export { TweaksPanel, applyTweaks } from './TweaksPanel';
```

- [ ] **Step 6: Rewrite App.tsx to use layout components**

Replace entire `src/App.tsx` with:
```tsx
import { useState, useEffect, type ReactNode } from 'react';
import { I } from './shared/ui/icons';
import { AppShell, type NavItem, type ScreenMeta } from './shared/layouts';
import { TweaksPanel, applyTweaks } from './shared/layouts/TweaksPanel';
import { ME } from './data';
import {
  HomeMember, VagasMember, VagaDetail, PropostasMember,
  TrilhasMember, RankingScreen, LaboratorioScreen,
  ArtigosScreen, CompeticoesScreen, EventosScreen, PerfilMember,
} from './screens/screens-member';

const TWEAKS_DEFAULT = { primary: 'rose', density: 'compact' };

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

const USER = { name: ME.name, role: ME.role, color: ME.color };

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
    <>
      <AppShell
        navItems={NAV}
        currentScreen={screen}
        onNavigate={goto}
        user={USER}
        meta={meta}
        darkMode={darkMode}
        onToggleDark={toggleDark}
        onToggleTweaks={() => setTweaksOpen(o => !o)}
      >
        {SCREENS[screen]}
      </AppShell>
      <TweaksPanel open={tweaksOpen} onClose={() => setTweaksOpen(false)} tweaks={tweaks} setTweaks={setTweaks}/>
    </>
  );
}
```

- [ ] **Step 7: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK` with exit code 0.

- [ ] **Step 8: Commit**

```bash
git add src/shared/layouts/
git add src/App.tsx
git commit -m "refactor: extract layouts to shared/layouts/"
```

---

## Task 3: Create shared/types/ and split data across features

**Files:**
- Create: `src/shared/types/index.ts`
- Create: `src/features/vagas/data/jobs.ts`
- Create: `src/features/propostas/data/propostas.ts`
- Create: `src/features/trilhas/data/tracks.ts`
- Create: `src/features/eventos/data/events.ts`
- Create: `src/features/ranking/data/ranking.ts`
- Modify: `src/screens/screens-member.tsx:4`
- Delete: `src/data/index.ts`

Move `ME`, `RECRUITER`, `CANDIDATES` to shared types. Move domain data to feature-specific data files. Update the single import in screens-member.tsx.

- [ ] **Step 1: Create directory structure**

```bash
mkdir -p src/shared/types
mkdir -p src/features/{vagas/data,propostas/data,trilhas/data,eventos/data,ranking/data}
```

- [ ] **Step 2: Create shared/types/index.ts**

Create `src/shared/types/index.ts` — copy `ME`, `RECRUITER`, `CANDIDATES` from `src/data/index.ts`:
```ts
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
```

- [ ] **Step 3: Create feature data files**

Create `src/features/vagas/data/jobs.ts` — copy `JOBS` and `MY_JOBS` from `src/data/index.ts` (exact content, just add export).

Create `src/features/propostas/data/propostas.ts` — copy `PROPOSALS` and `CONVERSATIONS` from `src/data/index.ts`.

Create `src/features/trilhas/data/tracks.ts` — copy `TRACKS` and `EXPLORE_TRACKS` from `src/data/index.ts`.

Create `src/features/eventos/data/events.ts` — copy `EVENTS` from `src/data/index.ts`.

Create `src/features/ranking/data/ranking.ts` — copy `RANKING` from `src/data/index.ts`.

Each file should have only `export const` statements — copy the exact data from `src/data/index.ts` with no modifications.

- [ ] **Step 4: Update imports in screens-member.tsx**

Change line 4 from:
```ts
import { ME, PROPOSALS, JOBS, TRACKS, EXPLORE_TRACKS, EVENTS, RANKING } from '../data';
```
To:
```ts
import { ME } from '../shared/types';
import { JOBS } from '../features/vagas/data/jobs';
import { PROPOSALS } from '../features/propostas/data/propostas';
import { TRACKS, EXPLORE_TRACKS } from '../features/trilhas/data/tracks';
import { EVENTS } from '../features/eventos/data/events';
import { RANKING } from '../features/ranking/data/ranking';
```

- [ ] **Step 5: Update import in App.tsx**

Change line 4 from:
```ts
import { ME } from './data';
```
To:
```ts
import { ME } from './shared/types';
```

- [ ] **Step 6: Delete old data file**

```bash
rm -rf src/data/
```

- [ ] **Step 7: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK` with exit code 0.

- [ ] **Step 8: Commit**

```bash
git add src/shared/types/ src/features/ src/screens/screens-member.tsx src/App.tsx
git add -u src/data/
git commit -m "refactor: split data across shared/types and feature data files"
```

---

## Task 4: Extract feature — perfil (6 components + 1 page)

**Files:**
- Create: `src/features/perfil/components/SkillsCard.tsx`
- Create: `src/features/perfil/components/BadgesCard.tsx`
- Create: `src/features/perfil/components/ExperienceCard.tsx`
- Create: `src/features/perfil/components/ProjectsCard.tsx`
- Create: `src/features/perfil/components/CertificationsCard.tsx`
- Create: `src/features/perfil/components/ProfileScoreCard.tsx`
- Create: `src/features/perfil/pages/PerfilPage.tsx`
- Create: `src/features/perfil/index.ts`
- Modify: `src/screens/screens-member.tsx` (remove lines 2214-2745, update export)
- Modify: `src/App.tsx` (update import)

This is the largest feature by component count. Extract all 7 functions (`SkillsCard`, `BadgesCard`, `ExperienceCard`, `ProjectsCard`, `CertificationsCard`, `ProfileScoreCard`, `PerfilMember`) into the perfil feature.

- [ ] **Step 1: Create directory**

```bash
mkdir -p src/features/perfil/{components,pages}
```

- [ ] **Step 2: Extract component files**

For each component, create a new file in `src/features/perfil/components/`. Each file needs:
1. `import { useState } from 'react';` (where used)
2. `import { I } from '../../../shared/ui/icons';`
3. `import { ... } from '../../../shared/ui/primitives';` (only the primitives used by that component)
4. `import { ME } from '../../../shared/types';` (only where ME is used)
5. `export function ComponentName() { ... }` — exact body from screens-member.tsx

**SkillsCard.tsx** — copy function `SkillsCard` (lines 2214-2280) from screens-member.tsx. It uses `useState`, `I`, `Chip`, `Button`, and calls `BadgesCard` internally. Import `BadgesCard` from `./BadgesCard`.

**BadgesCard.tsx** — copy function `BadgesCard` (lines 2282-2356) from screens-member.tsx. Uses `useState`, `I`, `Chip`, `Button`, `Card`, `Avatar`.

**ExperienceCard.tsx** — copy function `ExperienceCard` (lines 2358-2394) from screens-member.tsx. Uses `I`, `Chip`, `Button`, `Card`.

**ProjectsCard.tsx** — copy function `ProjectsCard` (lines 2396-2436) from screens-member.tsx. Uses `I`, `Chip`, `Card`, `Button`.

**CertificationsCard.tsx** — copy function `CertificationsCard` (lines 2438-2474) from screens-member.tsx. Uses `I`, `Chip`, `Button`, `Card`.

**ProfileScoreCard.tsx** — copy function `ProfileScoreCard` (lines 2476-2542) from screens-member.tsx. Uses `I`, `Card`.

- [ ] **Step 3: Create PerfilPage.tsx**

Create `src/features/perfil/pages/PerfilPage.tsx` — copy function `PerfilMember` (lines 2544-2743) from screens-member.tsx. Import components from `../components/`. Import primitives from `../../../shared/ui/primitives`. Import `ME` from `../../../shared/types`. Export as `PerfilPage`.

- [ ] **Step 4: Create barrel export**

Create `src/features/perfil/index.ts`:
```ts
export { PerfilPage } from './pages/PerfilPage';
```

- [ ] **Step 5: Update screens-member.tsx**

Remove the perfil functions (lines 2214-2743) from screens-member.tsx. Update the export line to remove `PerfilMember`:
```ts
export { HomeMember, VagasMember, VagaDetail, PropostasMember, TrilhasMember, RankingScreen, LaboratorioScreen, ArtigosScreen, CompeticoesScreen, EventosScreen };
```

- [ ] **Step 6: Update App.tsx**

Change the import from screens-member to remove `PerfilMember`, and add import from perfil feature:
```ts
import { PerfilPage } from './features/perfil';
```
Update the SCREENS map:
```ts
'm-perfil': <PerfilPage/>,
```

- [ ] **Step 7: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK` with exit code 0.

- [ ] **Step 8: Commit**

```bash
git add src/features/perfil/
git add src/screens/screens-member.tsx src/App.tsx
git commit -m "refactor: extract perfil feature (6 components + page)"
```

---

## Task 5: Extract feature — ranking

**Files:**
- Create: `src/features/ranking/pages/RankingPage.tsx`
- Create: `src/features/ranking/index.ts`
- Modify: `src/screens/screens-member.tsx` (remove RankingScreen, lines 1249-1474)
- Modify: `src/App.tsx`

- [ ] **Step 1: Create directory and extract**

```bash
mkdir -p src/features/ranking/pages
```

Create `src/features/ranking/pages/RankingPage.tsx` — copy function `RankingScreen` (lines 1249-1474) from screens-member.tsx. Add imports for `useState`, `useRef`, `useEffect`, `I`, primitives (`Chip`, `Avatar`, `Button`, `Card`, `Progress`), `ME` from shared/types, `RANKING` from `../data/ranking`. Export as `RankingPage`.

- [ ] **Step 2: Create barrel export**

Create `src/features/ranking/index.ts`:
```ts
export { RankingPage } from './pages/RankingPage';
```

- [ ] **Step 3: Update screens-member.tsx**

Remove `RankingScreen` function (lines 1249-1474). Remove `RANKING` from the data import (already moved). Remove `RankingScreen` from the export line.

- [ ] **Step 4: Update App.tsx**

Add `import { RankingPage } from './features/ranking';` and change `'m-ranking': <RankingScreen/>,` to `'m-ranking': <RankingPage/>,`. Remove `RankingScreen` from the screens-member import.

- [ ] **Step 5: Verify and commit**

```bash
npx tsc --noEmit && echo "OK"
git add src/features/ranking/ src/screens/screens-member.tsx src/App.tsx
git commit -m "refactor: extract ranking feature"
```

---

## Task 6: Extract feature — eventos

**Files:**
- Create: `src/features/eventos/components/EventsCalendarSection.tsx`
- Create: `src/features/eventos/pages/EventosPage.tsx`
- Create: `src/features/eventos/index.ts`
- Modify: `src/screens/screens-member.tsx` (remove EventsCalendarSection + EventosScreen)
- Modify: `src/App.tsx`

- [ ] **Step 1: Create directories and extract**

```bash
mkdir -p src/features/eventos/{components,pages}
```

Create `src/features/eventos/components/EventsCalendarSection.tsx` — copy function `EventsCalendarSection` (lines 44-90) from screens-member.tsx. Add appropriate imports. This component receives `goto` prop. Export it.

Create `src/features/eventos/pages/EventosPage.tsx` — copy function `EventosScreen` (lines 1970-2212) from screens-member.tsx. Import `EVENTS` from `../data/events`, primitives, `I`. Export as `EventosPage`.

- [ ] **Step 2: Create barrel**

Create `src/features/eventos/index.ts`:
```ts
export { EventosPage } from './pages/EventosPage';
export { EventsCalendarSection } from './components/EventsCalendarSection';
```

- [ ] **Step 3: Update screens-member.tsx and App.tsx**

Remove `EventsCalendarSection` and `EventosScreen` from screens-member.tsx. In `HomeMember`, import `EventsCalendarSection` from the eventos feature instead (this creates a cross-feature dependency — acceptable because home is a dashboard that aggregates other features).

Update App.tsx: add `import { EventosPage } from './features/eventos';`, update SCREENS map.

- [ ] **Step 4: Verify and commit**

```bash
npx tsc --noEmit && echo "OK"
git add src/features/eventos/ src/screens/screens-member.tsx src/App.tsx
git commit -m "refactor: extract eventos feature"
```

---

## Task 7: Extract feature — artigos

**Files:**
- Create: `src/features/artigos/components/MonthlyInsights.tsx`
- Create: `src/features/artigos/data/articles.ts`
- Create: `src/features/artigos/pages/ArtigosPage.tsx`
- Create: `src/features/artigos/index.ts`

Same pattern: extract `MonthlyInsights` (lines 1551-1598) and `ArtigosScreen` (lines 1600-1867). MonthlyInsights is only used inside ArtigosScreen. Create `data/articles.ts` for any inline article data arrays defined inside ArtigosScreen.

- [ ] **Step 1-4: Extract, barrel, update screens-member + App, verify and commit**

Follow same pattern as Tasks 5-6. Export as `ArtigosPage`.

```bash
git commit -m "refactor: extract artigos feature"
```

---

## Task 8: Extract feature — competicoes

**Files:**
- Create: `src/features/competicoes/data/competitions.ts`
- Create: `src/features/competicoes/pages/CompeticoesPage.tsx`
- Create: `src/features/competicoes/index.ts`

Extract `CompeticoesScreen` (lines 1869-1968). Inline data (COMPETITIONS, PAST) moves to `data/competitions.ts`.

- [ ] **Step 1-4: Extract, barrel, update, verify and commit**

```bash
git commit -m "refactor: extract competicoes feature"
```

---

## Task 9: Extract feature — lab

**Files:**
- Create: `src/features/lab/data/labs.ts`
- Create: `src/features/lab/pages/LabPage.tsx`
- Create: `src/features/lab/index.ts`

Extract `LaboratorioScreen` (lines 1476-1549). Inline LABS data moves to `data/labs.ts`.

- [ ] **Step 1-4: Extract, barrel, update, verify and commit**

```bash
git commit -m "refactor: extract lab feature"
```

---

## Task 10: Extract feature — trilhas

**Files:**
- Create: `src/features/trilhas/pages/TrilhasPage.tsx`
- Create: `src/features/trilhas/index.ts`

Extract `TrilhasMember` (lines 951-1247). Uses `TRACKS` and `EXPLORE_TRACKS` from `../data/tracks`.

- [ ] **Step 1-4: Extract, barrel, update, verify and commit**

```bash
git commit -m "refactor: extract trilhas feature"
```

---

## Task 11: Extract feature — propostas

**Files:**
- Create: `src/features/propostas/components/AppliedJobsTab.tsx`
- Create: `src/features/propostas/pages/PropostasPage.tsx`
- Create: `src/features/propostas/index.ts`

Extract `AppliedJobsTab` (lines 618-722) and `PropostasMember` (lines 724-949). Uses `PROPOSALS` from `../data/propostas`.

- [ ] **Step 1-4: Extract, barrel, update, verify and commit**

```bash
git commit -m "refactor: extract propostas feature"
```

---

## Task 12: Extract feature — vagas

**Files:**
- Create: `src/features/vagas/pages/VagasPage.tsx`
- Create: `src/features/vagas/pages/VagaDetailPage.tsx`
- Create: `src/features/vagas/index.ts`

Extract `VagasMember` (lines 380-522) and `VagaDetail` (lines 524-616). Uses `JOBS` from `../data/jobs`.

- [ ] **Step 1-4: Extract, barrel, update, verify and commit**

```bash
git commit -m "refactor: extract vagas feature"
```

---

## Task 13: Extract feature — home (last, depends on all others)

**Files:**
- Create: `src/features/home/pages/HomePage.tsx`
- Create: `src/features/home/index.ts`
- Delete: `src/screens/screens-member.tsx`

Extract `HomeMember` (lines 93-378). This component cross-references data from other features (PROPOSALS, JOBS, TRACKS) and uses `EventsCalendarSection` from eventos. These cross-feature imports are acceptable for a dashboard page.

- [ ] **Step 1: Create directory and extract**

```bash
mkdir -p src/features/home/pages
```

Create `src/features/home/pages/HomePage.tsx` — copy `HomeMember` function. Import from:
- `../../../shared/ui/icons` and `../../../shared/ui/primitives`
- `../../../shared/types` (ME)
- `../../vagas/data/jobs` (JOBS)
- `../../propostas/data/propostas` (PROPOSALS)
- `../../trilhas/data/tracks` (TRACKS)
- `../../eventos` (EventsCalendarSection)

Export as `HomePage`.

- [ ] **Step 2: Create barrel**

Create `src/features/home/index.ts`:
```ts
export { HomePage } from './pages/HomePage';
```

- [ ] **Step 3: Delete screens-member.tsx**

```bash
rm src/screens/screens-member.tsx
rmdir src/screens/
```

- [ ] **Step 4: Update App.tsx — final version**

Replace all screens-member imports with feature imports:
```tsx
import { HomePage } from './features/home';
import { VagasPage, VagaDetailPage } from './features/vagas';
import { PropostasPage } from './features/propostas';
import { TrilhasPage } from './features/trilhas';
import { RankingPage } from './features/ranking';
import { LabPage } from './features/lab';
import { ArtigosPage } from './features/artigos';
import { CompeticoesPage } from './features/competicoes';
import { EventosPage } from './features/eventos';
import { PerfilPage } from './features/perfil';
```

Update SCREENS map:
```tsx
const SCREENS: Record<string, ReactNode> = {
  'm-home': <HomePage goto={goto}/>,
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
```

- [ ] **Step 5: Verify**

```bash
npx tsc --noEmit && echo "OK"
```
Expected: `OK` with exit code 0.

- [ ] **Step 6: Commit**

```bash
git add src/features/home/
git add -u src/screens/
git add src/App.tsx
git commit -m "refactor: extract home feature, delete monolithic screens-member.tsx"
```

---

## Task 14: Create shared composed components — ListItemCard

**Files:**
- Create: `src/shared/components/ListItemCard.tsx`
- Create: `src/shared/components/index.ts`

The most repeated pattern in the codebase. Build it agnostic.

- [ ] **Step 1: Create ListItemCard**

Create `src/shared/components/ListItemCard.tsx`:
```tsx
import type { ReactNode, CSSProperties } from 'react';

export interface MetaItem {
  icon?: ReactNode;
  text: string;
}

export interface ChipItem {
  label: string;
  variant?: string;
}

interface ListItemCardProps {
  left?: ReactNode;
  title: string;
  subtitle?: string;
  meta?: MetaItem[];
  chips?: ChipItem[];
  right?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ListItemCard({
  left, title, subtitle, meta, chips, right, footer,
  onClick, bordered = true, className = '', style,
}: ListItemCardProps) {
  return (
    <div
      className={`row ${bordered ? 'bordered' : ''} ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : undefined, marginBottom: 6, ...style }}
    >
      {left}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="font-semibold text-sm truncate">{title}</div>
        {subtitle && <div className="text-xs text-muted">{subtitle}</div>}
        {meta && meta.length > 0 && (
          <div className="meta mt-1">
            {meta.map((m, i) => (
              <span key={i}>{m.icon}{m.text}</span>
            ))}
          </div>
        )}
        {chips && chips.length > 0 && (
          <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
            {chips.map((c, i) => (
              <span key={i} className={`chip ${c.variant && c.variant !== 'default' ? c.variant : ''}`}>{c.label}</span>
            ))}
          </div>
        )}
        {footer}
      </div>
      {right}
    </div>
  );
}
```

- [ ] **Step 2: Create barrel**

Create `src/shared/components/index.ts`:
```ts
export { ListItemCard, type MetaItem, type ChipItem } from './ListItemCard';
```

- [ ] **Step 3: Verify and commit**

```bash
npx tsc --noEmit && echo "OK"
git add src/shared/components/
git commit -m "feat: add ListItemCard shared component"
```

---

## Task 15: Create shared composed components — StatGrid

**Files:**
- Create: `src/shared/components/StatGrid.tsx`
- Modify: `src/shared/components/index.ts`

- [ ] **Step 1: Create StatGrid**

Create `src/shared/components/StatGrid.tsx`:
```tsx
import type { ReactNode } from 'react';

export interface StatItem {
  label: string;
  value: string | number;
  sub?: string;
  trend?: ReactNode;
}

interface StatGridProps {
  items: StatItem[];
  columns?: number;
  className?: string;
}

export function StatGrid({ items, columns = 4, className = '' }: StatGridProps) {
  return (
    <div
      className={className}
      style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12 }}
    >
      {items.map((s, i) => (
        <div key={i} className="stat">
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          {(s.sub || s.trend) && (
            <div className="stat-sub" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {s.sub && <span>{s.sub}</span>}
              {s.trend}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Update barrel and commit**

Add to `src/shared/components/index.ts`:
```ts
export { StatGrid, type StatItem } from './StatGrid';
```

```bash
npx tsc --noEmit && echo "OK"
git add src/shared/components/
git commit -m "feat: add StatGrid shared component"
```

---

## Task 16: Create shared composed components — HeroBanner, FilterSidebar, StepProgress, TimelineCard

**Files:**
- Create: `src/shared/components/HeroBanner.tsx`
- Create: `src/shared/components/FilterSidebar.tsx`
- Create: `src/shared/components/StepProgress.tsx`
- Create: `src/shared/components/TimelineCard.tsx`
- Modify: `src/shared/components/index.ts`

- [ ] **Step 1: Create HeroBanner**

Create `src/shared/components/HeroBanner.tsx`:
```tsx
import type { ReactNode, CSSProperties } from 'react';

interface HeroBannerProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  gradient?: { from: string; to: string };
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function HeroBanner({ title, description, actions, gradient, children, className = '', style }: HeroBannerProps) {
  const bg = gradient
    ? `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`
    : 'linear-gradient(135deg, oklch(0.22 0.10 295), oklch(0.18 0.06 260))';
  return (
    <div className={className} style={{ background: bg, borderRadius: 'var(--r-lg)', padding: '32px 36px', position: 'relative', overflow: 'hidden', ...style }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 80% 30%, oklch(0.35 0.16 295 / 0.4), transparent 50%), radial-gradient(circle at 20% 80%, oklch(0.30 0.12 235 / 0.3), transparent 50%)' }} />
      <div style={{ position: 'relative' }}>
        <div className="font-heading font-bold text-2xl" style={{ color: 'white', marginBottom: 6 }}>{title}</div>
        {description && <div style={{ color: 'oklch(0.75 0.03 264)', fontSize: 13, lineHeight: 1.5, maxWidth: 500, marginBottom: 16 }}>{description}</div>}
        {actions}
        {children}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create FilterSidebar**

Create `src/shared/components/FilterSidebar.tsx`:
```tsx
export interface FilterGroup {
  label: string;
  type: 'checkbox' | 'radio';
  options: string[];
  selected?: number[];
  name?: string;
}

interface FilterSidebarProps {
  groups: FilterGroup[];
  onClear?: () => void;
  className?: string;
}

export function FilterSidebar({ groups, onClear, className = '' }: FilterSidebarProps) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">Filtros</div>
        {onClear && <a className="text-xs text-primary-c font-semibold" style={{ cursor: 'pointer' }} onClick={onClear}>Limpar</a>}
      </div>
      {groups.map((g, i) => (
        <div key={i} className="mb-4">
          <div className="text-xs text-subtle font-semibold mb-2" style={{ textTransform: 'uppercase', letterSpacing: '.05em' }}>{g.label}</div>
          {g.options.map((o, j) => (
            <label key={j} className="flex items-center gap-2 mb-1" style={{ cursor: 'pointer', fontSize: 13 }}>
              <input
                type={g.type}
                name={g.type === 'radio' ? (g.name || g.label) : undefined}
                defaultChecked={g.selected?.includes(j)}
                style={{ accentColor: 'var(--primary)' }}
              />
              {o}
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Create StepProgress**

Create `src/shared/components/StepProgress.tsx`:
```tsx
import { I } from '../ui/icons';

interface StepProgressProps {
  steps: string[];
  current: number;
  className?: string;
}

export function StepProgress({ steps, current, className = '' }: StepProgressProps) {
  return (
    <div className={className} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div style={{ position: 'absolute', top: 12, left: '10%', right: '10%', height: 3, background: 'var(--border)', borderRadius: 999, zIndex: 0 }} />
      <div style={{ position: 'absolute', top: 12, left: '10%', height: 3, background: 'var(--primary)', borderRadius: 999, zIndex: 1, width: `${Math.min(100, (current / (steps.length - 1)) * 80)}%`, transition: 'width .4s' }} />
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: `${100 / steps.length}%`, position: 'relative', zIndex: 2 }}>
            <div style={{
              width: active ? 26 : 22, height: active ? 26 : 22,
              borderRadius: '50%',
              background: done ? 'var(--primary)' : 'var(--surface)',
              border: active ? '3px solid var(--primary)' : done ? 'none' : '2px solid var(--border)',
              display: 'grid', placeItems: 'center',
              boxShadow: active ? '0 0 0 4px var(--primary-soft)' : 'none',
            }}>
              {done && <I.Check size={12} style={{ color: 'white' }} />}
              {active && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }} />}
            </div>
            <div className={`text-xs mt-2 ${active ? 'font-semibold' : done ? 'text-muted' : 'text-subtle'}`} style={{ textAlign: 'center', lineHeight: 1.3, maxWidth: 90 }}>
              {step}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 4: Create TimelineCard**

Create `src/shared/components/TimelineCard.tsx`:
```tsx
import type { ReactNode } from 'react';
import { Button } from '../ui/primitives';
import { Chip } from '../ui/primitives';

export interface TimelineAction {
  label: string;
  variant: string;
  icon?: ReactNode;
}

interface TimelineCardProps {
  color: string;
  title: string;
  subtitle?: string;
  status?: { label: string; variant: string };
  description?: string;
  descriptionBg?: string;
  descriptionFg?: string;
  actions?: TimelineAction[];
  left?: ReactNode;
  className?: string;
}

export function TimelineCard({
  color, title, subtitle, status, description, descriptionBg, descriptionFg,
  actions, left, className = '',
}: TimelineCardProps) {
  return (
    <div className={`card ${className}`} style={{ borderLeft: `3px solid ${color}` }}>
      <div className="flex items-center gap-3 mb-3">
        {left}
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold">{title}</span>
            {status && <Chip variant={status.variant}>{status.label}</Chip>}
          </div>
          {subtitle && <div className="text-sm text-muted">{subtitle}</div>}
        </div>
      </div>
      {description && (
        <div style={{
          padding: '10px 14px',
          background: descriptionBg || 'var(--surface-2)',
          borderRadius: 'var(--r-md)',
          marginBottom: 12,
        }}>
          <div className="text-xs" style={{ color: descriptionFg || 'var(--fg-muted)', lineHeight: 1.6 }}>{description}</div>
        </div>
      )}
      {actions && actions.length > 0 && (
        <div className="flex gap-2">
          {actions.map((act, i) => (
            <Button key={i} variant={act.variant} size="sm" icon={act.icon}>{act.label}</Button>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Update barrel**

Replace `src/shared/components/index.ts`:
```ts
export { ListItemCard, type MetaItem, type ChipItem } from './ListItemCard';
export { StatGrid, type StatItem } from './StatGrid';
export { HeroBanner } from './HeroBanner';
export { FilterSidebar, type FilterGroup } from './FilterSidebar';
export { StepProgress } from './StepProgress';
export { TimelineCard, type TimelineAction } from './TimelineCard';
```

- [ ] **Step 6: Verify and commit**

```bash
npx tsc --noEmit && echo "OK"
git add src/shared/components/
git commit -m "feat: add HeroBanner, FilterSidebar, StepProgress, TimelineCard shared components"
```

---

## Task 17: Final cleanup and verification

**Files:**
- Verify: all files in `src/`

- [ ] **Step 1: Verify no orphaned files**

```bash
find src/ -name "*.tsx" -o -name "*.ts" | sort
```

Expected: no files under `src/screens/`, `src/components/`, `src/data/`. All code lives in `src/shared/`, `src/features/`, `src/App.tsx`, `src/main.tsx`.

- [ ] **Step 2: Full type check**

```bash
npx tsc --noEmit && echo "OK"
```

- [ ] **Step 3: Dev server smoke test**

```bash
npx vite --port 5175 &
sleep 3
curl -s -o /dev/null -w "%{http_code}" http://localhost:5175/
```
Expected: `200`.

- [ ] **Step 4: Verify feature count**

```bash
ls -d src/features/*/
```
Expected: 10 directories (home, vagas, propostas, trilhas, ranking, lab, artigos, competicoes, eventos, perfil).

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: final cleanup after feature-driven refactor"
```

---

## Summary

| Task | Description | Commit |
|------|------------|--------|
| 1 | Move UI primitives to shared/ui/ | `refactor: move UI primitives to shared/ui/` |
| 2 | Extract layouts to shared/layouts/ | `refactor: extract layouts to shared/layouts/` |
| 3 | Split data across shared/types and features | `refactor: split data across shared/types and feature data files` |
| 4 | Extract perfil feature (7 files) | `refactor: extract perfil feature` |
| 5 | Extract ranking feature | `refactor: extract ranking feature` |
| 6 | Extract eventos feature | `refactor: extract eventos feature` |
| 7 | Extract artigos feature | `refactor: extract artigos feature` |
| 8 | Extract competicoes feature | `refactor: extract competicoes feature` |
| 9 | Extract lab feature | `refactor: extract lab feature` |
| 10 | Extract trilhas feature | `refactor: extract trilhas feature` |
| 11 | Extract propostas feature | `refactor: extract propostas feature` |
| 12 | Extract vagas feature | `refactor: extract vagas feature` |
| 13 | Extract home feature + delete monolith | `refactor: extract home feature` |
| 14 | Create ListItemCard shared component | `feat: add ListItemCard shared component` |
| 15 | Create StatGrid shared component | `feat: add StatGrid shared component` |
| 16 | Create remaining shared components | `feat: add HeroBanner, FilterSidebar, StepProgress, TimelineCard` |
| 17 | Final cleanup and verification | `chore: final cleanup` |
