import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../fixtures/users';

test.describe('SauceDemo — Inventory', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    inventory = new InventoryPage(page);
    await inventory.expectLoaded();
  });

  test('lists exactly six products', async () => {
    await expect(inventory.items).toHaveCount(6);
  });

  test('adding items updates the cart badge', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    expect(await inventory.cartCount()).toBe(2);
  });

  test('sorting by price (low to high) orders ascending', async () => {
    await inventory.sortBy('Price (low to high)');
    const prices = await inventory.prices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
