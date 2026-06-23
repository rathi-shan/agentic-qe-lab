import { expect, test } from '@playwright/test';

test.describe('dealer lead routing', () => {
  test.skip('routes a valid lead to an eligible dealer', async ({ page }) => {
    // TODO: Replace with the real lead form route.
    await page.goto('/lead');

    // TODO: Replace these data-testid values with selectors from the app.
    await page.getByTestId('lead-name').fill('Avery Driver');
    await page.getByTestId('lead-email').fill('avery.driver@example.com');
    await page.getByTestId('lead-phone').fill('4165550199');
    await page.getByTestId('lead-postal-code').fill('M5V 2T6');
    await page.getByTestId('lead-vehicle-interest').selectOption('sedan');
    await page.getByTestId('lead-marketing-consent').check();
    await page.getByTestId('lead-submit').click();

    await expect(page.getByTestId('lead-confirmation')).toBeVisible();
    await expect(page.getByTestId('assigned-dealer')).toContainText('Dealer');
  });

  test.skip('shows field-level validation errors for missing required fields', async ({ page }) => {
    // TODO: Replace with the real lead form route.
    await page.goto('/lead');

    await page.getByTestId('lead-submit').click();

    await expect(page.getByTestId('lead-name-error')).toBeVisible();
    await expect(page.getByTestId('lead-email-error')).toBeVisible();
    await expect(page.getByTestId('lead-phone-error')).toBeVisible();
    await expect(page.getByTestId('lead-postal-code-error')).toBeVisible();
  });

  test.skip('places unsupported territory leads into manual review', async ({ page }) => {
    // TODO: Seed or choose a postal code that maps to no eligible dealer.
    await page.goto('/lead');

    await page.getByTestId('lead-name').fill('Jordan Buyer');
    await page.getByTestId('lead-email').fill('jordan.buyer@example.com');
    await page.getByTestId('lead-phone').fill('4165550123');
    await page.getByTestId('lead-postal-code').fill('X0A 0H0');
    await page.getByTestId('lead-vehicle-interest').selectOption('sedan');
    await page.getByTestId('lead-marketing-consent').check();
    await page.getByTestId('lead-submit').click();

    await expect(page.getByTestId('lead-status')).toContainText('Manual Review');
  });

  test.skip('returns the existing lead for a duplicate submission within 24 hours', async ({ page }) => {
    // TODO: Seed an existing lead or submit once, then submit the same data again.
    await page.goto('/lead');

    await page.getByTestId('lead-email').fill('duplicate.buyer@example.com');

    // TODO: Complete remaining fields once app-specific selectors and fixtures exist.
    await page.getByTestId('lead-submit').click();

    await expect(page.getByTestId('duplicate-lead-message')).toBeVisible();
    await expect(page.getByTestId('existing-lead-reference')).toBeVisible();
  });
});
