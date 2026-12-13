const test = require('node:test');
const assert = require('node:assert');
const BF = require('../catalog.js');

function find(cat, re) {
  const it = BF.CAT[cat].find((x) => re.test(x.n));
  assert.ok(it, `pièce introuvable dans ${cat} : ${re}`);
  return it;
}
function findVariant(cat, re, ptype) {
  for (const base of BF.CAT[cat]) {
    for (const v of base.vs || []) {
      if (re.test(v.n) && (!ptype || v.ptype === ptype)) return v;
    }
  }
  assert.fail(`variante introuvable dans ${cat} : ${re} ${ptype || ''}`);
}
function msgs(st) {
  return BF.problems(st).map((p) => p.msg).join(' | ');
}

test('le catalogue contient chaque famille de pièces', () => {
  ['cpu', 'gpu', 'mb', 'ram', 'sto', 'cool', 'case', 'psu'].forEach((cat) => {
    assert.ok(BF.CAT[cat].length > 0, `catégorie vide : ${cat}`);
  });
  assert.ok(BF.CAT.cpu.length >= 60);
  assert.ok(BF.CAT.gpu.length >= 60);
  assert.ok(BF.CAT.mb.length >= 40);
});

test('chaque pièce a un identifiant unique, un nom et un prix valide', () => {
  const seen = new Set();
  ['cpu', 'gpu', 'mb', 'ram', 'sto', 'cool', 'case', 'psu'].forEach((cat) => {
    BF.flat(cat).forEach((it) => {
      assert.ok(it.id, `identifiant manquant (${cat})`);
      assert.ok(!seen.has(it.id), `identifiant en double : ${it.id}`);
      seen.add(it.id);
      assert.ok(typeof it.n === 'string' && it.n.length > 2);
      assert.ok(typeof it.p === 'number' && isFinite(it.p) && it.p >= 0, `prix invalide : ${it.n}`);
    });
  });
});

test('socket incompatible détecté', () => {
  const st = { cpu: find('cpu', /^Ryzen 5 5600$/), mb: find('mb', /B650 · ATX/) };
  assert.match(msgs(st), /Socket AM4 ≠ AM5/);
});

test('génération de mémoire incompatible détectée', () => {
  const st = { mb: find('mb', /B450 · ATX/), ram: find('ram', /32 Go \(2×16\) 5200 MHz DDR5/) };
  assert.match(msgs(st), /Carte mère DDR4, mémoire DDR5/);
});

test('kit 4 barrettes refusé sur Mini-ITX', () => {
  const st = { mb: find('mb', /B650I · Mini-ITX/), ram: find('ram', /128 Go \(4×32\)/) };
  assert.match(msgs(st), /Kit de 4 barrettes/);
});

test('carte mère trop grande pour le boîtier détectée', () => {
  const st = { mb: find('mb', /X870E · E-ATX/), case: find('case', /NR200P/) };
  assert.match(msgs(st), /boîtier incompatible/);
});

test('longueur de carte graphique vérifiée', () => {
  const st = { gpu: find('gpu', /RTX 5090/), case: find('case', /NR200P/) };
  assert.match(msgs(st), /336 mm, boîtier limité à 330 mm/);
});

test('hauteur de ventirad vérifiée', () => {
  const st = { cool: find('cool', /NH-D15 G2/), case: find('case', /Fractal Design Terra/) };
  assert.match(msgs(st), /Boîtier limité|boîtier limité/);
});

test('taille de radiateur vérifiée', () => {
  const st = { cool: find('cool', /AIO 360 mm/), case: find('case', /NR200P/) };
  assert.match(msgs(st), /Radiateur 360 mm non pris en charge/);
});

test('format d’alimentation vérifié', () => {
  const sfx = findVariant('psu', /Corsair SF-L/, 'SFX');
  assert.match(msgs({ psu: sfx, case: find('case', /4000D Airflow/) }), /n’accepte pas une alimentation SFX/);
  assert.strictEqual(BF.problems({ psu: sfx, case: find('case', /NR200P/) }).length, 0);
});

test('puissance de l’alimentation vérifiée', () => {
  const psu = findVariant('psu', /Corsair CX 450 W/);
  const st = { gpu: find('gpu', /RTX 5090/), psu };
  assert.match(msgs(st), /Alimentation de 450 W pour/);
});

