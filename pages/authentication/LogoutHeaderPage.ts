
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class LogoutHeaderPage extends BasePage {
  readonly myProfileLink: Locator;
  readonly logoutLink: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    super(page);

    this.myProfileLink = page.getByRole('link', { name: /Moj profil/i });
    this.logoutLink = page.getByRole('link', { name: /Izloguj se/i });
    this.loginLink = page.getByRole('link', { name: /Uloguj se/i });
  }

  async logout() {
    await this.myProfileLink.click();
    await this.logoutLink.click();
  }
}
