import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../fixtures/users';

test.describe('SauceDemo — Authentication', () => {
  test('standard user can log in', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    await new InventoryPage(page).expectLoaded();
  });

  test('locked-out user is rejected', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.lockedOut.username, users.lockedOut.password);
    await login.expectError(/locked out/i);
  });

  test('missing password is rejected', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, '');
    await login.expectError(/password is required/i);
  });
});
