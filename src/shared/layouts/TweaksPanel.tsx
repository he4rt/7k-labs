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
