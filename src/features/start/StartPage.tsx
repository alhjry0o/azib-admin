import { useTranslation } from 'react-i18next';
import { appMode } from '@/core/env';
import { DemoNotice } from '@/demo/DemoNotice';
import { setLanguage } from '@/i18n';
import { useDirection } from '@/hooks/use-direction';
import { cn } from '@/utils/cn';

export function StartPage() {
  const { t } = useTranslation();
  const { language, isRTL } = useDirection();
  const next = language === 'ar' ? 'en' : 'ar';

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold text-soft-gold">{t('app.title')}</h1>
        <p className="text-sm text-electric-purple">{t('app.subtitle')}</p>
      </header>

      <dl className="grid gap-3 rounded-xl border border-royal-purple/40 bg-deep-black p-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-white/60">{t('start.heading')}</dt>
          <dd data-testid="setup-state" className="font-semibold text-white">
            {t('start.mode')}:{' '}
            {appMode === 'demo' ? t('start.modeDemo') : t('start.modeBackend')}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-white/60">{t('start.language')}</dt>
          <dd data-testid="current-language" className="font-semibold text-white">
            {language} · {isRTL ? 'RTL' : 'LTR'}
          </dd>
        </div>
      </dl>

      {appMode === 'demo' ? <DemoNotice /> : null}

      <button
        type="button"
        data-testid="switch-language"
        onClick={() => {
          void setLanguage(next);
        }}
        className={cn(
          'self-start rounded-lg px-5 py-2.5 text-sm font-semibold',
          'bg-royal-purple text-white transition-colors hover:bg-electric-purple',
        )}
      >
        {t('start.switchLanguage')}
      </button>

      <p className="text-xs text-white/50">{t('start.nextPhase')}</p>
    </section>
  );
}
