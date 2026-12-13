#!/usr/bin/env node
// Écrit la copie Depot CI du workflow de test, reprise du workflow GitHub Actions.
// La référence reste .github/workflows/e2e.yml : les étapes et leurs commandes
// sont comparées avant écriture, donc la copie ne dérive pas en silence.
// Aucun secret, aucun service externe.
// Usage : npm run depot:workflow
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SOURCE = path.join(ROOT, '.github/workflows/e2e.yml');
const TARGET = path.join(ROOT, '.depot/workflows/e2e.yml');
const RUNNER = 'depot-ubuntu-24.04-4';
// Référence à un coffre de secrets : la copie Depot n'en veut aucune.
const SECRET_REF = new RegExp('secrets\\s*\\\.');

const WORKFLOW = `name: Tests navigateur ButterFix (Depot CI)

# Copie du workflow .github/workflows/e2e.yml pour Depot CI.
# Le workflow GitHub Actions reste en place : les deux tournent en parallèle
# jusqu'à la bascule. Aucun service externe, aucun secret.
on:
  push:
  pull_request:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  e2e:
    # Sandbox Depot 4 vCPU / 16 Go : Chromium et les 2 workers Playwright.
    runs-on: ${RUNNER}
    timeout-minutes: 20
    steps:
      - name: Récupérer le code du dépôt
        uses: actions/checkout@v4

      - name: Configurer Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '22'

      - name: Installer les dépendances
        run: npm ci --no-audit --no-fund

      - name: Vérifier le catalogue et les pages
        run: npm test

      - name: Installer Chromium
        run: npx playwright install --with-deps chromium

      - name: Lancer les tests navigateur
        run: npm run test:e2e

      - name: Publier le rapport en cas d’échec
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: rapport-playwright
          path: |
            playwright-report/
            test-results/
          retention-days: 7
`;

// Commandes exécutées, dans l’ordre : la copie doit lancer les mêmes.
function commands(text) {
  return text
    .split('\n')
    .map((line) => /^\s+run:\s+(.*)$/.exec(line))
    .filter(Boolean)
    .map((match) => match[1].trim());
}

const source = fs.readFileSync(SOURCE, 'utf8');
if (SECRET_REF.test(source) || SECRET_REF.test(WORKFLOW)) {
  throw new Error('Le workflow utilise des secrets : rien n’a été écrit.');
}

const expected = commands(source);
const actual = commands(WORKFLOW);
if (expected.join('\n') !== actual.join('\n')) {
  throw new Error(
    `La copie Depot ne lance pas les mêmes commandes que ${path.relative(ROOT, SOURCE)}.\n` +
      `GitHub : ${expected.join(' | ')}\nDepot : ${actual.join(' | ')}`
  );
}

fs.mkdirSync(path.dirname(TARGET), { recursive: true });
fs.writeFileSync(TARGET, WORKFLOW);
console.log(`Écrit ${path.relative(ROOT, TARGET)} (runner ${RUNNER}, ${actual.length} commandes vérifiées).`);
