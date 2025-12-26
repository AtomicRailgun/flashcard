import { test, expect } from '@playwright/test';

test.describe('Flashcard App E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate from Home to Study Mode', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Spanish Flashcards' })).toBeVisible();
    
    // Click Study Mode
    await page.getByRole('link', { name: 'Study Mode' }).click();
    
    // Verify we are on Category Selection
    await expect(page.getByRole('heading', { name: 'Select a Category' })).toBeVisible();
    await expect(page.getByText('Choose a topic to study:')).toBeVisible();
  });

  test('should allow selecting a category and studying flashcards', async ({ page }) => {
    // Navigate to Study Mode
    await page.getByRole('link', { name: 'Study Mode' }).click();

    // Select Animals category
    await page.getByRole('button', { name: 'animals' }).click();

    // Verify Study Page for Animals
    await expect(page.getByRole('heading', { name: 'Study: ANIMALS' })).toBeVisible();
    
    // Check first card (Front)
    // Based on static data: spanish: 'el gato', english: 'the cat'
    const card = page.locator('.flashcard');
    await expect(card).toBeVisible();
    await expect(page.getByText('el gato')).toBeVisible();
    
    // Check if back text is hidden
    // Playwright sees the element in viewport even if rotated 180deg with backface-visibility: hidden.
    // Instead, we check if the parent .flashcard does NOT have the .flipped class.
    await expect(card).not.toHaveClass(/flipped/);

    // Flip card
    await card.click();
    
    // Check if flipped
    await expect(card).toHaveClass(/flipped/);
    await expect(page.getByText('the cat')).toBeVisible();

    // Flip back
    await card.click();
    await expect(card).not.toHaveClass(/flipped/);
    await expect(page.getByText('el gato')).toBeVisible();
  });

  test('should navigate through cards', async ({ page }) => {
    // Go to Animals study directly
    await page.goto('/study/animals');

    // Check pagination state (start)
    const prevBtn = page.getByRole('button', { name: 'Previous' });
    const nextBtn = page.getByRole('button', { name: 'Next' });

    await expect(prevBtn).toBeDisabled();
    await expect(nextBtn).toBeEnabled();

    // Go to next card (Card 2)
    // a1 -> a2 (el perro)
    await nextBtn.click();
    await expect(page.getByText('el perro')).toBeVisible();
    await expect(prevBtn).toBeEnabled();

    // Go to next card (Card 3)
    // a2 -> a3 (el pájaro)
    await nextBtn.click();
    await expect(page.getByText('el pájaro')).toBeVisible();
    
    // Check if next is disabled (assuming 3 cards)
    await expect(nextBtn).toBeDisabled();

    // Go back
    await prevBtn.click();
    await expect(page.getByText('el perro')).toBeVisible();
  });

  test('should return to category selection', async ({ page }) => {
    await page.goto('/study/animals');
    await page.getByRole('link', { name: 'Back to Categories' }).click();
    await expect(page.getByRole('heading', { name: 'Select a Category' })).toBeVisible();
  });
});

