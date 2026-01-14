import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoggedInPage extends BasePage {
  // Locators
  private readonly successMessage: Locator;
  private readonly logoutButton: Locator;
  private readonly pageHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.successMessage = page.locator('.post-title');
    this.logoutButton = page.locator('a.wp-block-button__link');
    this.pageHeader = page.locator('h1.post-title');
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }

  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.successMessage.isVisible();
  }

  async isLogoutButtonVisible(): Promise<boolean> {
    return await this.logoutButton.isVisible();
  }

  async clickLogout() {
    await this.logoutButton.click();
  }
}