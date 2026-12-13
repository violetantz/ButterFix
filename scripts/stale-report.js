#!/usr/bin/env node
// Liste les offres de data/prices.json qui dépassent le délai de revérification.
// Le rapport sert de corps à l'issue GitHub créée par .github/workflows/stale-prices.yml.
//   node scripts/stale-report.js           → rapport Markdown sur la sortie standard
//   node scripts/stale-report.js --count   → nombre d'offres périmées
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const STALE_DAYS = 30;
const DAY = 86400000;

function nameOf(id) {
  const BF = require(path.join(ROOT, 'catalog.js'));
  for (const cat of BF.CAT_ORDER) {
    for (const it of BF.CAT[cat]) {
      if (it.id === id) return it.n || it.id;
      const v = (it.vs || []).find((x) => x.id === id);
      if (v) return v.n || v.short || id;
    }
  }
  return id;
}

function decorate(offer) {
  return {
    id: offer.component_id,
    name: nameOf(offer.component_id),
    source: offer.source || 'revendeur',
    date: offer.checked_at,
    stock: offer.stock === 'out' ? 'rupture' : 'en stock',
    price: offer.price,
    url: offer.url || ''
  };
}

// Offres dont le relevé date de plus de 30 jours. `today` est injectable pour les tests.
function staleOffers(offers, today) {
  const now = today ? Date.parse(today) : Date.now();
  return offers
    .map((offer) => {
      const t = Date.parse(String((offer && offer.checked_at) || ''));
      if (isNaN(t)) return { offer: decorate(offer), days: null };
      return { offer: decorate(offer), days: Math.floor((now - t) / DAY) };
    })
    .filter((row) => row.days === null || row.days > STALE_DAYS)
    .sort((a, b) => (b.days || 0) - (a.days || 0));
}

function frDate(iso) {
  const t = Date.parse(String(iso || ''));
  if (isNaN(t)) return String(iso || '?');
  const d = new Date(t);
  return String(d.getUTCDate()).padStart(2, '0') + '/' + String(d.getUTCMonth() + 1).padStart(2, '0') + '/' + d.getUTCFullYear();
}

function report(offers, today) {
  const stale = staleOffers(offers, today);
  const sources = {};
  offers.forEach((o) => { sources[o.source || 'revendeur'] = (sources[o.source || 'revendeur'] || 0) + 1; });
  const total = Object.keys(sources).map((s) => `${s} ${sources[s]}`).join(', ');

  if (!stale.length) {
    return '## Aucune offre à revérifier\n\n' +
      `${offers.length} offres dans \`data/prices.json\` (${total}), toutes relevées depuis ${STALE_DAYS} jours ou moins.\n\n` +
      'Rien à faire. Cette issue se ferme toute seule.\n';
  }

  const rows = stale.map((row) => {
    const o = row.offer;
    const age = row.days === null ? 'date illisible' : `${row.days} jours`;
    const link = o.url ? `[${o.source}](${o.url})` : o.source;
    return `| ${o.name} | ${link} | ${frDate(o.date)} | ${age} | ${o.stock} |`;
  }).join('\n');

  return `## ${stale.length} offre(s) à revérifier\n\n` +
    `Le relevé dépasse ${STALE_DAYS} jours. Le site affiche déjà « · à revérifier » sur ces pièces : ` +
    'il faut confirmer le prix et la date.\n\n' +
    `Offres du fichier : ${offers.length} (${total}).\n\n` +
    '| Pièce | Enseigne | Relevé le | Âge | Stock |\n' +
    '| --- | --- | --- | --- | --- |\n' +
    rows + '\n\n' +
    '### Comment corriger\n\n' +
    '1. Ouvre le lien de l’offre et note le prix, le stock et le modèle exact.\n' +
    '2. Mets à jour `price`, `stock`, `model` et `checked_at` dans `data/prices.json`.\n' +
    '3. Lance `npm run prices:build` puis `npm test`.\n' +
    '4. Commit et push sur la branche de travail, pas sur `main`.\n\n' +
    'L’issue se met à jour à chaque passage du workflow, et se ferme quand la liste est vide.\n';
}

module.exports = { staleOffers: staleOffers, report: report, STALE_DAYS: STALE_DAYS };

if (require.main === module) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'prices.json'), 'utf8'));
  const offers = Array.isArray(data.offers) ? data.offers : [];
  if (process.argv.includes('--count')) {
    process.stdout.write(String(staleOffers(offers).length) + '\n');
  } else {
    process.stdout.write(report(offers));
    if (staleOffers(offers).length) process.exitCode = 1;
  }
}
