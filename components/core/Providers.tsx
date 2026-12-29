"use client";

import { MotionConfig } from "framer-motion";
import { I18nProvider, useI18n } from "@/lib/i18n";

function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main" className="skip-link">
      {t.a11y.skip}
    </a>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <SkipLink />
        {children}
      </I18nProvider>
    </MotionConfig>
  );
}
