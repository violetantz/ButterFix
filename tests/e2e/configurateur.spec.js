// Parcours du configurateur dans un vrai navigateur.
const { test, expect } = require('@playwright/test');

const tab = (page, label) => page.locator('.tab', { hasText: label });
const card = (page, text) => page.locator('.card', { hasText: text }).first();

async function fresh(page) {
  await page.goto('/configurateur.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.card').first()).toBeVisible();
}

async function pick(page, tabLabel, search, cardText) {
  await tab(page, tabLabel).click();
  await expect(page.locator('#search')).toBeVisible();
  await page.locator('#search').fill(search);
  await expect(page.locator('.card').first()).toBeVisible();
  await card(page, cardText).click();
}

test('sélectionne une pièce, met à jour le total et la progression', async ({ page }) => {
  await fresh(page);
  await expect(page.locator('#total')).toHaveText('0 €');
  await expect(page.locator('#prog-txt')).toHaveText('0 / 8');

  await page.locator('.card').first().click();

  await expect(page.locator('#build li').first()).toContainText('Ryzen 5 3600');
  await expect(page.locator('#prog-txt')).toHaveText('1 / 8');
  await expect(page.locator('#total')).not.toHaveText('0 €');
  await expect(page.locator('#status')).not.toHaveClass(/bad/);
});

test('signale une mémoire DDR5 sur une carte mère DDR4', async ({ page }) => {
  await fresh(page);
  await pick(page, 'Carte mère', 'B450', 'B450 · ATX');
  await pick(page, 'Mémoire', 'DDR5', 'DDR5');

  await expect(page.locator('#status')).toHaveClass(/bad/);
  await expect(page.locator('#status')).toContainText('Carte mère DDR4, mémoire DDR5');
  await expect(page.locator('#status')).toContainText('L’encoche des barrettes est différente');
});

test('signale une carte graphique trop longue pour le boîtier', async ({ page }) => {
  await fresh(page);
  await pick(page, 'Carte graphique', '5090', 'RTX 5090');
  await pick(page, 'Boîtier', 'NR200P', 'NR200P');

  await expect(page.locator('#status')).toHaveClass(/bad/);
  await expect(page.locator('#status')).toContainText('336 mm, boîtier limité à 330 mm');
});

test('retire une pièce et remet le total à jour', async ({ page }) => {
  await fresh(page);
  await page.locator('.card').first().click();
  const total = await page.locator('#total').innerText();
  expect(total).not.toBe('0 €');

  await page.locator('#build button[aria-label^="Retirer"]').first().click();
  await expect(page.locator('#build li')).toHaveCount(1);
  await expect(page.locator('#total')).toHaveText('0 €');
  await expect(page.locator('#prog-txt')).toHaveText('0 / 8');
});

test('sauvegarde une configuration et la retrouve après rechargement', async ({ page }) => {
  await fresh(page);
  await page.locator('.card').first().click();
  const total = await page.locator('#total').innerText();

  await page.locator('#savename').fill('Config E2E');
  await page.locator('#save').click();

  await expect(page.locator('#toast')).toContainText('enregistrée');
  await expect(page.locator('#saved li')).toHaveCount(1);
  await expect(page.locator('#saved-n')).toHaveText('1');

  await page.locator('#saved-wrap summary').click();
  await expect(page.locator('#saved li').first()).toBeVisible();
  await expect(page.locator('#saved li').first()).toContainText('Config E2E');

  await page.reload();
  await expect(page.locator('#total')).toHaveText(total);
  await expect(page.locator('#saved li')).toHaveCount(1);

  // La configuration enregistrée se recharge après avoir vidé la sélection.
  await page.locator('#build button[aria-label^="Retirer"]').first().click();
  await expect(page.locator('#total')).toHaveText('0 €');
  await page.locator('#saved-wrap summary').click();
  await page.locator('#saved li button', { hasText: 'Charger' }).first().click();
  await expect(page.locator('#total')).toHaveText(total);
  await expect(page.locator('#toast')).toContainText('chargée');
});

test('garde la configuration en cours au rechargement', async ({ page }) => {
  await fresh(page);
  await page.locator('.card').first().click();
  const total = await page.locator('#total').innerText();

  await page.reload();
  await expect(page.locator('#total')).toHaveText(total);
  await expect(page.locator('#build li').first()).toContainText('Ryzen');
});

test('copie un lien de partage qui recharge la même configuration', async ({ page, context, browser }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await fresh(page);
  await page.locator('.card').first().click();
  const total = await page.locator('#total').innerText();

  await page.locator('#share').click();
  await expect(page.locator('#toast')).toContainText('copié');

  const url = page.url();
  expect(url).toContain('#b=');
  expect(decodeURIComponent(url.split('#b=')[1]).split(',')).toHaveLength(8);

  const copy = await browser.newPage();
  await copy.goto(url);
  await expect(copy.locator('#total')).toHaveText(total);
  await expect(copy.locator('#build li').first()).toContainText('Ryzen');
  await expect(copy.locator('#toast')).toContainText('chargée depuis le lien');
  await copy.close();
});

test('un lien invalide affiche un message', async ({ page }) => {
  await page.goto('/configurateur.html#b=inconnu,zzz');
  await expect(page.locator('#toast')).toContainText('Lien invalide');
  await expect(page.locator('#total')).toHaveText(/€/);
});

test('le mode débutant compose une configuration complète et compatible', async ({ page }) => {
  await fresh(page);
  await page.locator('#budget').fill('1400');
  await page.locator('#compose').click();

  await expect(page.locator('#easy-msg')).toContainText('Configuration composée');
  await expect(page.locator('#build li')).toHaveCount(8);
  await expect(page.locator('#status')).toHaveClass(/ok/);
  await expect(page.locator('#total')).not.toHaveText('0 €');
});

test('la fiche imprimable reprend la configuration', async ({ page }) => {
  await fresh(page);
  await page.locator('#res button', { hasText: '1440p' }).click();
  await page.locator('.card').first().click();

  const href = await page.locator('#printlink').getAttribute('href');
  expect(href).toContain('res=1440p');
  expect(href).toContain('#b=');

  await page.goto(href);
  await expect(page.locator('tbody tr')).toHaveCount(8);
  await expect(page.locator('.head .sub').first()).toContainText('1440p');
  await expect(page.locator('.notes .link')).toContainText('Lien de cette configuration');
});

test('aucun débordement horizontal sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/configurateur.html');
  await expect(page.locator('.card').first()).toBeVisible();

  const sizes = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(sizes.document).toBeLessThanOrEqual(sizes.viewport + 1);
});
