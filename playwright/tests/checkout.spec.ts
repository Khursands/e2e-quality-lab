import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, checkoutInfo } from '../fixtures/users';

test.describe('SauceDemo — Checkout journey', () => {
  test('completes an end-to-end purchase', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);

    const inventory = new InventoryPage(page);
    await inventory.expectLoaded();
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.goToCart();

    const checkout = new CheckoutPage(page);
    await checkout.startCheckout();
    await checkout.fillInformation(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    await expect(checkout.summaryTotal).toContainText(/total/i);
    await checkout.finish();
    await checkout.expectComplete();
  });

  test('checkout requires customer information', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);

    const inventory = new InventoryPage(page);
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.goToCart();

    const checkout = new CheckoutPage(page);
    await checkout.startCheckout();
    await checkout.continueButton.click();
    await expect(page.locator('[data-test="error"]')).toContainText(/first name is required/i);
  });
});
