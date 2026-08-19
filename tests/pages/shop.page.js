export class ShopPage {
  constructor(page) {
    this.page = page;
    this.iphoneX = page.getByRole("heading", { name: "iphone X" });
  }

  async expectIphoneXPresent() {
    await this.iphoneX.waitFor();
  }
}
