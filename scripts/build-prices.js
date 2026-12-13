/**
 * ButterFix — fabrique data/prices.js à partir de data/prices.json.
 *
 * Le site est statique : le navigateur ne peut pas lire un fichier JSON sans
 * requête. Ce script écrit la table des prix vérifiés dans un fichier JS chargé
 * avant catalog.js. Il refuse les offres incomplètes et les identifiants
 * inconnus du catalogue.
 *
 * Usage :
 *   node scripts/build-prices.js           -> écrit data/prices.js
 *   node scripts/build-prices.js --check   -> vérifie que le fichier est à jour
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'data', 'prices.json');
const OUT = path.join(ROOT, 'data', 'prices.js');
const CHECK = process.argv.includes('--check');

function fail(msg) {
  console.error('❌ ' + msg);
  process.exit(1);
}

function readJson() {
  if (!fs.existsSync(SRC)) fail('data/prices.json introuvable.');
  try {
    return JSON.parse(fs.readFileSync(SRC, 'utf8'));
  } catch (e) {
    fail('data/prices.json n’est pas un JSON valide : ' + e.message);
  }
}

const BF0 = require(path.join(ROOT, 'catalog.js'));

function currencyOf(o, data) {
  return (o && o.currency) || (data && data.currency) || 'EUR';
}

// Un prix relevé dans une autre monnaie passe en euros avec le taux de
// référence (BF.FX). Le prix d’origine reste dans l’offre.
function euroOf(o, data) {
  const cur = currencyOf(o, data);
  if (cur === 'EUR') return o.price;
  const rate = BF0.FX.rates[cur];
  if (!rate) return null;
  return Math.round((o.price / rate) * 100) / 100;
}

function problems(o, data) {
  const out = [];
  if (!o || typeof o !== 'object') return ['offre illisible'];
  if (!o.component_id) out.push('component_id manquant');
  if (typeof o.price !== 'number' || !isFinite(o.price) || o.price <= 0) out.push('price invalide');
  if (!o.source) out.push('source manquante');
  if (!o.checked_at || isNaN(Date.parse(o.checked_at))) out.push('checked_at invalide');
  if (o.verified !== true) out.push('verified n’est pas true');
  if (!BF0.FX.rates[currencyOf(o, data)]) out.push('monnaie inconnue : ' + currencyOf(o, data));
  return out;
}

function build() {
  const data = readJson();
  if (!Array.isArray(data.offers)) fail('data/prices.json doit contenir un tableau « offers ».');

  const BF = require(path.join(ROOT, 'catalog.js'));
  const known = {};
  Object.keys(BF.CAT).forEach((cat) => {
    BF.CAT[cat].forEach((it) => {
      known[it.id] = true;
      (it.vs || []).forEach((v) => { known[v.id] = true; });
    });
  });

  // Plusieurs offres peuvent viser la même pièce (deux enseignes). La table
  // garde la moins chère en stock, plus la liste des offres pour comparer.
  const byId = {};
  let skipped = 0;
  for (const offer of data.offers) {
    const bad = problems(offer, data);
    if (bad.length) {
      console.warn(`⚠️  Refusée (${(offer && offer.component_id) || 'sans identifiant'}) : ${bad.join(', ')}`);
      skipped++;
      continue;
    }
    if (!known[offer.component_id]) {
      console.warn(`⚠️  Refusée (${offer.component_id}) : identifiant absent du catalogue.`);
      skipped++;
      continue;
    }
    const currency = currencyOf(offer, data);
    const clean = {
      p: euroOf(offer, data),
      native: offer.price,
      currency: currency,
      source: offer.source,
      date: offer.checked_at,
      url: offer.url || '',
      stock: offer.stock === 'out' ? 'out' : 'in',
      model: offer.model || ''
    };
    (byId[offer.component_id] = byId[offer.component_id] || []).push(clean);
  }

  const table = {};
  let compared = 0;
  Object.keys(byId).forEach((id) => {
    const list = byId[id].slice().sort((a, b) =>
      (a.stock === 'out' ? 1 : 0) - (b.stock === 'out' ? 1 : 0) || a.p - b.p || a.source.localeCompare(b.source));
    const best = list[0];
    table[id] = {
      p: best.p,
      native: best.native,
      source: best.source,
      date: best.date,
      url: best.url,
      stock: best.stock,
      model: best.model,
      currency: best.currency,
      offers: list
    };
    if (list.length > 1) compared++;
  });

  const body = '// Fichier généré par scripts/build-prices.js depuis data/prices.json.\n' +
    '// Ne pas modifier à la main : change data/prices.json puis relance le script.\n' +
    '(function(root){\n' +
    'var P=' + JSON.stringify(table, null, 0) + ';\n' +
    'root.BF_PRICES=P;\n' +
    'if(typeof module!==\'undefined\'&&module.exports)module.exports=P;\n' +
    '})(typeof globalThis!==\'undefined\'?globalThis:this);\n';

  if (CHECK) {
    const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (current !== body) fail('data/prices.js n’est pas à jour. Lance « npm run prices:build ».');
    console.log(`✅ data/prices.js est à jour (${Object.keys(table).length} prix vérifiés).`);
    return;
  }

  fs.writeFileSync(OUT, body);
  const sources = {};
  data.offers.forEach((o) => { if (o && o.source) sources[o.source] = 1; });
  console.log(`✅ ${Object.keys(table).length} prix vérifié(s) écrit(s) dans data/prices.js, ` +
    `${data.offers.length - skipped} offre(s) sur ${Object.keys(sources).length} enseigne(s), ` +
    `${compared} pièce(s) avec plusieurs enseignes` +
    (skipped ? `, ${skipped} offre(s) ignorée(s).` : '.'));
}

build();
