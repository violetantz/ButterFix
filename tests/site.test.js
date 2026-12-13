const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PAGES = ['index.html', 'configurateur.html', 'catalogue.html', 'fiche.html', 'montage.html'];

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

test('les pages HTML existent et ont les bases SEO', () => {
  PAGES.forEach((file) => {
    const html = read(file);
    assert.match(html, /<html lang="fr"/, `${file} : langue absente`);
    assert.match(html, /<title>[^<]{10,}<\/title>/, `${file} : titre manquant ou trop court`);
    assert.match(html, /<meta name="description" content="[^"]{40,}"/, `${file} : description manquante`);
    assert.match(html, /<meta name="viewport"/, `${file} : viewport absent`);
    assert.match(html, /href="assets\/favicon\.svg"/, `${file} : favicon absent`);
    assert.match(html, /<h1[ >]/, `${file} : aucun h1`);
  });
});

test('aucun lien interne cassé', () => {
  PAGES.forEach((file) => {
    const html = read(file);
    const re = /(?:href|src)\s*=\s*"([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      const url = m[1];
      if (/^(https?:)?\/\//.test(url) || /^(#|mailto:|data:|javascript:)/.test(url)) continue;
      if (!/^[A-Za-z0-9_./-]+$/.test(url)) continue; // ignore les fragments de script
      const clean = url.split('#')[0].split('?')[0];
      if (!clean) continue;
      const target = path.join(ROOT, clean === './' ? 'index.html' : clean);
      assert.ok(fs.existsSync(target), `${file} : cible introuvable pour ${url}`);
    }
  });
});

test('le configurateur et le catalogue partagent le même module', () => {
  ['configurateur.html', 'catalogue.html'].forEach((file) => {
    assert.match(read(file), /<script src="catalog\.js"/, `${file} n’utilise pas catalog.js`);
  });
  const cat = require('../catalog.js');
  assert.ok(cat.CAT && cat.CAT.cpu.length > 0);
});

test('aucun secret en clair dans les fichiers livrés au navigateur', () => {
  const clientFiles = PAGES.concat(['catalog.js']).filter((f) => fs.existsSync(path.join(ROOT, f)));
  clientFiles.forEach((file) => {
    const txt = read(file);
    assert.ok(!/eyJ[A-Za-z0-9_-]{20,}/.test(txt), `${file} : jeton ressemblant à une clé`);
    assert.ok(!/service_role/i.test(txt), `${file} : mention d’une clé service`);
    assert.ok(!/BEGIN (RSA|OPENSSH|PRIVATE)/.test(txt), `${file} : clé privée`);
  });
});

test('les anciens prix codés en dur ne sont plus réécrits par le workflow', () => {
  const script = fs.readFileSync(path.join(ROOT, 'scripts', 'update-prices.js'), 'utf8');
  assert.ok(!/price:\s*289\.99/.test(script), 'le script contient encore un prix inventé');
  assert.match(script, /verified/);
  const wf = fs.readFileSync(path.join(ROOT, '.github/workflows/update-prices.yml'), 'utf8');
  assert.ok(!/cron: '0 \* \* \* \*'/.test(wf), 'le workflow tourne encore toutes les heures');
});

test('le catalogue propose le filtre de compatibilité avec la config en cours', () => {
  const html = read('catalogue.html');
  assert.match(html, /id="onlycompat"/);
  assert.match(html, /id="cfgbox"/);
  assert.ok(html.includes('BF.fits(MYBUILD,e.cat,e.it)'), 'le filtre n’utilise pas les règles partagées');
  assert.match(html, /function compatOk/, 'le filtre n’accepte pas une famille dont un modèle passe');
  assert.ok(html.includes('BF.decodeIds'), 'la configuration en cours n’est pas relue par le module partagé');
  assert.ok(html.includes("butterfix.current.v1"), 'la clé de sauvegarde locale a changé');
});

test('la fiche imprimable existe et reste imprimable', () => {
  const html = read('fiche.html');
  assert.match(html, /@media print/, 'aucune feuille de style d’impression');
  assert.match(html, /window\.print\(\)/, 'aucun bouton d’impression');
  assert.match(html, /name="robots" content="noindex"/);
  assert.ok(html.includes('<script src="catalog.js"'), 'la fiche ne partage pas le catalogue');
  const cfg = read('configurateur.html');
  assert.match(cfg, /id="printlink"/, 'le configurateur ne propose pas la fiche');
  assert.ok(cfg.includes("'fiche.html?res='+res+'&usage='+usage+'#b='"), 'le lien de la fiche ne garde pas la config');
});

test('les prix estimés des modèles sont signalés dans l’interface', () => {
  const html = read('configurateur.html');
  assert.ok(html.includes('dès ≈ '), 'le prix d’une famille n’est pas marqué comme estimé');
  assert.ok(html.includes("v.est?'≈ '"), 'le prix d’un modèle n’est pas marqué comme estimé');
  assert.match(html, /id="total-note"/, 'la part estimée du total n’est pas affichée');
  assert.match(html, /BF\.estimatedTotal\(S\)/, 'le total estimé n’est pas calculé');
  assert.match(html, /BF\.META\.variantNote/, 'la note sur les prix estimés n’est pas affichée');
});

test('le configurateur additionne la config par enseigne sans nouvelle page', () => {
  const html = read('configurateur.html');
  assert.match(html, /id="shops"/, 'la vue par enseigne n’a pas de conteneur');
  assert.ok(html.includes('BF.shopView(S)'), 'la vue par enseigne ne passe pas par le module partagé');
  assert.ok(html.includes('BF.shopTotal'), 'le total livré n’est pas calculé');
  assert.ok(html.includes('En rupture chez '), 'les pièces en rupture ne sont pas listées');
  assert.ok(html.includes('Sans tarif relevé chez '), 'les pièces sans tarif relevé ne sont pas listées');
  assert.ok(html.includes('Frais de port'), 'les frais de port ne sont pas demandés');
  assert.ok(!/\[\D*LDLC\D*\]\s*\.\s*sort|shipping:\s*[0-9]/.test(html), 'aucun frais de port ne doit être inventé');
  assert.strictEqual(PAGES.length, 5, 'la vue ne doit pas ajouter de page');
});

test('les règles de compatibilité sont documentées dans l’interface', () => {
  const html = read('configurateur.html');
  ['Socket', 'DDR', 'carte graphique', 'alimentation'].forEach((mot) => {
    assert.ok(html.toLowerCase().includes(mot.toLowerCase()), `mot absent du configurateur : ${mot}`);
  });
  assert.ok(!/images\/'\+slug/.test(html), 'des photos produits inexistantes sont encore référencées');
});
