// PATCH tests that use a LOCAL MOCK API (utils/mockApiServer.js).
// automationexercise.com has no PATCH endpoint, so these tests do not test the real website.
const { test, expect } = require('../../fixtures/testFixtures');
const { startMockServer, stopMockServer } = require('../../utils/mockApiServer');

test.describe('PATCH with local mock API', { tag: ['@api', '@mock', '@regression'] }, () => {
  let server;
  let mockUrl;

  // Start a new server before each test, so the data is always fresh
  test.beforeEach(async () => {
    server = await startMockServer();
    mockUrl = `http://127.0.0.1:${server.address().port}`;
  });

  // Stop the server after each test
  test.afterEach(async () => {
    await stopMockServer(server);
  });

  test('API-015: PATCH updates the product price', async ({ request }) => {
    // Act
    const response = await request.patch(`${mockUrl}/products/1`, { data: { price: 750 } });

    // Assert
    expect(response.status()).toBe(200);
    const product = await response.json();
    expect(product.price).toBe(750);
  });

  test('API-016: PATCH does not change the other fields', async ({ request }) => {
    // Arrange: read the product before the change
    const oldResponse = await request.get(`${mockUrl}/products/1`);
    const oldProduct = await oldResponse.json();

    // Act
    const patchResponse = await request.patch(`${mockUrl}/products/1`, { data: { price: 750 } });
    expect(patchResponse.status()).toBe(200);

    // Assert: read it again and compare
    const newResponse = await request.get(`${mockUrl}/products/1`);
    const newProduct = await newResponse.json();
    expect(newProduct.price).toBe(750);
    expect(newProduct.id).toBe(oldProduct.id);
    expect(newProduct.name).toBe(oldProduct.name);
    expect(newProduct.category).toBe(oldProduct.category);
  });

  test('API-017: PATCH for a nonexistent product returns 404', async ({ request }) => {
    // Act
    const response = await request.patch(`${mockUrl}/products/999`, { data: { price: 750 } });

    // Assert
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.message).toBe('Product not found');
  });
});
