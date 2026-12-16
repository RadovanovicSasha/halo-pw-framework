
import { test as base, expect } from '@playwright/test';
import { HaloLoginPage } from '../pages/authentication/HaloLoginPage';
import { HaloProfilePage } from '../pages/profile/HaloProfilePage';
import { LogoutHeaderPage } from '../pages/authentication/LogoutHeaderPage';
import { SearchResultsPage } from '../pages/search/SearchResultsPage';
import { AdDetailPage } from '../pages/advertisements/AdDetailPage';

type Fixtures = {
  haloLoginPage: HaloLoginPage;
  haloProfilePage: HaloProfilePage;
  logoutHeaderPage: LogoutHeaderPage;
  searchResultsPage: SearchResultsPage;
  adDetailPage: AdDetailPage;
};

export const test = base.extend<Fixtures>({
  haloLoginPage: async ({ page }, use) => {
    await use(new HaloLoginPage(page));
  },

  haloProfilePage: async ({ page }, use) => {
    await use(new HaloProfilePage(page));
  },

  logoutHeaderPage: async ({ page }, use) => {
    await use(new LogoutHeaderPage(page));
  },

  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },

  adDetailPage: async ({ page }, use) => {
    await use(new AdDetailPage(page));
  },
});

export { expect };

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});
