import { test as base, request, APIRequestContext } from '@playwright/test';
import { MemoryMakersPage } from '../pages/MemoryMakersPage';
import { config } from './config';

// Extra fixtures available to every test: the page object and an API client for API_URL.
// Playwright already gives each test a fresh browser context, so there are no setup/teardown hooks to write.
export const test = base.extend<{ app: MemoryMakersPage; api: APIRequestContext }>({
  app: async ({ page }, use) => {
    await use(new MemoryMakersPage(page));
  },
  api: async ({}, use) => {
    const api = await request.newContext({ baseURL: config.apiUrl });
    await use(api);
    await api.dispose();
  },
});

export { expect } from '@playwright/test';