test('refroidissement trop faible pour le processeur détecté', () => {
  const st = { cpu: find('cpu', /Ryzen 9 9950X3D/), cool: find('cool', /AXP90-X36/) };
  assert.match(msgs(st), /Refroidissement limité/);
});

test('une configuration cohérente ne produit aucun conflit', () => {
  const st = {
    cpu: find('cpu', /Ryzen 7 9800X3D/),
    mb: find('mb', /B850 · ATX/),
    ram: find('ram', /32 Go \(2×16\) 6000 MHz CL30 DDR5/),
    gpu: find('gpu', /RTX 5070 12 Go/),
    sto: find('sto', /SSD NVMe PCIe 4\.0 1 To/),
    cool: find('cool', /AIO 240 mm/),
    case: find('case', /4000D Airflow/),
    psu: findVariant('psu', /Corsair RMe 850 W/)
  };
  assert.deepStrictEqual(BF.problems(st), []);
  assert.deepStrictEqual(BF.missing(st), []);
});

test('consommation = somme des puissances annoncées', () => {
  const st = { cpu: find('cpu', /Ryzen 5 5600$/), gpu: find('gpu', /RTX 4060 8 Go/) };
  assert.strictEqual(BF.power(st), st.cpu.w + st.gpu.w);
  assert.strictEqual(BF.power({}), 0);
});

test('alerte quand la marge de l’alimentation est faible', () => {
  const base = BF.CAT.psu.find((p) => p.cap === 850 && p.g2 === '80+ Gold');
  assert.ok(base && base.vs && base.vs.length, 'alimentation 850 W Gold introuvable');
  const st = { cpu: find('cpu', /Ryzen 7 9800X3D/), gpu: find('gpu', /RTX 5090/), psu: base.vs[0] };
  assert.ok(BF.power(st) > 0);
  assert.ok(BF.warnings(st).length > 0);
});

test('goulot d’étranglement : processeur faible en 1080p, moins en 4K', () => {
  const cpu = find('cpu', /Core i3-10100F/);
  const gpu = find('gpu', /RTX 4090 24 Go/);
  const fhd = BF.bottleneck(cpu, gpu, '1080p', 'jeu');
  const uhd = BF.bottleneck(cpu, gpu, '4K', 'jeu');
  assert.strictEqual(fhd.s, 'CPU');
  assert.ok(fhd.v > 0);
  assert.ok(fhd.v > uhd.v, 'le 4K doit réduire la limite côté processeur');
  assert.match(fhd.note, /pas une mesure/);
});

test('goulot d’étranglement : configuration équilibrée côté carte graphique', () => {
  const r = BF.bottleneck(find('cpu', /Ryzen 7 9800X3D/), find('gpu', /RTX 5070 12 Go/), '1440p', 'jeu');
  assert.strictEqual(r.s, 'GPU');
  assert.ok(r.v >= 0 && r.v <= 100);
});

test('goulot d’étranglement : aucune pièce sélectionnée', () => {
  const r = BF.bottleneck(null, null, '1080p', 'jeu');
  assert.strictEqual(r.v, null);
  assert.ok(r.txt.length > 10);
});

test('nb de barrettes lu depuis le nom du kit', () => {
  assert.strictEqual(BF.sticks({ n: '32 Go (2×16) DDR4 3200' }), 2);
  assert.strictEqual(BF.sticks({ n: '128 Go (4×32) DDR5 5600' }), 4);
  assert.strictEqual(BF.sticks(null), 0);
});

test('prix affiché en euros', () => {
  assert.match(BF.fmt(1250), /1\s?250\s?€/);
});

test('les avertissements de données sont explicites', () => {
  assert.strictEqual(BF.META.verified, false);
  assert.match(BF.META.priceNote, /indicatif/i);
  assert.match(BF.META.variantNote, /≈/);
  assert.match(BF.META.variantNote, /estimé/i);
  assert.match(BF.META.scoreNote, /mesure/i);
});

