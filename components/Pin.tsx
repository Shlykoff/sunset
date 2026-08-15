export default function Pin({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-border px-2 py-0.5 font-mono text-xs text-text-muted">
      {children}
    </span>
  );
}
