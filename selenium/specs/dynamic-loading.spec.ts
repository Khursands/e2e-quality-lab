import { expect } from 'chai';
import { WebDriver } from 'selenium-webdriver';
import { buildDriver } from '../support/driver';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';

describe('the-internet — Dynamic loading (explicit waits)', function () {
  this.timeout(60_000);
  let driver: WebDriver;
  let page: DynamicLoadingPage;

  before(async () => {
    driver = buildDriver();
    page = new DynamicLoadingPage(driver);
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it('waits for an element rendered after an async delay', async () => {
    await page.openExampleTwo();
    await page.start();
    const text = await page.waitForFinishText();
    expect(text).to.equal('Hello World!');
  });
});
