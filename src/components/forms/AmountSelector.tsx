interface AmountSelectorProps {
  presets: number[];
  selected: number | null;
  onSelect: (value: number) => void;
  formatLabel: (value: number) => string;
}

export function AmountSelector({ presets, selected, onSelect, formatLabel }: AmountSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {presets.map((preset) => (
        <button
          key={preset}
          onClick={() => onSelect(preset)}
          className={`rounded-xl border py-3 text-[14px] font-semibold transition ${
            selected === preset
              ? "border-forest-800 bg-forest-800/5 text-forest-800"
              : "border-line-200 text-ink-700 hover:border-gold-400"
          }`}
        >
          {formatLabel(preset)}
        </button>
      ))}
    </div>
  );
}
