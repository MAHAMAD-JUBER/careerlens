type Chip = { name: string; note?: string };

const TONES = {
  good: "border-emerald-100 bg-emerald-50 text-emerald-700",
  warn: "border-amber-100 bg-amber-50 text-amber-700",
  neutral: "border-line bg-slate-50 text-slate-600",
};

type Props = {
  items: Chip[];
  tone: keyof typeof TONES;
  emptyText: string;
};

export default function SkillChips({ items, tone, emptyText }: Props) {
  if (items.length === 0) {
    return <p className="text-sm text-subtle">{emptyText}</p>;
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item.name}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TONES[tone]}`}
        >
          {item.name}
          {item.note && <span className="opacity-60">{item.note}</span>}
        </li>
      ))}
    </ul>
  );
}