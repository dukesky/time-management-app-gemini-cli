import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Time Management App/);
});

test('can add a task', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Wait for the main app header to be visible, confirming the app has mounted.
  await expect(page.locator('h1:has-text("Time Management App")')).toBeVisible();

  // Now, wait for the task list to be ready.
  await expect(page.locator('h2:has-text("Tasks")')).toBeVisible();

  // Click the add task button.
  await page.click('button:has-text("Add Task")');

  // Fill in the title and submit.
  await page.fill('input[placeholder="Task title..."]', 'New E2E Task');
  await page.click('button:has-text("Add Task")');

  // Expect the new task to be in the list.
  await expect(page.locator('text=New E2E Task')).toBeVisible();
});
