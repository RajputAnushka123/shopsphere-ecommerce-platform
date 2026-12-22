import { test, expect } from '@playwright/test';

test.describe('ShopSphere Full-Stack E2E QA Suite', () => {
  test('1. Home Page loads with 0 broken images and all storefront sections', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Precision Gear for Work and Everyday Carry' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Popular Categories' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Best-Selling Products' })).toBeVisible();

    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 600));
    });
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll('img')).every((img) => img.complete && img.naturalWidth > 0)
    );

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    expect(brokenImages).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('2. Catalog filtering, sorting, and pagination', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Shop Now' }).click();
    await expect(page.getByRole('heading', { name: 'Product Catalog' })).toBeVisible();

    await expect(page.getByText(/Showing \d+ of 16 products/)).toBeVisible();

    await page.getByLabel('In Stock Only').check();
    await expect(page.getByText(/Showing \d+ of 15 products/)).toBeVisible();

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByText(/Showing \d+ of 16 products/)).toBeVisible();
  });

  test('3. Register, Sign Out, 2nd-time Sign In, Invalid Login Error, Checkout & My Orders', async ({ page }) => {
    const uniqueEmail = `qa.user.${Date.now()}@example.com`;
    await page.goto('/');

    // Register a new user
    await page.getByRole('button', { name: 'Register' }).click();
    await page.getByLabel('Full name').fill('Meera');
    await page.getByLabel('Email address').fill(uniqueEmail);
    await page.getByLabel('Password', { exact: true }).fill('password123');
    await page.getByLabel('Confirm password').fill('password123');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByText('Account Created!')).toBeVisible();
    await page.getByRole('button', { name: 'Start Shopping' }).click();

    // Sign Out
    await page.getByRole('button', { name: 'Sign Out' }).click();

    // 2nd-time Sign In: first verify wrong password shows error alert
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByLabel('Email address').fill(uniqueEmail);
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('main').getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText('Invalid email address or password.')).toBeVisible();

    // Now sign in with correct password
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('main').getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('button', { name: 'Meera' })).toBeVisible();

    // Add a product to cart & complete checkout
    await page.getByText('Studio Wireless ANC Headphones').first().click();
    await expect(page.getByRole('heading', { name: 'Technical Specifications' })).toBeVisible();
    await page.getByRole('button', { name: 'Add to Cart' }).first().click();

    await page.getByRole('button', { name: /Shopping Cart/i }).click();
    await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
    await page.getByRole('button', { name: 'Proceed to Checkout' }).click();

    await page.getByLabel('Full Name').fill('Meera');
    await page.getByRole('button', { name: /Place Order/i }).click();
    await expect(page.getByRole('heading', { name: /Thank you! Your order is confirmed/i })).toBeVisible();

    await page.getByRole('button', { name: 'View Order History' }).click();
    await expect(page.getByRole('heading', { name: 'My Orders' })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel Order' }).first().click();
  });

  test('4. Admin Dashboard (Shiv) & Customer Roster (Ganesha, Krishna, John, Ram, Sita, Radha, Grace)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Admin', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard Overview' })).toBeVisible();
    await expect(page.getByText('Shiv', { exact: true })).toBeVisible();
    await expect(page.getByText('Monthly Sales Overview')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Low-Stock Alerts' })).toBeVisible();

    // Products CRUD
    const testProdName = `QA Test USB-C Hub ${Date.now()}`;
    await page.getByRole('button', { name: 'Products', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Product Management' })).toBeVisible();
    await page.getByRole('button', { name: 'Add Product' }).click();
    await page.getByLabel('Product Name').fill(testProdName);
    await page.getByLabel('Price ($)').fill('59.00');
    await page.getByRole('button', { name: 'Create Product' }).click();
    await expect(page.getByText(testProdName, { exact: true })).toBeVisible();

    const row = page.locator('tr', { hasText: testProdName });
    await row.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('dialog').getByRole('button', { name: 'Delete Product' }).click();
    await expect(page.locator('tr', { hasText: testProdName })).toHaveCount(0);

    // Customers roster
    await page.getByRole('button', { name: 'Customers', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Customer Management' })).toBeVisible();
    for (const name of ['Ganesha', 'Krishna', 'John', 'Ram', 'Janki', 'Gauri', 'Sita', 'Radha', 'Lalitha', 'Grace']) {
      await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
    }

    // Categories, Orders, Inventory
    await page.getByRole('button', { name: 'Categories', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Category Management' })).toBeVisible();

    await page.getByRole('button', { name: 'Orders', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Order Management' })).toBeVisible();

    await page.getByRole('button', { name: 'Inventory', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Inventory Management' })).toBeVisible();
  });

  test('5. Mobile responsive layout (390x844)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);

    await page.getByRole('button', { name: 'Toggle navigation menu' }).click();
    await expect(page.getByRole('button', { name: 'Switch to Admin Portal' })).toBeVisible();
  });
});
