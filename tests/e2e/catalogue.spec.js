// Parcours du catalogue dans un vrai navigateur.
const { test, expect } = require('@playwright/test');

async function openCatalogue(page) {
  await page.goto('/catalogue.html');
  await expect(page.locator('.card').first()).toBeVisible();
}

test('recherche une pièce par son nom', async ({ page }) => {
  await openCatalogue(page);
  await page.locator('#q').fill('5090');
  await expect(page.locator('.card')).toHaveCount(1);
  await expect(page.locator('.card h2').first()).toContainText('RTX 5090');
  await expect(page.locator('#count')).toContainText('1 pièce affichée');
});

test('filtre par catégorie et par marque', async ({ page }) => {
  await openCatalogue(page);
  await page.locator('#cat').selectOption('gpu');
  await expect(page.locator('#count')).toContainText('Cartes graphiques');
  const gpuCount = await page.locator('.card').count();
  expect(gpuCount).toBeGreaterThan(50);

  const brands = await page.locator('#brand option').evaluateAll((opts) => opts.map((o) => o.value).filter((v) => v !== 'all'));
  expect(brands.length).toBeGreaterThan(2);
  const brand = brands[0];

  await page.locator('#brand').selectOption(brand);
  await expect(page.locator('#brand')).toHaveValue(brand);
  await expect(page.locator('#count')).toContainText('pièces affichées');
  await expect
    .poll(async () => page.locator('.card').count())
    .toBeLessThan(gpuCount);
  expect(await page.locator('.card').count()).toBeGreaterThan(0);
});

test('trie par prix croissant', async ({ page }) => {
  await openCatalogue(page);
  await page.locator('#cat').selectOption('gpu');
  await page.locator('#sort').selectOption('pa');
  const prices = await page.locator('.card .p').allInnerTexts();
  const values = prices.map((t) => Number(t.replace(/[^\d]/g, '')));
  const sorted = [...values].sort((a, b) => a - b);
  expect(values).toEqual(sorted);
});

test('ouvre la fiche technique d’une pièce', async ({ page }) => {
  await openCatalogue(page);
  await page.locator('#q').fill('5090');
  await expect(page.locator('.card')).toHaveCount(1);
  await page.locator('.card .acts button', { hasText: 'Fiche' }).click();

  const dialog = page.locator('#dlg');
  await expect(dialog).toHaveAttribute('open', '');
  await expect(page.locator('#dlg-title')).toContainText('RTX 5090');
  await expect(page.locator('#dlg-body tr')).not.toHaveCount(0);
  await expect(page.locator('#dlg-body')).toContainText('Prix indicatif');
  await page.locator('#dlg-ok').click();
  await expect(dialog).not.toHaveAttribute('open', '');
});

test('compare deux composants', async ({ page }) => {
  await openCatalogue(page);
  await page.locator('#cat').selectOption('gpu');

  const compare = page.locator('.card .acts button', { hasText: 'Comparer' });
  await compare.nth(0).click();
  await page.locator('.card .acts button', { hasText: 'Comparer' }).nth(1).click();

  const bar = page.locator('#cmpbar');
  await expect(bar).toBeVisible();
  await expect(page.locator('#cmp-txt')).toContainText('À comparer (2/4)');
  await expect(page.locator('#cmp-go')).toBeEnabled();

  await page.locator('#cmp-go').click();
  await expect(page.locator('#dlg')).toHaveAttribute('open', '');
  await expect(page.locator('#dlg-body thead th')).toHaveCount(3);
  await expect(page.locator('#dlg-body tbody tr').first()).toContainText('Catégorie');
  await page.locator('#dlg-x').click();
  await expect(page.locator('#dlg')).not.toHaveAttribute('open', '');
});

test('le filtre de compatibilité utilise la configuration en cours', async ({ page }) => {
  await page.goto('/catalogue.html');
  await expect(page.locator('.card').first()).toBeVisible();

  // Configuration AM5 mini-ITX enregistrée, comme le ferait le configurateur.
  await page.evaluate(() => {
    const B = window.BF;
    const sel = {
      cpu: B.CAT.cpu.find((x) => x.n === 'Ryzen 5 7600'),
      mb: B.CAT.mb.find((x) => x.n.includes('B650I')),
      case: B.CAT['case'].find((x) => /NR200P/.test(x.n))
    };
    localStorage.setItem('butterfix.current.v1', JSON.stringify({ ids: B.encodeIds(sel).split(','), res: '1080p', usage: 'jeu' }));
  });
  await page.reload();
  await expect(page.locator('#cfgbox')).toBeVisible();
  await expect(page.locator('#onlycompat')).toBeEnabled();

  await page.locator('#onlycompat').click();
  await page.locator('#cat').selectOption('gpu');
  await expect(page.locator('#count')).toContainText('compatibles avec ta config');

  await expect(page.locator('.card h2', { hasText: 'RTX 5090' })).toHaveCount(0);
  const visible = await page.locator('.card').count();
  expect(visible).toBeGreaterThan(40);
  expect(visible).toBeLessThan(67);

  await page.locator('#onlycompat').click();
  await expect(page.locator('.card h2', { hasText: 'RTX 5090' })).toHaveCount(1);
});

test('sans configuration, le filtre est désactivé', async ({ page }) => {
  await page.goto('/catalogue.html');
  await page.evaluate(() => localStorage.removeItem('butterfix.current.v1'));
  await page.reload();
  await expect(page.locator('.card').first()).toBeVisible();
  await expect(page.locator('#onlycompat')).toBeDisabled();
  await expect(page.locator('#cfgbox')).toBeHidden();
});

test('aucun débordement horizontal sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/catalogue.html');
  await expect(page.locator('.card').first()).toBeVisible();
  const sizes = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(sizes.document).toBeLessThanOrEqual(sizes.viewport + 1);
});
