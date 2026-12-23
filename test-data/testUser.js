// Creates a fake user. Nothing here belongs to a real person.
const userData = require('./userData.json');

function createTestUser() {
  // Time + random number makes every email and password unique
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    ...userData, // copy the fixed details from userData.json
    email: `student.${uniqueId}@example.com`,
    password: `Test-${uniqueId}`,
  };
}

module.exports = { createTestUser };
