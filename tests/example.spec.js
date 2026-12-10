// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
test('Get started link is visible', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await expect(
        page.getByRole('link', { name: 'Get started' })
    ).toBeVisible();
});// My next Playwright test

test('Verify Get Started link', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    const getStartedLink = page.getByRole('link', {
        name: 'Get started'
    });

    await expect(getStartedLink).toBeVisible();
});

test('Verify navigation to Installation page', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await page.getByRole('link', { name: 'Get started' }).click();

    await expect(page).toHaveURL(/\/docs\//);

    await expect(
        page.getByRole('heading', { name: 'Installation' })
    ).toBeVisible();
});
test('Verify homepage heading text', async ({ page }) => {
  await page.goto('https://playwright.dev/');
   
  await expect
  (page.getByRole('heading', { name: /Playwright enables reliable web automation for testing, scripting, and AI agents/ })
).toBeVisible();

});
test('Verify homepage heading text2', async ({ page }) => {
  await page.goto('https://playwright.dev/');
   
  await expect
  (page.getByRole('heading').first()
).toContainText('Playwright');
});

test('Verify banking dashboard heading', async ({ page }) => {

    await page.goto('https://playwright.dev/');

    await expect(page.locator('h1'))
        .toContainText('Playwright');

});
test('login successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  
  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', {name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);

})
test('loginn', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login'}).click();

  console.log('Current URL:', page.url());

  console.log('Page title:', await page.title());

  console.log('Page text:', await page.locator('body').innerText());

  await page.screenshot({ path: 'after-login.png' });

  await expect(page).toHaveURL(/inventory/);

// Below was not detecting the product heading on the page after login so try something else  
// await expect(page.getByRole('heading', {name: 'Products'})
// ).toBeVisible();

// Below was not detecting the product heading on the page so it showed 0 as heading not detected
//   console.log('Products heading count:',
//   await page.getByRole('heading', { name: 'Products' }).count()
// );

// now the below code detected a title that has products so it passed
  await expect(page.locator('.title')).toHaveText('Products');

  await expect(
  page.getByText('Sauce Labs Backpack')
).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await expect(
  page.locator('.shopping_cart_badge')
).toHaveText('1');

  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/cart.html/);

  await expect(
  page.getByText('Sauce Labs Backpack')
).toBeVisible();  

  // Remove the product from the cart
  await page.getByRole('button', { name: 'Remove' }).click();

// Verify the product is removed
  await expect(
  page.getByText('Sauce Labs Backpack')
).toBeHidden();

// Verify the cart is empty
  await expect(
  page.locator('.shopping_cart_badge')
).toBeHidden();

  await expect(
  page.locator('.cart_item')
).toHaveCount(0);

  await page.getByRole('button', { name: 'Checkout' }).click();

  await expect(page).toHaveURL(/checkout-step-one/);

  await page.getByPlaceholder('First Name').fill('Punita');

  await page.getByPlaceholder('Last Name').fill('Patel');

  await page.getByPlaceholder('Zip/Postal Code').fill('10001');

  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page).toHaveURL(/checkout-step-two/);

  // Verify the checkout overview page
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');

// Verify the Finish button is visible
  await expect(
  page.getByRole('button', { name: 'Finish' })
).toBeVisible();

  await page.getByRole('button', { name: 'Finish' }).click();

  await expect(page.locator('.complete-header'))
  .toHaveText('Thank you for your order!');

});


test('complete checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);

  // Add product to cart
  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Verify product
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  // Checkout
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Enter customer information
  await page.getByPlaceholder('First Name').fill('Punita');
  await page.getByPlaceholder('Last Name').fill('Patel');
  await page.getByPlaceholder('Zip/Postal Code').fill('10001');

  await page.getByRole('button', { name: 'Continue' }).click();

  // Verify overview
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');

  // Finish order
  await page.getByRole('button', { name: 'Finish' }).click();

  // Verify confirmation
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});

test('verify product title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.title'))
    .toHaveText('Products');
});





