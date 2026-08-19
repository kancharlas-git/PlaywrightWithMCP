export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole("textbox", { name: "Username:" });
    this.password = page.getByRole("textbox", { name: "Password:" });
    this.termsCheckbox = page.getByRole("checkbox", {
      name: "I Agree to the terms and conditions",
    });
    this.signInButton = page.getByRole("button", { name: "Sign In" });
  }

  async goto() {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  }

  async signIn(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.termsCheckbox.check();
    await this.signInButton.click();
  }
}
