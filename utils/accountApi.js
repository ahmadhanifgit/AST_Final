// Helper functions that prepare and clean up test accounts.
// They use the public API listed at https://automationexercise.com/api_list

// The fields that the website needs to create or update an account
function getAccountForm(user) {
  return {
    name: user.name,
    email: user.email,
    password: user.password,
    title: 'Mr',
    birth_date: user.birthDay,
    birth_month: user.birthMonth,
    birth_year: user.birthYear,
    firstname: user.firstName,
    lastname: user.lastName,
    company: '',
    address1: user.address,
    address2: '',
    country: user.country,
    zipcode: user.zipcode,
    state: user.state,
    city: user.city,
    mobile_number: user.mobileNumber,
  };
}

// Create an account and return the reply from the website
async function createAccount(request, user) {
  const response = await request.post('/api/createAccount', { form: getAccountForm(user) });
  return response.json();
}

// Delete an account and return the reply from the website
async function deleteAccount(request, user) {
  const response = await request.delete('/api/deleteAccount', {
    form: { email: user.email, password: user.password },
  });
  return response.json();
}

module.exports = { getAccountForm, createAccount, deleteAccount };
