interface SubpageTabItem<T extends string> {
  key: T;
  label: string;
  hint: string;
}

interface SubpageTabsProps<T extends string> {
  active: T;
  items: ReadonlyArray<SubpageTabItem<T>>;
  onChange: (value: T) => void;
}

export function SubpageTabs<T extends string>({
  active,
  items,
  onChange
}: SubpageTabsProps<T>) {
  return (
    <div className="subpage-tabs" role="tablist" aria-label="Section subpages">
      {items.map((item) => (
        <button
          key={item.key}
          className={item.key === active ? "subpage-tab active" : "subpage-tab"}
          onClick={() => onChange(item.key)}
        >
          <strong>{item.label}</strong>
          <span>{item.hint}</span>
        </button>
      ))}
    </div>
  );
}
