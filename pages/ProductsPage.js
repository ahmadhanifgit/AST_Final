// Page Object for the product list and the details of one product.
// Search, category and brand results use the same layout.
class ProductsPage {
  constructor(page) {
    this.page = page;

    // Product list and search
    this.heading = page.locator('.features_items h2.title');
    this.searchBox = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = page.locator('.features_items .productinfo p');

    // Category and brand links in the left sidebar (also shown on the homepage)
    this.womenCategory = page.locator('a[href="#Women"]');
    this.womenDressLink = page.locator('#Women').getByRole('link', { name: 'Dress' });
    this.poloBrandLink = page.locator('.brands_products').getByRole('link', { name: 'Polo' });

    // Details of one product
    this.detailsBox = page.locator('.product-details');
    this.detailsName = page.locator('.product-information h2');
    this.detailsPrice = page.locator('.product-information span span');
    // These two locators use XPath
    this.detailsAvailability = page.locator('//div[@class="product-information"]/p[contains(., "Availability")]');
    this.detailsBrand = page.locator('//div[@class="product-information"]/p[contains(., "Brand")]');
    this.quantityBox = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });

    // Message box shown after adding a product to the cart
    this.cartMessage = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async open() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  async searchProduct(productName) {
    await this.searchBox.fill(productName);
    await this.searchButton.click();
  }

  // View the details of the first product in the list
  async openFirstProduct() {
    await this.productCards.first().getByRole('link', { name: 'View Product' }).click();
  }

  // Open the details page of a product by its id
  async openProductDetails(productId) {
    await this.page.goto(`/product_details/${productId}`, { waitUntil: 'domcontentloaded' });
  }

  async addFirstProductToCart() {
    const firstCard = this.productCards.first();
    // The overlay button appears when the mouse is over the product
    await firstCard.hover();
    await firstCard.locator('.product-overlay .add-to-cart').click();
  }

  // Used on the details page
  async addQuantityToCart(quantity) {
    await this.quantityBox.fill(quantity);
    await this.addToCartButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  // Open the Women category, then click Dress
  async openWomenDresses() {
    await this.womenCategory.click();
    // The Dress link is hidden until the menu opens. click() waits for it.
    await this.womenDressLink.click();
  }

  async openPoloBrand() {
    await this.poloBrandLink.click();
  }
}

module.exports = ProductsPage;
