import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should display the main heading', async ({ page }) => {
    await page.goto('/');

    // Check if the main heading is visible
    await expect(page.getByText('AI Solutions for Development & Marketing')).toBeVisible();
  });

  test('should have navigation links', async ({ page }) => {
    await page.goto('/');

    // Check navigation links (they are <a> tags, not Link components)
    await expect(page.locator('a[href="#services"]').first()).toBeVisible();
    await expect(page.locator('a[href="#about"]').first()).toBeVisible();
    await expect(page.locator('a[href="#contact"]').first()).toBeVisible();
    await expect(page.locator('a[href="/blog"]').first()).toBeVisible();
  });

  test('should display service cards', async ({ page }) => {
    await page.goto('/');

    // Check if service cards are present
    await expect(page.getByText('Web & Mobile Development')).toBeVisible();
    await expect(page.getByText('AI Chatbots & Virtual Assistants')).toBeVisible();
    await expect(page.getByText('Voice & AI Telephony')).toBeVisible();
    await expect(page.getByText('Digital Marketing SEO/SMMA/Affiliate')).toBeVisible();
  });

  test('should have working search functionality', async ({ page }) => {
    await page.goto('/');

    // Test search input
    const searchInput = page.getByPlaceholder('What solution are you looking for?');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('AI chatbots');
    await expect(searchInput).toHaveValue('AI chatbots');
  });

  test('should navigate to blog page', async ({ page }) => {
    await page.goto('/');

    // Click on blog link
    await page.locator('a[href="/blog"]').first().click();

    // Check if we're on the blog page
    await expect(page.getByRole('heading', { name: 'Blog' })).toBeVisible();
  });

  test('should have theme toggle', async ({ page }) => {
    await page.goto('/');

    // Check if theme toggle button is present (look for the actual button)
    await expect(page.locator('button').filter({ hasText: /sun|moon/i }).first()).toBeVisible();
  });
});

test.describe('Health endpoint', () => {
  test('should return healthy status', async ({ request }) => {
    const response = await request.get('/healthz');
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.status).toBe('healthy');
    expect(data.timestamp).toBeDefined();
  });
});

test.describe('Blog', () => {
  test('should display blog posts', async ({ page }) => {
    await page.goto('/blog');

    // Check if blog posts are displayed
    await expect(page.getByText('The Future of AI in Web Development')).toBeVisible();
    await expect(page.getByText('Building Intelligent Chatbots for Better Customer Service')).toBeVisible();
    await expect(page.getByText('SEO Strategies for Modern Websites')).toBeVisible();
  });

  test('should navigate to individual blog post', async ({ page }) => {
    await page.goto('/blog');

    // Click on a blog post link
    await page.getByRole('link', { name: 'The Future of AI in Web Development' }).click();

    // Check if we're on the blog post page
    await expect(page.getByRole('heading', { name: 'The Future of AI in Web Development' })).toBeVisible();
  });
});
