import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a página inicial conecta à API real', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Rei do Açaí' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Loja conectada');
});

test('sem violações graves de acessibilidade', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Loja conectada');
  const { violations } = await new AxeBuilder({ page }).analyze();
  const graves = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(graves.map((v) => v.id)).toEqual([]);
});
