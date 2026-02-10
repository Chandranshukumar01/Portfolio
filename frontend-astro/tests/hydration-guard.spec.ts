import { test, expect } from '@playwright/test';

test.describe('Hydration Guard', () => {
  test('homepage loads without hydration errors', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check for common hydration error indicators
    const hydrationErrors = errors.filter(e => 
      e.includes('hydrat') || 
      e.includes('Hydration') ||
      e.includes('did not match') ||
      e.includes('Text content does not match')
    );
    
    expect(hydrationErrors).toHaveLength(0);
  });

  test('contact page loads without hydration errors', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/contact');
    await page.waitForLoadState('networkidle');
    
    const hydrationErrors = errors.filter(e => 
      e.includes('hydrat') || 
      e.includes('Hydration') ||
      e.includes('did not match') ||
      e.includes('Text content does not match')
    );
    
    expect(hydrationErrors).toHaveLength(0);
  });

  test('stats page loads without hydration errors', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/stats');
    await page.waitForLoadState('networkidle');
    
    const hydrationErrors = errors.filter(e => 
      e.includes('hydrat') || 
      e.includes('Hydration') ||
      e.includes('did not match') ||
      e.includes('Text content does not match')
    );
    
    expect(hydrationErrors).toHaveLength(0);
  });
});
