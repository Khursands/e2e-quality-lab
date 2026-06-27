import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.items.first()).toBeVisible();
  }

  async addToCart(productName: string) {
    const item = this.items.filter({ hasText: productName });
    await item.getByRole('button', { name: /add to cart/i }).click();
  }

  async cartCount(): Promise<number> {
    if (await this.cartBadge.count()) {
      return Number(await this.cartBadge.innerText());
    }
    return 0;
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption({ label: option });
  }

  async prices(): Promise<number[]> {
    const texts = await this.page.locator('.inventory_item_price').allInnerTexts();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
