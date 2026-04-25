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
