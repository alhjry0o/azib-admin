import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll } from 'vitest';
import { i18nReady } from '@/i18n';

beforeAll(async () => {
  await i18nReady;
});

afterEach(() => {
  cleanup();
});
