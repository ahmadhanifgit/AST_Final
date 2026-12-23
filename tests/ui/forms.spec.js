// Tests for the contact form and the subscription form.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const { createTestUser } = require('../../test-data/testUser');

test.describe('Forms', () => {
  test.beforeEach(async ({ page }) => {
    await blockAds(page);
  });

  test('UI-012: contact form submission', { tag: '@regression' }, async ({ page, homePage, contactPage }) => {
    // Arrange
    const user = createTestUser();
    await homePage.open();
    await homePage.goToContact();
    await expect(page).toHaveURL('/contact_us');
    await expect(contactPage.successMessage).toBeHidden();

    // Act
    await contactPage.fillForm(
      user.name,
      user.email,
      'Test subject',
      'This is an automated test message.'
    );
    await contactPage.uploadFile('test-data/contact-file.txt');
    await expect(contactPage.fileInput).toHaveValue(/contact-file\.txt/);
    await contactPage.submitForm();

    // Assert
    await expect(contactPage.successMessage).toBeVisible();
    await expect(contactPage.successMessage).toHaveText(
      'Success! Your details have been submitted successfully.'
    );
  });

  test('UI-013: subscription', { tag: '@regression' }, async ({ homePage }) => {
    // Arrange
    const user = createTestUser();
    await homePage.open();
    await expect(homePage.subscriptionMessage).toBeHidden();

    // Act
    await homePage.subscribe(user.email);

    // Assert
    await expect(homePage.subscriptionMessage).toBeVisible();
    await expect(homePage.subscriptionMessage).toHaveText('You have been successfully subscribed!');
  });
});
