import { test, expect } from '@playwright/test';

test('Open Jiomart and close location popup', async ({ page }) => {
  await page.goto('https://www.jiomart.com/');

  const closeLocationPopup = page.locator('#btn_location_close_icon');

  if (await closeLocationPopup.isVisible()) {
    await closeLocationPopup.click();
  }
await page.locator("//input[@id='rel_pincode']").fill("125049");
await page.locator("//button[@id='btn_pincode_submit']").click();

await page.waitForSelector('//input[@class="aa-Input search_input"]', { timeout: 10000 });
await page.locator('//input[@class="aa-Input search_input"]').fill("watch");

await page.keyboard.press("Enter");

await page.waitForSelector("//a[@id='variant_RCRWYIEY0G_Rose_Gold']");
const Product = page.locator("//a[@id='variant_RCRWYIEY0G_Rose_Gold']");

await Product.waitFor({ state: 'visible' });
await Product.click();

const element = page.locator("//div[@class='jm-body-s-bold jm-mr-xxs']");
await element.scrollIntoViewIfNeeded();
await page.waitForTimeout(3000);

await page.locator('//button[text()="Add to Cart" and @class="jm-btn primary medium center full-width jm-fw-bold addtocartbtn"]').click()
const productname = await page.locator("//div[@id='pdp_product_name']").textContent(); 
const productprice = await page.locator("//span[@class='jm-heading-xs jm-ml-xxs']").textContent();


await page.locator("//button[@id='btn_minicart']").dispatchEvent('mouseover');
await page.waitForTimeout(3000); // wait for popup to appear
await page.locator ("//button[@id='minicart_proceed']").click();



await page.waitForSelector("//div[@class='j-text product-name cursor-pointer ng-star-inserted']");
const cartProductName = await page.locator("//div[@class='j-text product-name cursor-pointer ng-star-inserted']").textContent(); // Update selector
const cartProductPrice = (await page.locator("//span[@id='row_itmdiscprice_607113629']").textContent()).trim();


expect(cartProductPrice).toContain(productprice);


console.log("Cart Page:", cartProductName, cartProductPrice);
await page.pause(); // Optional: for debugging
});
