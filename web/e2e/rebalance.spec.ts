import { expect, test } from '@playwright/test'

test('recomputes the recommendation when a price changes', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1, name: 'Portfolio rebalance' })).toBeVisible()
  await expect(page.getByTestId('total-value')).toHaveText('$10,000.00')

  const panel = page.getByRole('region', { name: 'Rebalance' })
  const aapl = panel.getByRole('row').filter({ hasText: 'AAPL' })
  const meta = panel.getByRole('row').filter({ hasText: 'META' })

  await expect(aapl).toContainText('BUY 4 shares')
  await expect(meta).toContainText('SELL 2 shares')
  await expect(page.getByTestId('residual')).toHaveText('$0.00')

  await page.getByLabel('Price for META').fill('550.00')

  await expect(page.getByTestId('total-value')).toHaveText('$10,500.00')
  await expect(aapl).toContainText('BUY 4 shares')
  await expect(meta).toContainText('SELL 2 shares')
  await expect(page.getByTestId('residual')).toHaveText('$100.00')

  await page.getByLabel('Target weight for AAPL').fill('70')
  await page.getByLabel('Target weight for META').fill('30')

  await expect(aapl).toContainText('BUY 8 shares')
  await expect(meta).toContainText('SELL 4 shares')
  await expect(page.getByTestId('residual')).toHaveText('$200.00')

  await page.getByLabel('Target weight for META').fill('35')

  await expect(page.getByRole('alert')).toContainText('instead of 10000')
})
