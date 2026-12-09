import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import i18n, { setLanguage } from '@/i18n';
import { App } from '@/app/App';

describe('StartPage', () => {
  it('renders Arabic RTL content from i18n and a demo notice in demo mode', async () => {
    await setLanguage('ar');
    render(<App />);
    await waitFor(() => {
      expect(document.documentElement.dir).toBe('rtl');
    });
    expect(document.documentElement.lang).toBe('ar');
    expect(screen.getByTestId('setup-state')).toHaveTextContent(i18n.t('start.modeDemo'));
    expect(screen.getByTestId('demo-notice')).toBeInTheDocument();
  });

  it('the language button really switches language and direction', async () => {
    await setLanguage('ar');
    render(<App />);
    fireEvent.click(screen.getByTestId('switch-language'));
    await waitFor(() => {
      expect(document.documentElement.dir).toBe('ltr');
    });
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByTestId('current-language')).toHaveTextContent('en');
    await setLanguage('ar');
  });

  it('exposes no dead controls: the only button changes state', async () => {
    await setLanguage('ar');
    render(<App />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAttribute('data-testid', 'switch-language');
    await setLanguage('ar');
  });
});
