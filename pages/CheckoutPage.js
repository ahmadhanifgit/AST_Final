// Page Object for checkout, payment and order confirmation.
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Delivery details
    this.deliveryAddress = page.locator('#address_delivery');
    this.deliveryName = this.deliveryAddress.locator('.address_firstname');
    this.deliveryCity = this.deliveryAddress.locator('.address_city');
    this.deliveryCountry = this.deliveryAddress.locator('.address_country_name');
    this.deliveryPhone = this.deliveryAddress.locator('.address_phone');

    // Order summary
    this.productName = page.locator('.cart_description h4');
    this.quantity = page.locator('.cart_quantity button');
    // The last price in the table is the total amount of the order
    this.totalAmount = page.locator('.cart_total_price').last();

    // Order comment
    this.commentBox = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });

    // Payment form
    this.cardNameInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
    this.payButton = page.locator('[data-qa="pay-button"]');

    // Order confirmation
    this.orderPlacedHeading = page.getByRole('heading', { name: 'Order Placed!' });
    this.confirmationMessage = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async enterComment(comment) {
    await this.commentBox.fill(comment);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  // Use fake card data only
  async pay(card) {
    await this.cardNameInput.fill(card.name);
    await this.cardNumberInput.fill(card.number);
    await this.cvcInput.fill(card.cvc);
    await this.expiryMonthInput.fill(card.expiryMonth);
    await this.expiryYearInput.fill(card.expiryYear);
    await this.payButton.click();
  }
}

module.exports = CheckoutPage;
