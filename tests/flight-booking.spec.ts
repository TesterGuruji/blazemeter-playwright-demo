import { test, expect, type Page } from '@playwright/test';

// Each step of the booking flow is its own test. They run in order and share
// one browser page, so a failing step skips the steps after it.
test.describe.serial('book a flight end to end', () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('open the BlazeDemo flight-search page', async () => {
    await page.goto('/');
    await expect(page).toHaveTitle(/BlazeDemo/);
  });

  test('search for flights', async () => {
    // Use the default departure/destination values and search.
    await page.getByRole('button', { name: 'Find Flights' }).click();

    await expect(page).toHaveTitle(/reserve/i);
    await expect(
      page.getByRole('button', { name: 'Choose This Flight' }).first()
    ).toBeVisible();
  });

  test('choose the first available flight', async () => {
    await page.getByRole('button', { name: 'Choose This Flight' }).first().click();

    await expect(page).toHaveTitle(/purchase/i);
    await expect(page.locator('input[name="inputName"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Purchase Flight' })).toBeVisible();
  });

  test('purchase the flight', async () => {
    await page.locator('input[name="inputName"]').fill('Test User');
    await page.getByRole('button', { name: 'Purchase Flight' }).click();

    await expect(page).toHaveTitle(/confirmation/i);
  });

  test('validate the purchase confirmation', async () => {
    await expect(
      page.getByRole('heading', { name: 'Thank you for your purchase today!' })
    ).toBeVisible();
    await expect(page.locator('table')).toContainText('Id');
    await expect(page.locator('table')).toContainText('PendingCapture');
  });
});
