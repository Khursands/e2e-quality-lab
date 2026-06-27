import { WebDriver, By, until } from 'selenium-webdriver';
import { BASE_URL } from '../support/driver';

/** Page Object for the "Dynamic Loading" example — demonstrates explicit waits. */
export class DynamicLoadingPage {
  constructor(private readonly driver: WebDriver) {}

  async openExampleTwo() {
    await this.driver.get(`${BASE_URL}/dynamic_loading/2`);
  }

  async start() {
    await this.driver.findElement(By.css('#start button')).click();
  }

  /** Wait for the asynchronously-rendered element and return its text. */
  async waitForFinishText(): Promise<string> {
    const finish = await this.driver.wait(until.elementLocated(By.id('finish')), 15_000);
    await this.driver.wait(until.elementIsVisible(finish), 15_000);
    return (await finish.getText()).trim();
  }
}
