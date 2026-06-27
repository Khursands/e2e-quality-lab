import { Builder, ThenableWebDriver } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome';

export const BASE_URL = process.env.BASE_URL ?? 'https://the-internet.herokuapp.com';

export function buildDriver(): ThenableWebDriver {
  const options = new chrome.Options();
  if (process.env.HEADLESS !== '0') {
    options.addArguments('--headless=new');
  }
  options.addArguments('--no-sandbox', '--disable-dev-shm-usage', '--window-size=1366,900');
  return new Builder().forBrowser('chrome').setChromeOptions(options).build();
}
