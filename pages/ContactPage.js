// Page Object for the Contact Us page.
class ContactPage {
  constructor(page) {
    this.page = page;

    this.nameInput = page.getByPlaceholder('Name');
    this.emailInput = page.getByPlaceholder('Email', { exact: true });
    this.subjectInput = page.getByPlaceholder('Subject');
    this.messageInput = page.getByPlaceholder('Your Message Here');
    this.fileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.successMessage = page.locator('.status.alert-success');
  }

  async open() {
    await this.page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
  }

  async fillForm(name, email, subject, message) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
  }

  async uploadFile(filePath) {
    await this.fileInput.setInputFiles(filePath);
  }

  async submitForm() {
    // The website asks "Press OK to proceed!". This presses OK.
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
  }
}

module.exports = ContactPage;
