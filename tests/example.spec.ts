import { test, expect } from '@playwright/test';

test.describe("Expense Page", () => {
    test("should display expense details and allow editing", async ({ page }) => {
        // We'll use the localhost URL. Ensure the dev server is running.
        await page.goto('http://localhost:5173/expenses');

        // 1. Click on an expense by its description text (text-based locator)
        // This is much more resilient than nth-child CSS selectors.
        await page.getByRole('cell', { name: 'Office Supplies' }).click();

        // 2. Verify we are on the details page by checking the heading
        await expect(page.getByRole('heading', { name: 'Expense Details' })).toBeVisible();

        // 3. Verify the description text is visible in the details view
        await expect(page.getByRole('cell', { name: 'Office Supplies' })).toBeVisible();

        // 4. Click the edit button using its text
        await page.getByRole('button', { name: 'Edit Description' }).click();

        // 5. Change the description using the label locator (accessibility best practice)
        const newDescription = 'New Premium Office Supplies';
        await page.getByLabel('Description').fill(newDescription);

        // 6. Click the save button
        await page.getByRole('button', { name: 'Save Changes' }).click();

        // 7. Verify the update is reflected in the details view
        // After saving, we expect the detail-value to contain the new description.
        await expect(page.getByText(newDescription)).toBeVisible();

        // 8. Go back to expenses via breadcrumbs to ensure list is also updated
        await page.getByRole('navigation').getByRole('link', { name: 'Expenses' }).click();

        // 9. Verify the new description is now in the table
        await expect(page.getByRole('cell', { name: newDescription })).toBeVisible();
    });
});
