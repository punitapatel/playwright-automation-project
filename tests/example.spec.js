const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { testData } = require('../data/testData');


// added the beforeAll hook on the below, it will print 'Starting all Playwright tests' before all tests are executed, it will run once at the beginning
test.beforeAll(async () => {
  console.log('Starting all Playwright tests');
});

// added the beforeEach hook below, it will open the www.saucedemo.com browser each time before trying all login credentials
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

// added the afterEach hook on the below, it will print 'Test excecution completed' after each test executes
test.afterEach(async ({ page }) => {
  console.log('Test execution completed');
});

// added the afterAll hook on the below, it will print 'All tests complated' after all tests are executed, it will run once
test.afterAll(async () => {
  console.log('All tests completed');
});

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




//below is the new test I added after created a new page folder & new LoginPge file under that and added that file in this file
test('login using Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);


  await loginPage.login(
  testData.loginUsers[0].username,
  testData.loginUsers[0].password
  );

  await expect(page).toHaveURL(/inventory/);

  await expect(page.locator('.title')).toBeVisible();

  const products = page.locator('.inventory_item');

  const productCount = await products.count();

  console.log('Total products:', productCount);

  await expect(products).toHaveCount(6);

  console.log('First product:', await products.first().innerText());

  console.log('Last product:', await products.last().innerText());

  console.log('Second product:', await products.nth(1).innerText());

  await expect(products.nth(1))
  .toContainText('Sauce Labs Bike Light');

  await expect(products.nth(2))
  .toContainText('Sauce Labs Bolt T-Shirt');

  console.log(
  'Third product:',
  await products.nth(2).innerText()
);

  console.log(
  await page.locator('.product_sort_container').inputValue()
);

  await page.locator('.product_sort_container').selectOption('hilo');

  await expect(page.locator('.product_sort_container'))
  .toHaveValue('hilo');

  const prices = await page.locator('.inventory_item_price').allTextContents();

  console.log('Original prices:', prices);

  const numericPrices = prices.map(price =>
  Number(price.replace('$', ''))
);

  console.log('Numeric prices:', numericPrices);

  const sortedPrices = [...numericPrices].sort((a, b) => b - a);

  expect(numericPrices).toEqual(sortedPrices);

  await expect(page.locator('.title')).toHaveText('Products');
});

//also added the inventorypage file into this, it will add the item to cart
test('login and add product using POM', async ({ page }) => {

  // Create page objects
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  // Login
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Verify Products page
  await expect(inventoryPage.pageTitle).toHaveText('Products');

  // Add product to cart
  await inventoryPage.addFirstProductToCart();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Open cart
  await inventoryPage.openCart();

  // Verify product in cart
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

});

//also added testdata file into this file

test('login with invalid credentials', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();

 
  await loginPage.login(
  testData.loginUsers[1].username,
  testData.loginUsers[1].password
  );

  await expect(page.locator('[data-test="error"]'))
    .toBeVisible();

});


//below is data-driven login test
testData.loginUsers.forEach((user) => {

  test(`data-driven login - ${user.name}`, async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(user.username, user.password);

    if (user.shouldLogin) {
      await expect(page).toHaveURL(/inventory/);
    } else {
      await expect(page.locator('[data-test="error"]'))
        .toBeVisible();
    }

  });

});


// added the beforeEach hook on the top, it will open the www.saucedemo.com browser before trying all login credentials
// added the afterEach hook on the top, it will print 'Test excecution completed' after each test executes
// added the afterAll hook on the top, it will print 'All tests complated' after all tests are executed, it will run once
// added the beforeAll hook on the top, it will print 'Starting all Playwright tests' before all tests are executed, it will run once at the beginning




// now doing the tables and lists below

test('practice handling tables', async ({ page }) => {

  await page.setContent(`
    <table>
      <tr>
        <th>Name</th>
        <th>Role</th>
        <th>Status</th>
      </tr>
      <tr>
        <td>John</td>
        <td>QA Analyst</td>
        <td>Active</td>
      </tr>
      <tr>
        <td>Sarah</td>
        <td>Developer</td>
        <td>Active</td>
      </tr>
      <tr>
        <td>Mike</td>
        <td>Tester</td>
        <td>Inactive</td>
      </tr>
    </table>
  `);

  const rows = page.locator('tr');

  console.log('Total rows:', await rows.count());

  await expect(rows).toHaveCount(4);

  const firstEmployee = rows.nth(1);

  console.log(
  'First employee:',
  await firstEmployee.innerText()
);

  const employeeName = await firstEmployee.locator('td').nth(0).innerText();

  console.log('Employee name:', employeeName);

  const employeeRole = await firstEmployee.locator('td').nth(1).innerText();

  console.log('Employee role:', employeeRole);

  await expect(employeeRole).toBe('QA Analyst');

  const sarahRow = page.locator('tr').filter({
  hasText: 'Sarah'
});

  await expect(sarahRow).toHaveCount(1);

  console.log('Sarah details:', await sarahRow.innerText());

  const sarahStatus = await sarahRow.locator('td').nth(2).innerText();

  console.log('Sarah status:', sarahStatus);

  await expect(sarahStatus).toBe('Active');

});


//list example below
test('practice handling lists', async ({ page }) => {

  await page.setContent(`
    <ul>
      <li>Banking</li>
      <li>Payments</li>
      <li>Credit Cards</li>
      <li>Loans</li>
    </ul>
  `);

    
  const listItems = page.locator('li');

  console.log('Total list items:', await listItems.count());

  await expect(listItems).toHaveCount(4);

  console.log('First item:', await listItems.first().innerText());

  console.log('Last item:', await listItems.last().innerText());

  });


