import {expect, test} from '@playwright/test';

test.describe('Theory & Technique Tool', () => {
  test('renders the offline matrix and supports selection controls', async ({page}) => {
    await page.goto('/');
    await expect(page.getByRole('heading', {name: 'Theory & Technique Tool'})).toBeVisible();
    await expect(page.locator('.cell')).toHaveCount(1924);
    const allRows = page.locator('.row.axis');
    const initialRows = await allRows.count();
    const beforeUrl = page.url();
    await page.locator('.row.axis').filter({hasText: '1.1. Goal setting'}).click();
    expect(page.url()).toBe(beforeUrl);
    await expect(page.getByText('1 rows · 0 columns selected')).toBeVisible();
    await expect(page.locator('.row.axis')).toHaveCount(1);
    await expect(page.locator('.row.axis').first()).toContainText('1.1. Goal setting');
    await page.getByRole('button', {name: 'Hide unselected'}).click();
    await expect(page.getByRole('button', {name: 'Show all'})).toBeVisible();
    await page.getByRole('button', {name: 'Clear selection'}).click();
    await expect(page.getByText('0 rows · 0 columns selected')).toBeVisible();
    await expect(page.locator('.row.axis')).toHaveCount(initialRows);
  });

  test('shows only the selected SPRI column while retaining all rows', async ({page}) => {
    await page.goto('/');
    const beforeWidth = await page.locator('.axis').filter({hasText: 'SPRI'}).first().boundingBox();
    const beforeX = beforeWidth?.x;
    const initialRows = await page.locator('.row.axis').count();
    await page.locator('.axis').filter({hasText: 'SPRI'}).first().click();
    const afterWidth = await page.locator('.axis').filter({hasText: 'SPRI'}).first().boundingBox();
    expect(afterWidth?.width).toBeCloseTo(beforeWidth?.width ?? 0, 3);
    expect(afterWidth?.x).toBeCloseTo(beforeX ?? 0, 3);
    expect(await page.locator('.row.axis').count()).toBe(initialRows);
    await expect(page.locator('.axis').filter({hasText: 'SPRI'}).first()).toBeVisible();
    await expect(page.locator('.axis').filter({hasText: 'Knowledge'})).toHaveCount(0);
  });

  test('opens and closes cell detail modal', async ({page}) => {
    await page.goto('/');
    await page.getByRole('button', {name: /Kn/}).first().click();
    await expect(page.locator('.row.axis')).toHaveCount(74);
    await expect(page.locator('.axis').filter({hasText: 'Kn'}).first()).toBeVisible();
    await page.getByRole('button', {name: 'Clear selection'}).click();
    const firstCell = page.locator('.cell').first();
    await firstCell.dispatchEvent('click');
    await expect(page.locator('.modal-backdrop')).toBeVisible();
    await page.locator('.close').first().click();
    await expect(page.locator('.modal-backdrop')).not.toBeVisible();
  });

  test('keeps page within viewport while matrix scrolls on mobile', async ({page}) => {
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
    await expect(page.locator('.matrix-wrap')).toBeVisible();
  });
});
