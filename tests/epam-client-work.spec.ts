import { expect, test } from '@playwright/test';

test('navigate from the EPAM homepage to Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesMenu = page.getByRole('button', { name: 'Services' });
  await expect(servicesMenu).toBeVisible();
  await servicesMenu.click();

  const clientWorkLink = page
    .getByRole('link', { name: 'Explore Our Client Work' })
    .first();
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(page.getByText('Client Work', { exact: true }).first()).toBeVisible();
});
