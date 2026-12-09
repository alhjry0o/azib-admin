import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useDirection } from '@/hooks/use-direction';

export interface RootLayoutProps {
  readonly children: ReactNode;
}

export function RootLayout({ children }: RootLayoutProps) {
  const { language, direction } = useDirection();
  const { t } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = t('app.title');
  }, [language, direction, t]);

  return (
    <main className="min-h-screen bg-royal-black text-white">
      {children}
    </main>
  );
}
