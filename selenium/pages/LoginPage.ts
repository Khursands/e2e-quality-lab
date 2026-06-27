import { WebDriver, By, until } from 'selenium-webdriver';
import { BASE_URL } from '../support/driver';

/** Page Object for /login on the-internet.herokuapp.com. */
export class LoginPage {
  constructor(private readonly driver: WebDriver) {}

  async open() {
    await this.driver.get(`${BASE_URL}/login`);
  }

  async login(username: string, password: string) {
    await this.driver.findElement(By.id('username')).sendKeys(username);
    await this.driver.findElement(By.id('password')).sendKeys(password);
    await this.driver.findElement(By.css('button[type="submit"]')).click();
  }

  async flashMessage(): Promise<string> {
    const flash = await this.driver.wait(until.elementLocated(By.id('flash')), 10_000);
    return (await flash.getText()).trim();
  }

  async isLoggedIn(): Promise<boolean> {
    const url = await this.driver.getCurrentUrl();
    return url.includes('/secure');
  }
}
