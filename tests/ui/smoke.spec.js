// Smoke test: a quick check that the website opens and the homepage is visible.
const { test, expect } = require('../../fixtures/testFixtures');

test('UI-001 / CB-001: homepage opens and is visible', { tag: ['@smoke', '@regression', '@crossbrowser'] }, async ({ page, homePage }) => {
  // Arrange: the page objects come from the custom fixtures

  // Act: open the website
  await homePage.open();

  // Assert: check that the correct page is open
  await expect(page).toHaveTitle('Automation Exercise');

  // Assert: check that the main parts of the homepage are visible
  await expect(homePage.logo).toBeVisible();
  await expect(homePage.homeLink).toBeVisible();
  await expect(homePage.featuresItemsHeading).toBeVisible();
});
