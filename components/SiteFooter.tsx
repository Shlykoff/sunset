import { useTranslations } from "next-intl";

export default function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-panel">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm text-text">SUNSET</p>
          <p className="mt-1 font-mono text-xs text-text-muted">{t("tagline")}</p>
        </div>
        <p className="font-mono text-[11px] text-text-muted">{t("rights")}</p>
      </div>
    </footer>
  );
}