test('tout prix de modèle décliné est marqué comme estimé ou vérifié', () => {
  let variants = 0;
  ['cpu', 'gpu', 'mb', 'ram', 'sto', 'cool', 'case', 'psu'].forEach((cat) => {
    BF.CAT[cat].forEach((base) => {
      assert.ok(!base.est, `la pièce de base ne doit pas être estimée : ${base.n}`);
      (base.vs || []).forEach((v) => {
        variants++;
        assert.ok(v.est === true || !!v.verified, `prix ni estimé ni vérifié : ${v.n}`);
        if (v.verified) assert.match(BF.priceNote(v), /^vérifié le \d{2}\/\d{2}\/\d{4} · /);
        assert.ok(v.base === base.id, `lien vers la famille absent : ${v.n}`);
      });
    });
  });
  assert.ok(variants > 500, 'le catalogue doit garder ses modèles déclinés');
});

test('la part estimée du total est calculée et expliquée', () => {
  const gpu = BF.CAT.gpu.find((x) => /RTX 5070 12 Go/.test(x.n));
  const cpu = BF.CAT.cpu.find((x) => /Ryzen 7 9800X3D/.test(x.n));
  const mix = BF.estimatedTotal({ cpu, gpu });
  assert.strictEqual(mix.est, 0);
  assert.strictEqual(mix.note, '');
  assert.strictEqual(mix.total, cpu.p + gpu.p);

  const withModel = BF.estimatedTotal({ cpu, gpu: gpu.vs[0] });
  assert.strictEqual(withModel.count, 1);
  assert.strictEqual(withModel.est, gpu.vs[0].p);
  assert.match(withModel.note, /Dont .* estimés/);
  assert.strictEqual(BF.estimatedTotal({}).note, '');
});

test('filtre de compatibilité : socket, mémoire et longueur GPU', () => {
  const am4Board = { mb: find('mb', /B450 · ATX/) };
  assert.strictEqual(BF.fits(am4Board, 'cpu', find('cpu', /Ryzen 5 5600$/)), true);
  assert.strictEqual(BF.fits(am4Board, 'cpu', find('cpu', /Ryzen 5 7600$/)), false);
  assert.ok(BF.unfits(am4Board, 'cpu', find('cpu', /Ryzen 5 7600$/)).some((p) => /Socket/.test(p.msg)));

  const ddr4Board = { mb: find('mb', /B450 · ATX/) };
  assert.strictEqual(BF.fits(ddr4Board, 'ram', find('ram', /32 Go \(2×16\) 3200 MHz DDR4/)), true);
  assert.strictEqual(BF.fits(ddr4Board, 'ram', find('ram', /32 Go \(2×16\) 5200 MHz DDR5/)), false);

  const smallCase = { case: find('case', /NR200P/) };
  assert.strictEqual(BF.fits(smallCase, 'gpu', find('gpu', /RTX 4060 8 Go/)), true);
  assert.strictEqual(BF.fits(smallCase, 'gpu', find('gpu', /RTX 5090/)), false);
});

test('filtre de compatibilité : alim insuffisante détectée hors de la catégorie testée', () => {
  const weak = { psu: findVariant('psu', /Corsair CX 450 W/) };
  assert.strictEqual(BF.fits(weak, 'gpu', find('gpu', /RTX 4060 8 Go/)), true);
  assert.strictEqual(BF.fits(weak, 'gpu', find('gpu', /RTX 5090/)), false);
  assert.ok(BF.unfits(weak, 'gpu', find('gpu', /RTX 5090/)).some((p) => /Alimentation/.test(p.msg)));
});

test('filtre de compatibilité : la pièce de même famille est remplacée, pas ajoutée', () => {
  const current = { gpu: find('gpu', /RTX 4060 8 Go/), case: find('case', /NR200P/) };
  assert.strictEqual(BF.fits(current, 'gpu', find('gpu', /RTX 5090/)), false);
  assert.strictEqual(BF.fits({ gpu: find('gpu', /RTX 4060 8 Go/) }, 'gpu', find('gpu', /RTX 5090/)), true);
});

test('filtre de compatibilité : un conflit déjà présent ne masque pas tout', () => {
  const broken = { case: find('case', /NR200P/), mb: find('mb', /X870E · E-ATX/) };
  assert.ok(BF.problems(broken).length > 0, 'la configuration de test doit déjà être en conflit');
  assert.strictEqual(BF.fits(broken, 'ram', find('ram', /32 Go \(2×16\) 5200 MHz DDR5/)), true);
});

