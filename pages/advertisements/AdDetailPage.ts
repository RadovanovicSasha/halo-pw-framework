
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class AdDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Matches the dynamic title captured from the search result card.
  titleLocator(adTitle: string): Locator {
    return this.page.getByText(adTitle, { exact: true }).first();
  }
}
