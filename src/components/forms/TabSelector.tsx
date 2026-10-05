interface TabOption {
  value: string;
  label: string;
}

interface TabSelectorProps {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
}

export function TabSelector({ options, value, onChange }: TabSelectorProps) {
  return (
    <div data-motion-segmented className="flex rounded-full bg-cream-200 p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 rounded-full py-3 text-[14px] font-semibold transition ${
            value === opt.value ? "bg-forest-800 text-cream-100" : "text-ink-700"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
