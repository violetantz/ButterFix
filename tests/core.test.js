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

test('tout prix de modèle décliné est marqué comme estimé', () => {
  let variants = 0;
  ['cpu', 'gpu', 'mb', 'ram', 'sto', 'cool', 'case', 'psu'].forEach((cat) => {
    BF.CAT[cat].forEach((base) => {
      assert.ok(!base.est, `la pièce de base ne doit pas être estimée : ${base.n}`);
      (base.vs || []).forEach((v) => {
        variants++;
        assert.strictEqual(v.est, true, `prix non marqué estimé : ${v.n}`);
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
