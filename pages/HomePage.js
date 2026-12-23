// Page Object for the homepage.
// It keeps the homepage locators and actions in one place.
class HomePage {
  constructor(page) {
    this.page = page;

    // Main parts of the homepage
    this.logo = page.getByAltText('Website for automation practice');
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.featuresItemsHeading = page.getByRole('heading', { name: 'Features Items' });
    this.slider = page.locator('#slider');

    // Links in the top menu
    this.topMenu = page.locator('.header-middle');
    this.productsLink = this.topMenu.getByRole('link', { name: 'Products' });
    this.loginLink = this.topMenu.getByRole('link', { name: 'Signup / Login' });
    this.cartLink = this.topMenu.getByRole('link', { name: 'Cart' });
    this.contactLink = this.topMenu.getByRole('link', { name: 'Contact us' });

    // Subscription form at the bottom of the page
    this.subscriptionEmail = page.getByPlaceholder('Your email address');
    this.subscribeButton = page.locator('#subscribe');
    this.subscriptionMessage = page.locator('#success-subscribe');
  }

  // Open the homepage
  async open() {
    // '/' is added to the baseURL from playwright.config.js.
    // 'domcontentloaded' means: do not wait for slow adverts to finish loading.
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  // The methods below click a menu link and wait until the new page is ready.
  // Without the wait, a test could click a button before its JavaScript has loaded.
  async goToProducts() {
    await this.productsLink.click();
    await this.page.waitForURL('/products', { waitUntil: 'domcontentloaded' });
  }

  async goToLogin() {
    await this.loginLink.click();
    await this.page.waitForURL('/login', { waitUntil: 'domcontentloaded' });
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForURL('/view_cart', { waitUntil: 'domcontentloaded' });
  }

  async goToContact() {
    await this.contactLink.click();
    await this.page.waitForURL('/contact_us', { waitUntil: 'domcontentloaded' });
  }

  async subscribe(email) {
    await this.subscriptionEmail.fill(email);
    await this.subscribeButton.click();
  }
}

module.exports = HomePage;
