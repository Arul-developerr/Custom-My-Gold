interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tagline?: string;
}

export function SectionHeader({ title, subtitle, tagline }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex items-start justify-between gap-3">
      <div>
        <h1 className="font-display text-[32px] leading-tight text-forest-800">{title}</h1>
        {subtitle && <p className="mt-1.5 text-[14px] text-muted-500">{subtitle}</p>}
      </div>
      {tagline && (
        <div className="pt-1 text-right font-display text-[13px] italic leading-snug text-gold-600 shrink-0 max-w-[110px]">
          {tagline}
        </div>
      )}
    </div>
  );
}
