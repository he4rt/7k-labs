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
