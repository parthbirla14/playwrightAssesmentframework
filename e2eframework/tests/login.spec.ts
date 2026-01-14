import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LoggedInPage } from '../pages/LoggedInPage';
import { TestConfig } from '../config/test.config';

test.describe('Login Functionality Tests', () => {
  let loginPage: LoginPage;
  let loggedInPage: LoggedInPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    loggedInPage = new LoggedInPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('TC-001: Valid Login with Correct Credentials', async ({ page }) => {
    // Perform login
    await loginPage.login(
      TestConfig.validCredentials.username,
      TestConfig.validCredentials.password
    );

    // Verify success message
    await expect(page).toHaveURL(/.*logged-in-successfully/);
    const successMessage = await loggedInPage.getSuccessMessage();
    expect(successMessage).toContain('Logged In Successfully');
    
    // Verify success message is visible
    const isVisible = await loggedInPage.isSuccessMessageVisible();
    expect(isVisible).toBeTruthy();
  });

  test('TC-006: Login with Invalid Username', async () => {
    // Attempt login with invalid username
    await loginPage.login(
      TestConfig.invalidCredentials.username,
      TestConfig.validCredentials.password
    );

    // Verify error message
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBeTruthy();
    
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Your username is invalid!');
  });

  test('TC-007: Login with Invalid Password', async () => {
    // Attempt login with invalid password
    await loginPage.login(
      TestConfig.validCredentials.username,
      TestConfig.invalidCredentials.password
    );

    // Verify error message
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBeTruthy();
    
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Your password is invalid!');
  });

  test('TC-008: Login with Empty Username', async () => {
    // Attempt login with empty username
    await loginPage.login(
      '',
      TestConfig.validCredentials.password
    );

    // Verify error message
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBeTruthy();
    
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Your username is invalid!');
  });
});