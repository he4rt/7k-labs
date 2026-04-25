import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import type { NavItem, SidebarUser } from './Sidebar';
import { TopBar } from './TopBar';
import type { ScreenMeta } from './TopBar';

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
  overlay?: ReactNode;
}

export function AppShell({
  navItems, currentScreen, onNavigate, user,
  meta, darkMode, onToggleDark, onToggleTweaks,
  children, overlay,
}: AppShellProps) {
  return (
    <div className="app" data-screen-label={currentScreen}>
      <Sidebar items={navItems} current={currentScreen} onNavigate={onNavigate} user={user}/>
      <main className="main">
        <TopBar meta={meta} onBack={onNavigate} darkMode={darkMode} onToggleDark={onToggleDark} onToggleTweaks={onToggleTweaks}/>
        <div className="content" key={currentScreen}>{children}</div>
      </main>
      {overlay}
    </div>
  );
}
