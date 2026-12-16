
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class HaloProfilePage extends BasePage {
  readonly profileLink: Locator;
  readonly searchInput: Locator;
  readonly searchBtn: Locator;
  readonly resultsCount: Locator;

  constructor(page: Page) {
    super(page);

    this.profileLink = page.getByRole('link', { name: /Moj profil/i });

    this.searchInput = page.getByPlaceholder(/Pretražite/i);
    this.searchBtn = page.locator('button[type="submit"], button').filter({
      has: page.locator('i.fa-search, .fa-search'),
    });

    this.resultsCount = page.locator('text=/\\d+\\s+oglasa/i');
  }

  async searchMyAds(term: string) {
    await this.searchInput.fill(term);
    // Enter submits the profile search.
    await this.searchInput.press('Enter');
  }
}
