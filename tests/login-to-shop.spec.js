import { test, expect } from "@playwright/test";
import { LoginPage } from "./pages/login.page";
import { ShopPage } from "./pages/shop.page";

test("logs in and verifies iphone X is present in the shop", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const shopPage = new ShopPage(page);

  await loginPage.goto();
  await loginPage.signIn("rahulshettyacademy", "Learning@830$3mK2");

  await expect(page).toHaveURL(
    "https://rahulshettyacademy.com/angularpractice/shop",
  );
  await shopPage.expectIphoneXPresent();
});
