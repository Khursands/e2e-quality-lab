import { expect } from 'chai';
import { WebDriver } from 'selenium-webdriver';
import { buildDriver } from '../support/driver';
import { LoginPage } from '../pages/LoginPage';

describe('the-internet — Form authentication', function () {
  this.timeout(60_000);
  let driver: WebDriver;
  let login: LoginPage;

  beforeEach(async () => {
    driver = buildDriver();
    login = new LoginPage(driver);
    await login.open();
  });

  afterEach(async () => {
    if (driver) await driver.quit();
  });

  it('logs in with valid credentials', async () => {
    await login.login('tomsmith', 'SuperSecretPassword!');
    expect(await login.isLoggedIn()).to.equal(true);
    expect(await login.flashMessage()).to.match(/You logged into a secure area/i);
  });

  it('rejects an invalid username', async () => {
    await login.login('wrong_user', 'SuperSecretPassword!');
    expect(await login.flashMessage()).to.match(/Your username is invalid/i);
  });

  it('rejects an invalid password', async () => {
    await login.login('tomsmith', 'nope');
    expect(await login.flashMessage()).to.match(/Your password is invalid/i);
  });
});
