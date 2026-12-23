// Page Object for the shopping cart page.
class CartPage {
  constructor(page) {
    this.page = page;

    // Items in the cart
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.productName = page.locator('.cart_description h4');
    this.price = page.locator('.cart_price p');
    this.quantity = page.locator('.cart_quantity button');
    this.totalPrice = page.locator('.cart_total_price');
    this.deleteButton = page.locator('.cart_quantity_delete');
    this.emptyCartMessage = page.locator('#empty_cart');

    // Checkout
    this.checkoutButton = page.getByText('Proceed To Checkout');
    // Message shown when the user is not logged in
    this.loginRequiredMessage = page.locator('#checkoutModal');
    this.registerLoginLink = this.loginRequiredMessage.getByRole('link', { name: 'Register / Login' });
  }

  async open() {
    await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  }

  async removeProduct() {
    await this.deleteButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
