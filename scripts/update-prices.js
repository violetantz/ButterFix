/**
 * ButterFix — import de prix vérifiés.
 *
 * Ce script n’invente aucun prix. Il lit data/prices.json, refuse toute offre
 * qui n’est pas explicitement marquée comme vérifiée, puis écrit uniquement les
 * prix vérifiés dans Supabase.
 *
 * Sans offre vérifiée (le fichier livré est vide), le script ne fait rien et
 * sort avec le code 0 : il n’écrase jamais les prix existants.
 *
 * Variables d’environnement (jamais dans le dépôt) :
 *   SUPABASE_URL, SUPABASE_SERVICE_KEY
 *
 * Usage :
 *   node scripts/update-prices.js            -> simulation, aucune écriture
 *   node scripts/update-prices.js --apply    -> écriture réelle
 */

const fs = require('fs');
const path = require('path');

const APPLY = process.argv.includes('--apply');
const FILE = path.join(__dirname, '..', 'data', 'prices.json');

function fail(msg) {
  console.error('❌ ' + msg);
  process.exit(1);
}

function loadOffers() {
  if (!fs.existsSync(FILE)) fail('Fichier data/prices.json introuvable.');
  let data;
  try {
    data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch (e) {
    fail('data/prices.json n’est pas un JSON valide : ' + e.message);
  }
  if (!Array.isArray(data.offers)) fail('data/prices.json doit contenir un tableau « offers ».');
  return data.offers;
}

// Une offre n’est retenue que si elle est complète et marquée vérifiée.
function validOffer(o) {
  const problems = [];
  if (!o || typeof o !== 'object') return ['offre illisible'];
  if (!o.component_id) problems.push('component_id manquant');
  if (typeof o.price !== 'number' || !isFinite(o.price) || o.price <= 0) problems.push('price invalide');
  if (!o.source) problems.push('source manquante');
  if (!o.checked_at || isNaN(Date.parse(o.checked_at))) problems.push('checked_at invalide');
  if (o.verified !== true) problems.push('verified n’est pas true');
  return problems;
}

async function main() {
  const offers = loadOffers();
  const good = [];
  const bad = [];

  for (const offer of offers) {
    const problems = validOffer(offer);
    if (problems.length) bad.push({ offer, problems });
    else good.push(offer);
  }

  console.log(`ButterFix — ${offers.length} offre(s) dans data/prices.json, ${good.length} vérifiée(s).`);
  for (const b of bad) {
    console.warn(`⚠️  Refusée (${b.offer && b.offer.component_id || 'sans identifiant'}) : ${b.problems.join(', ')}`);
  }

  if (!good.length) {
    console.log('ℹ️  Aucun prix vérifié à importer. Rien n’a été modifié.');
    return;
  }

  const url = (process.env.SUPABASE_URL || '').trim();
  const key = (process.env.SUPABASE_SERVICE_KEY || '').trim();

  if (!url || !key) {
    console.log('ℹ️  SUPABASE_URL / SUPABASE_SERVICE_KEY absents : mode simulation.');
    for (const o of good) console.log(`   ${o.component_id} → ${o.price} ${o.currency || 'EUR'} (${o.source})`);
    if (APPLY) fail('Impossible d’écrire sans les variables SUPABASE_URL et SUPABASE_SERVICE_KEY.');
    return;
  }

  let createClient;
  try {
    ({ createClient } = require('@supabase/supabase-js'));
  } catch (e) {
    fail('Le paquet @supabase/supabase-js est absent. Lance « npm install ».');
  }

  const supabase = createClient(url, key);
  const now = new Date().toISOString();
  let written = 0;

  for (const o of good) {
    const row = {
      component_id: o.component_id,
      price: o.price,
      currency: o.currency || 'EUR',
      source: o.source,
      last_updated: o.checked_at,
      verified: true,
      imported_at: now
    };
    if (!APPLY) {
      console.log(`   [simulation] ${o.component_id} → ${o.price} ${row.currency}`);
      continue;
    }
    const { error } = await supabase.from('component_offers').upsert(row, { onConflict: 'component_id' });
    if (error) {
      console.error(`❌ ${o.component_id} : ${error.message}`);
      process.exitCode = 1;
    } else {
      written++;
    }
  }

  if (!APPLY) {
    console.log('ℹ️  Simulation terminée. Relance avec --apply pour écrire dans Supabase.');
    return;
  }
  console.log(`✅ ${written} prix vérifié(s) importé(s).`);
}

main().catch((e) => fail(e.message));
