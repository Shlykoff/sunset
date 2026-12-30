import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border bg-panel">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm text-text">SUNSET</p>
          <p className="mt-1 font-mono text-xs text-text-muted">{t("tagline")}</p>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <p className="font-mono text-[11px] text-text-muted">{t("rights")}</p>
          <a href="https://shlykoff.com" className="font-mono text-[11px] text-text-muted hover:text-text">
            Made by Shlykoff Coding
          </a>
          <Link href="/privacy" className="font-mono text-[11px] text-text-muted hover:text-text">
            {t("privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
