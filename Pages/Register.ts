import { test, expect } from '@playwright/test';

test('Register a User', async ({ page }) => {
  await page.goto('https://ecom.gotechmasters.com/register');
  await page.getByRole('textbox', { name: 'Your name' }).click();
  await page.getByRole('textbox', { name: 'Your name' }).fill('Ashitha Sebastian');
  await page.getByRole('textbox', { name: 'Your email address' }).click();
  await page.getByRole('textbox', { name: 'Your email address' }).fill('ashithamalliyil1225@gmail.com');
  await page.getByRole('textbox', { name: 'Your password' }).click();
  await page.getByRole('textbox', { name: 'Your password' }).fill('Malliyil1225');
  await page.getByRole('textbox', { name: 'Password confirmation' }).click();
  await page.getByRole('textbox', { name: 'Password confirmation' }).fill('Malliyil1225');
  await page.getByText('I am a customer').click();
  await page.getByText('I am a customer').check();
  await page.locator('label').filter({ hasText: 'I agree to terms & Policy.' }).click();
  await page.locator('label').filter({ hasText: 'I agree to terms & Policy.' }).check();
  await page.getByRole('button', { name: 'Register' }).click();
});