test('identifiants de configuration : encodage et décodage partagés', () => {
  const cpu = find('cpu', /Ryzen 7 9800X3D/);
  const gpu = BF.CAT.gpu[0].vs[0];
  const ids = BF.encodeIds({ cpu, gpu });
  assert.strictEqual(ids.split(',').length, 8);
  const back = BF.decodeIds(ids);
  assert.strictEqual(back.found, 2);
  assert.strictEqual(back.sel.cpu.id, cpu.id);
  assert.strictEqual(back.sel.gpu.id, gpu.id);
  assert.strictEqual(BF.decodeIds('inconnu,zzz').found, 0);
  assert.strictEqual(BF.decodeIds('inconnu,zzz').unknown, 2);
  assert.strictEqual(BF.encodeIds({}), ',,,,,,,');
  assert.strictEqual(BF.decodeIds('').found, 0);
});

test('lignes de la fiche imprimable : huit familles, prix et trous', () => {
  const cpu = find('cpu', /Ryzen 7 9800X3D/);
  const gpu = BF.CAT.gpu.find((x) => /RTX 5070 12 Go/.test(x.n)).vs[0];
  const rows = BF.sheetRows({ cpu, gpu });
  assert.strictEqual(rows.length, 8);
  assert.deepStrictEqual(rows.map((r) => r.cat), BF.CAT_ORDER);
  const cpuRow = rows.find((r) => r.cat === 'cpu');
  assert.strictEqual(cpuRow.name, cpu.n);
  assert.strictEqual(cpuRow.priceText, BF.fmt(cpu.p));
  assert.strictEqual(cpuRow.est, false);
  const gpuRow = rows.find((r) => r.cat === 'gpu');
  assert.match(gpuRow.priceText, /^≈ /);
  assert.strictEqual(gpuRow.est, true);
  const empty = rows.find((r) => r.cat === 'mb');
  assert.strictEqual(empty.name, 'Non choisie');
  assert.strictEqual(empty.priceText, '—');
  assert.strictEqual(empty.item, null);
});

// ---------------------------------------------------------------------------
// Prix vérifiés : data/prices.json est la source, data/prices.js la version
// chargée par le site. Aucun prix n’est accepté sans source, date et source.
// ---------------------------------------------------------------------------
const fs = require('node:fs');
const path = require('node:path');
const PRICES_JSON = path.join(__dirname, '..', 'data', 'prices.json');
const PRICES_JS = path.join(__dirname, '..', 'data', 'prices.js');

test('data/prices.js est à jour avec data/prices.json', () => {
  const out = require('node:child_process').spawnSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-prices.js'), '--check'], { encoding: 'utf8' });
  assert.strictEqual(out.status, 0, out.stderr || out.stdout);
});

test('chaque offre vérifiée remplace le prix du catalogue', () => {
  const data = JSON.parse(fs.readFileSync(PRICES_JSON, 'utf8'));
  assert.ok(Array.isArray(data.offers) && data.offers.length >= 5, 'le fichier doit contenir les premiers prix vérifiés');
  const byId = {};
  for (const o of data.offers) {
    assert.ok(o.verified === true, `offre non vérifiée : ${o.component_id}`);
    assert.ok(o.source && o.url && o.checked_at, `source, lien ou date manquants : ${o.component_id}`);
    let item = null;
    for (const cat of BF.CAT_ORDER) {
      for (const it of BF.CAT[cat]) {
        if (it.id === o.component_id || (it.vs || []).some((v) => v.id === o.component_id)) {
          item = it.id === o.component_id ? it : it.vs.find((v) => v.id === o.component_id);
        }
      }
    }
    assert.ok(item, `identifiant absent du catalogue : ${o.component_id}`);
    (byId[o.component_id] = byId[o.component_id] || []).push({ o, item });
  }
  // Une pièce peut avoir deux enseignes : le catalogue retient la moins chère
  // en stock et garde les deux offres pour la comparaison.
  for (const id of Object.keys(byId)) {
    const list = byId[id];
    const item = list[0].item;
    const best = list.slice().sort((a, b) =>
      (a.o.stock === 'out' ? 1 : 0) - (b.o.stock === 'out' ? 1 : 0) ||
      BF.toEuro(a.o.price, a.o.currency) - BF.toEuro(b.o.price, b.o.currency))[0].o;
    assert.ok(!item.est, `un prix vérifié ne doit plus être estimé : ${id}`);
    assert.strictEqual(item.p, BF.toEuro(best.price, best.currency), `le prix retenu n’est pas le moins cher en stock : ${id}`);
    assert.strictEqual(item.verified.source, best.source);
    assert.strictEqual(item.verified.date, best.checked_at);
    assert.match(BF.priceNote(item), /^vérifié le \d{2}\/\d{2}\/\d{4} · /);
    assert.strictEqual(item.priceOffers.length, list.length, `offres perdues : ${id}`);
    list.forEach((x) => assert.ok(
      item.priceOffers.some((p) => p.source === x.o.source && p.p === BF.toEuro(x.o.price, x.o.currency)),
      `offre absente de la comparaison : ${id} ${x.o.source}`));
    // La ligne de comparaison ne sort que si le tarif ou le stock diffère.
    const other = item.priceOffers.slice(1);
    const differs = other.some((p) => p.p !== item.p || (p.stock || 'in') !== (best.stock === 'out' ? 'out' : 'in'));
    if (differs) assert.match(BF.priceCompare(item), /^Autres? enseignes? : /, `comparaison absente : ${id}`);
    else assert.strictEqual(BF.priceCompare(item), '', `comparaison inutile : ${id}`);
  }
  assert.strictEqual(BF.META.verifiedCount, Object.keys(byId).length);
});

