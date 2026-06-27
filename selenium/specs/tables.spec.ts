import { expect } from 'chai';
import { WebDriver, By } from 'selenium-webdriver';
import { buildDriver, BASE_URL } from '../support/driver';

describe('the-internet — Sortable data tables', function () {
  this.timeout(60_000);
  let driver: WebDriver;

  before(async () => {
    driver = buildDriver();
    await driver.get(`${BASE_URL}/tables`);
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it('reads every row from table #1', async () => {
    const rows = await driver.findElements(By.css('#table1 tbody tr'));
    expect(rows.length).to.equal(4);
  });

  it('extracts the Last Name column values', async () => {
    const cells = await driver.findElements(By.css('#table1 tbody tr td:first-child'));
    const lastNames = await Promise.all(cells.map((c) => c.getText()));
    expect(lastNames).to.include.members(['Smith', 'Bach', 'Doe', 'Conway']);
  });

  it('parses the Due amounts as numbers', async () => {
    const cells = await driver.findElements(By.css('#table1 tbody tr td:nth-child(4)'));
    const dues = await Promise.all(cells.map(async (c) => Number((await c.getText()).replace('$', ''))));
    dues.forEach((d) => expect(d).to.be.a('number').and.not.be.NaN);
  });
});
