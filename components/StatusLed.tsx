import { useTranslations } from "next-intl";

export type ProjectStatus = "active" | "completed" | "archived";

const DOT_COLOR: Record<ProjectStatus, string> = {
  completed: "bg-led-green",
  active: "bg-led-orange",
  archived: "bg-text-muted",
};

export default function StatusLed({
  status,
  showLabel = true,
  className = "",
}: {
  status: ProjectStatus;
  showLabel?: boolean;
  className?: string;
}) {
  const t = useTranslations("common.statusValues");

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${DOT_COLOR[status]}`}
      />
      {showLabel && (
        <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
          {t(status)}
        </span>
      )}
    </span>
  );
}
