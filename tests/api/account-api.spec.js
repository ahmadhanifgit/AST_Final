// REAL API tests for login and user accounts.
// Every test uses its own fake account, and the account is deleted afterwards.
// HTTP status is 200 even for errors, so we also check "responseCode".
const { test, expect } = require('../../fixtures/testFixtures');
const { getAccountForm, createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');

test.describe('Login API without an account', { tag: ['@api', '@regression'] }, () => {
  test('API-008: POST verify login without email', async ({ request }) => {
    // Act
    const response = await request.post('/api/verifyLogin', {
      form: { password: 'any-password' },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, email or password parameter is missing in POST request.');
  });

  test('API-009: DELETE verify login is not supported', async ({ request }) => {
    // Act
    const response = await request.delete('/api/verifyLogin');

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('API-010: POST verify invalid login', async ({ request }) => {
    // Arrange: this user is never registered
    const unknownUser = createTestUser();

    // Act
    const response = await request.post('/api/verifyLogin', {
      form: { email: unknownUser.email, password: unknownUser.password },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('API-011: POST create user account', async ({ request }) => {
    // Arrange
    const user = createTestUser();

    // Act
    const response = await request.post('/api/createAccount', { form: getAccountForm(user) });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');

    // Clean up
    const deleteReply = await deleteAccount(request, user);
    expect(deleteReply.responseCode).toBe(200);
  });
});

test.describe('Account API with an account', { tag: ['@api', '@regression'] }, () => {
  let user;

  // Create a new account before each test
  test.beforeEach(async ({ request }) => {
    user = createTestUser();
    const reply = await createAccount(request, user);
    expect(reply.responseCode).toBe(201);
  });

  // Delete the account after each test.
  // API-012 has already deleted it. Then the website replies 404.
  test.afterEach(async ({ request }) => {
    const reply = await deleteAccount(request, user);
    expect([200, 404]).toContain(reply.responseCode);
  });

  test('API-007: POST verify valid login', async ({ request }) => {
    // Act
    const response = await request.post('/api/verifyLogin', {
      form: { email: user.email, password: user.password },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');
  });

  test('API-012: DELETE user account', async ({ request }) => {
    // Act
    const response = await request.delete('/api/deleteAccount', {
      form: { email: user.email, password: user.password },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('Account deleted!');

    // Assert: the account can no longer be found
    const detailResponse = await request.get('/api/getUserDetailByEmail', {
      params: { email: user.email },
    });
    const detailBody = await detailResponse.json();
    expect(detailBody.responseCode).toBe(404);
    expect(detailBody.message).toBe('Account not found with this email, try another email!');
  });

  test('API-013: PUT update user account', async ({ request }) => {
    // Arrange: PUT sends all fields, even the ones that do not change
    user.name = 'Updated Student';
    user.city = 'Updated City';

    // Act
    const response = await request.put('/api/updateAccount', { form: getAccountForm(user) });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User updated!');

    // Assert: the new values were really saved
    const detailResponse = await request.get('/api/getUserDetailByEmail', {
      params: { email: user.email },
    });
    const detailBody = await detailResponse.json();
    expect(detailBody.user.name).toBe('Updated Student');
    expect(detailBody.user.city).toBe('Updated City');
  });

  test('API-014: GET account details by email', async ({ request }) => {
    // Act
    const response = await request.get('/api/getUserDetailByEmail', {
      params: { email: user.email },
    });

    // Assert
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.user).toHaveProperty('id');
    expect(body.user.name).toBe(user.name);
    expect(body.user.email).toBe(user.email);
    expect(body.user.first_name).toBe(user.firstName);
    expect(body.user.last_name).toBe(user.lastName);
    expect(body.user.country).toBe(user.country);
    expect(body.user.city).toBe(user.city);
  });
});
