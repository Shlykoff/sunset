export default function StatTile({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="border border-border bg-panel px-4 py-3">
      <div className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
        {label}
      </div>
      <div className="mt-1 font-display text-2xl text-text sm:text-3xl">
        {value}
      </div>
    </div>
  );
}
