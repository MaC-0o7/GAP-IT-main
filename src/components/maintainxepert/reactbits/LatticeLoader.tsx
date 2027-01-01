"use client";

import { IconRefresh } from "@tabler/icons-react";
import { useLocale } from "@/lib/maintainxepert/i18n/locale";

export function LatticeLoader({ error = false, onRetry }: { error?: boolean; onRetry?: () => void }) {
  const { t } = useLocale();
  return (
    <div className="lattice-loader" role="status" aria-live="polite">
      <div className={`lattice-grid ${error ? "lattice-error" : ""}`}>
        {Array.from({ length: 9 }, (_, i) => <span key={i} />)}
      </div>
      <span className="lattice-label">{t(error ? "Unable to load" : "Loading")}</span>
      {error && onRetry && <button className="lattice-retry" onClick={onRetry}><IconRefresh size={16} /> {t("Retry")}</button>}
    </div>
  );
}
