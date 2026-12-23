// REAL API tests for products and brands.
// Official list: https://automationexercise.com/api_list
//
// Important: this website sends HTTP status 200 even for errors.
// The real result is in "responseCode" inside the JSON body, so we check both.
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Products and brands API', { tag: ['@api', '@regression'] }, () => {
  test('API-001: GET all products', { tag: '@smoke' }, async ({ request }) => {
    // Act
    const response = await request.get('/api/productsList');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);

    // Assert: every product has the required fields
    for (const product of body.products) {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('brand');
      expect(product).toHaveProperty('category');
    }

    // Assert: the first product has the expected values
    expect(body.products[0].name).toBe('Blue Top');
    expect(body.products[0].price).toBe('Rs. 500');
    expect(body.products[0].brand).toBe('Polo');
  });

  test('API-002: POST to products list is not supported', async ({ request }) => {
    // Act
    const response = await request.post('/api/productsList');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('API-003: GET all brands', async ({ request }) => {
    // Act
    const response = await request.get('/api/brandsList');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
    for (const brand of body.brands) {
      expect(brand).toHaveProperty('id');
      expect(brand).toHaveProperty('brand');
    }
    expect(body.brands[0].brand).toBe('Polo');
  });

  test('API-004: PUT to brands list is not supported', async ({ request }) => {
    // Act
    const response = await request.put('/api/brandsList');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('API-005: POST search for a product', async ({ request }) => {
    // Act
    const response = await request.post('/api/searchProduct', {
      form: { search_product: 'jeans' },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);

    // Assert: every result is a jeans product
    for (const product of body.products) {
      expect(product.name).toContain('Jeans');
      expect(product.category.category).toBe('Jeans');
    }
  });

  test('API-006: POST search without the parameter', async ({ request }) => {
    // Act
    const response = await request.post('/api/searchProduct');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
  });
});
