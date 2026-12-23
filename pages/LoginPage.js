// Page Object for login, account registration and logout.
class LoginPage {
  constructor(page) {
    this.page = page;

    // Login form
    this.loginForm = page.locator('.login-form');
    this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.errorMessage = page.getByText('Your email or password is incorrect!');
    // ':invalid' matches a box only when the browser rejects its value
    this.invalidEmailInput = page.locator('[data-qa="login-email"]:invalid');
    this.invalidPasswordInput = page.locator('[data-qa="login-password"]:invalid');

    // Signup form (first registration step)
    this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');

    // Account details form (second registration step)
    this.mrRadioButton = page.locator('#id_gender1');
    this.newPasswordInput = page.locator('#password');
    this.dayList = page.locator('#days');
    this.monthList = page.locator('#months');
    this.yearList = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.addressInput = page.locator('#address1');
    this.countryList = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });

    // Shown after an account is created or deleted
    this.accountCreatedHeading = page.getByRole('heading', { name: 'Account Created!' });
    this.accountDeletedHeading = page.getByRole('heading', { name: 'Account Deleted!' });
    this.continueButton = page.getByRole('link', { name: 'Continue' });

    // Shown in the top menu after login
    this.loggedInText = page.getByText('Logged in as');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
  }

  async open() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
  }

  // Used for both valid and invalid login
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Same as login(), but presses Enter instead of clicking the button
  async loginWithEnterKey(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.passwordInput.press('Enter');
  }

  async logout() {
    await this.logoutLink.click();
  }

  // Complete both registration steps
  async registerAccount(user) {
    // Step 1: name and email
    await this.signupNameInput.fill(user.name);
    await this.signupEmailInput.fill(user.email);
    await this.signupButton.click();
    await this.page.waitForURL('/signup', { waitUntil: 'domcontentloaded' });

    // Step 2: account details
    await this.mrRadioButton.check();
    await this.newPasswordInput.fill(user.password);
    await this.dayList.selectOption(user.birthDay);
    await this.monthList.selectOption(user.birthMonth);
    await this.yearList.selectOption(user.birthYear);
    await this.newsletterCheckbox.check();
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.addressInput.fill(user.address);
    await this.countryList.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
    await this.createAccountButton.click();
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
  }
}

module.exports = LoginPage;
