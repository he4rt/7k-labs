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
        {meta.back && onBack && <button className="btn btn-ghost btn-sm" onClick={() => onBack(meta.back!)} style={{marginBottom:4,paddingLeft:0}}><I.ChevronLeft size={14}/> {meta.backLabel}</button>}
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