test('aucune offre inventée : chaque prix vérifié porte un lien revendeur', () => {
  const data = JSON.parse(fs.readFileSync(PRICES_JSON, 'utf8'));
  for (const o of data.offers) {
    assert.match(o.url, /^https:\/\/(www\.ldlc\.com\/fiche|www\.materiel\.net\/produit|www\.amazon\.[a-z.]+\/dp|www\.alternate\.(fr|de)\/|www\.rueducommerce\.fr\/p|www\.drako\.it\/|proline\.pl\/|www\.morele\.net\/)/, `source non reconnue : ${o.component_id}`);
    assert.ok(o.price > 0 && o.price < 5000, `prix hors bornes : ${o.component_id}`);
    assert.match(o.checked_at, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(BF.SHOPS[o.source], `enseigne inconnue : ${o.source}`);
    assert.strictEqual(BF.SHOPS[o.source].currency, o.currency || 'EUR', `monnaie incohérente : ${o.source}`);
  }
});

test('data/prices.js ne sert que la table des prix', () => {
  const txt = fs.readFileSync(PRICES_JS, 'utf8');
  const table = require(PRICES_JS);
  assert.ok(Object.keys(table).length >= 5);
  for (const id of Object.keys(table)) {
    assert.ok(table[id].p > 0 && table[id].source && table[id].date, `entrée incomplète : ${id}`);
  }
  assert.ok(!/service_role|supabase|eyJ[A-Za-z0-9_-]{20,}/i.test(txt), 'le fichier généré contient autre chose que des prix');
  assert.ok(!/\brequire\(/.test(txt.replace(/typeof require/g, '')), 'le fichier généré ne doit rien charger');
});

test('la comparaison d’enseignes reste muette quand rien ne change', () => {
  const same = { price: 100, priceOffers: [
    { p: 100, source: 'LDLC', stock: 'in' },
    { p: 100, source: 'Materiel.net', stock: 'in' }
  ] };
  assert.strictEqual(BF.priceCompare(same), '', 'même tarif et même stock : rien à afficher');

  const cheaper = { price: 90, priceOffers: [
    { p: 90, source: 'Materiel.net', stock: 'in' },
    { p: 100, source: 'LDLC', stock: 'in' }
  ] };
  assert.match(BF.priceCompare(cheaper), /^Autre enseigne : LDLC 100 €$/, 'tarif différent : l’autre prix s’affiche');

  const stock = { price: 100, priceOffers: [
    { p: 100, source: 'LDLC', stock: 'in' },
    { p: 100, source: 'Materiel.net', stock: 'out' }
  ] };
  assert.match(BF.priceCompare(stock), /^Autre enseigne : Materiel.net en rupture$/, 'stock différent : la rupture s’affiche');

  assert.strictEqual(BF.priceCompare({ priceOffers: [{ p: 100, source: 'LDLC' }] }), '', 'une seule offre : rien à comparer');
});

test('l’addition par enseigne ne compte que les tarifs relevés', () => {
  const cpu = { n: 'Processeur', p: 200, priceOffers: [{ p: 200, source: 'LDLC', stock: 'in', date: '2026-12-12' }] };
  const gpu = { n: 'Carte graphique', p: 480, priceOffers: [
    { p: 500, source: 'LDLC', stock: 'out', date: '2026-12-12' },
    { p: 480, source: 'Materiel.net', stock: 'in', date: '2026-12-13' }
  ] };
  const ram = { n: 'Mémoire', p: 100 };
  const build = { cpu: cpu, gpu: gpu, ram: ram };

  const ldlc = BF.shopBasket(build, 'LDLC');
  assert.strictEqual(ldlc.sum, 200, 'une pièce en rupture n’entre pas dans le total');
  assert.strictEqual(ldlc.priced, 2);
  assert.strictEqual(ldlc.available, 1);
  assert.match(ldlc.note, /^1 pièce sur 3 au tarif relevé et en stock$/);
  assert.deepStrictEqual(ldlc.missing.map((r) => r.name), ['Mémoire'], 'une pièce sans offre n’entre pas dans le total');
  assert.deepStrictEqual(ldlc.out.map((r) => r.name), ['Carte graphique'], 'la rupture est signalée');

  const mn = BF.shopBasket(build, 'Materiel.net');
  assert.strictEqual(mn.sum, 480);
  assert.strictEqual(mn.priced, 1);
  assert.strictEqual(mn.available, 1);
  assert.strictEqual(mn.missing.length, 2);
  assert.strictEqual(mn.out.length, 0);

  // Total livré = pièces en stock au tarif relevé + frais de port saisis.
  assert.deepStrictEqual(BF.shopTotal(mn), { ship: 0, parts: 480, total: 480 });
  assert.deepStrictEqual(BF.shopTotal(mn, '9,90'), { ship: 9.9, parts: 480, total: 489.9 });
  assert.deepStrictEqual(BF.shopTotal(mn, -5), { ship: 0, parts: 480, total: 480 }, 'un montant négatif est ignoré');

  // Une offre ancienne est listée pour revérification.
  const old = BF.shopBasket({ cpu: { n: 'Vieux', priceOffers: [{ p: 10, source: 'LDLC', date: '2020-01-01' }] } }, 'LDLC');
  assert.strictEqual(old.stale.length, 1);

  // Toutes les enseignes relevées sur les pièces, la mieux livrée d’abord.
  const view = BF.shopView(build);
  assert.deepStrictEqual(view.map((b) => b.source), ['LDLC', 'Materiel.net'], 'les deux enseignes sont listées, la moins chère livrée d’abord');
  assert.strictEqual(BF.shopBasket({}, 'LDLC').priced, 0);
  assert.match(BF.shopBasket({}, 'LDLC').note, /Aucune pièce choisie/);
  assert.strictEqual(BF.shopInfo('LDLC').country, 'FR');
  assert.strictEqual(BF.shopInfo('Inconnu').delivers, true, 'une enseigne absente de la table reste utilisable');
});

test('une enseigne étrangère affiche sa monnaie et livre ou non en France', () => {
  const cpu = { n: 'Processeur', priceOffers: [{ p: 237.05, native: 198, currency: 'GBP', source: 'Amazon.co.uk', stock: 'in', date: '2026-12-13' }] };
  const gpu = { n: 'Carte graphique', priceOffers: [{ p: 100, native: 100, currency: 'EUR', source: 'Amazon.fr', stock: 'in', date: '2026-12-13' }] };
  const build = { cpu: cpu, gpu: gpu };

  assert.strictEqual(BF.money(198, 'GBP'), '198 £');
  assert.strictEqual(BF.money(10, 'EUR'), '10 €');
  assert.strictEqual(BF.offerPrice(cpu.priceOffers[0]), '198 £ (237,05 €)');
  assert.strictEqual(BF.shopInfo('Amazon.co.uk').currency, 'GBP');
  assert.strictEqual(BF.shopInfo('Amazon.co.uk').delivers, true);
  assert.strictEqual(BF.shopInfo('Alternate.de').delivers, false, 'ALTERNATE.de ne livre pas en France');
  assert.strictEqual(BF.shopInfo('Amazon.fr').ship, 3.99, 'frais de port publiés d’Amazon.fr');
  assert.strictEqual(BF.shopInfo('LDLC').ship, null, 'un montant au poids n’est pas inventé');

  const view = BF.shopView(build);
  assert.deepStrictEqual(view.map((b) => b.source), ['Amazon.fr', 'Amazon.co.uk'], 'les moins chères livrées passent d’abord');
  assert.strictEqual(view[0].livred, 103.99, 'total livré initial = pièces + frais publiés (3,99 € pour Amazon.fr)');
  assert.strictEqual(view[1].livred, 237.05, 'aucun frais publié vers la France pour Amazon.co.uk');

  // Une enseigne hors France qui ne livre pas passe après les autres.
  const de = { cpu: { n: 'Processeur', priceOffers: [{ p: 50, native: 50, currency: 'EUR', source: 'Alternate.de', stock: 'in', date: '2026-12-13' }] } };
  assert.strictEqual(BF.shopView(de)[0].source, 'Alternate.de');
  const mixed = BF.shopView({ cpu: cpu, gpu: gpu, mb: { n: 'Carte mère', priceOffers: [{ p: 50, source: 'Alternate.de', stock: 'in', date: '2026-12-13' }] } });
  assert.deepStrictEqual(mixed.map((b) => b.source), ['Amazon.fr', 'Amazon.co.uk', 'Alternate.de'], 'Alternate.de ne livre pas en France, il passe en dernier');

  // Un total partiel ne passe pas devant un total complet, même plus cher.
  const partial = {
    cpu: { n: 'Processeur', priceOffers: [{ p: 100, source: 'LDLC', stock: 'in', date: '2026-12-13' }] },
    gpu: { n: 'Carte graphique', priceOffers: [{ p: 100, source: 'LDLC', stock: 'in', date: '2026-12-13' }] },
    ram: { n: 'Mémoire', priceOffers: [{ p: 10, source: 'Amazon.fr', stock: 'in', date: '2026-12-13' }] }
  };
  const ranked = BF.shopView(partial);
  assert.deepStrictEqual(ranked.map((b) => b.source), ['LDLC', 'Amazon.fr'], 'la couverture passe avant le prix');
  assert.strictEqual(ranked[0].available, 2);
  assert.strictEqual(ranked[1].available, 1);

  assert.strictEqual(BF.fmtMoney(2149.7), '2\u202f149,70 €');
  assert.strictEqual(BF.fmtMoney(200), '200 €');

  // Le taux de change est daté et vient de la BCE : aucun taux deviné.
  assert.match(BF.FX.date, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(BF.FX.rates.GBP > 0 && BF.FX.rates.PLN > 0);
  assert.strictEqual(BF.toEuro(83.505, 'GBP'), 100);
  assert.strictEqual(BF.toEuro(446.75, 'PLN'), 100);
  assert.strictEqual(BF.toEuro(100, 'XYZ'), null, 'une monnaie sans taux ne donne pas de prix en euros');
});

test('le rapport de revérification liste les offres de plus de 30 jours', () => {
  const { staleOffers, report } = require('../scripts/stale-report.js');
  const offers = [
    { component_id: 'cAM513', source: 'LDLC', price: 249.95, checked_at: '2026-12-01', stock: 'in', url: 'https://www.ldlc.com/fiche/PB00677408.html' },
    { component_id: 'mx25-asus-tuf-gaming-b650m-plus', source: 'Materiel.net', price: 209.95, checked_at: '2026-10-01', stock: 'out', url: 'https://www.materiel.net/produit/202210070070.html' }
  ];
  const rows = staleOffers(offers, '2026-12-13T12:00:00Z');
  assert.strictEqual(rows.length, 1, 'une seule offre dépasse 30 jours');
  assert.strictEqual(rows[0].days, 73);
  assert.strictEqual(rows[0].offer.source, 'Materiel.net');

  const out = report(offers, '2026-12-13T12:00:00Z');
  assert.match(out, /1 offre\(s\) à revérifier/);
  assert.match(out, /TUF GAMING B650M-PLUS/);
  assert.match(out, /73 jours/);
  assert.match(out, /rupture/);
  assert.match(out, /npm run prices:build/);
  assert.doesNotMatch(out, /Ryzen 5 9600X/, 'une offre fraîche ne doit pas être listée');

  const fresh = report(offers.slice(0, 1), '2026-12-13T12:00:00Z');
  assert.match(fresh, /Aucune offre à revérifier/);
  assert.strictEqual(staleOffers(offers.slice(0, 1), '2026-12-13T12:00:00Z').length, 0);
});
