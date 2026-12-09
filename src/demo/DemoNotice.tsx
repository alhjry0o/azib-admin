import { useTranslation } from 'react-i18next';

/**
 * Rendered ONLY inside the demo branch. The marker below must disappear from
 * the production bundle; `npm run check:bundle` fails if it survives.
 */
export const DEMO_MARKER = 'AZIB_DEMO';

export function DemoNotice() {
  const { t } = useTranslation();
  return (
    <aside
      data-testid="demo-notice"
      data-marker={DEMO_MARKER}
      className="rounded-lg border border-mustard/60 bg-deep-black px-4 py-3 text-sm text-soft-gold"
    >
      <strong className="block font-semibold">{t('demo.badge')}</strong>
      <span>{t('demo.notice')}</span>
    </aside>
  );
}
