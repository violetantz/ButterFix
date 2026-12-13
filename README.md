# ButterFix

[![Tests navigateur](https://github.com/violetantz/ButterFix/actions/workflows/e2e.yml/badge.svg)](https://github.com/violetantz/ButterFix/actions/workflows/e2e.yml)

Le configurateur et comparateur de PC du Butterfly Gang.
ButterFix empêche les erreurs de montage : socket, génération de mémoire, format de carte mère, longueur de carte graphique, hauteur de ventirad, taille de radiateur, format et puissance de l’alimentation.

## Pages

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil : ce que vérifie ButterFix, accès au configurateur et au catalogue. |
| `configurateur.html` | Mode débutant, sélection pièce par pièce, contrôle de compatibilité, consommation, goulot d’étranglement, vue 3D, sauvegarde locale, partage. |
| `catalogue.html` | Recherche, filtres par catégorie/famille/marque, tri par prix ou performance, fiches techniques, comparaison de 4 composants. |
| `fiche.html` | Fiche imprimable d’une configuration : pièces, prix (≈ pour les estimations), total, points de vigilance. Impression ou PDF via le navigateur. |
| `montage.html` | Guide de montage en 8 étapes, dans l’ordre. Chaque étape reprend la pièce réellement choisie et montre un dessin animé en SVG. |
| `catalog.js` | Source unique des pièces (prix indicatifs) et moteur de règles (compatibilité, consommation, goulot d’étranglement). |

## Lancer le site

Site statique : aucun serveur applicatif n’est nécessaire.

```bash
npm run serve      # http://localhost:3002
```

Les pages doivent être servies par HTTP (pas ouvertes en `file://`) pour charger `catalog.js` et la vue 3D.

## Tests

```bash
npm test
```

- `tests/core.test.js` vérifie le catalogue et les règles de compatibilité avec `node --test` (aucune dépendance).
- `tests/site.test.js` vérifie les balises SEO de base, l’absence de lien interne cassé et l’absence de secret dans les fichiers servis.

Les tests tournent aussi dans le workflow GitHub Actions avant tout import de prix.

## Tests navigateur

Les parcours de l’interface sont joués dans un vrai Chromium avec Playwright.

```bash
npm ci
npx playwright install chromium   # une seule fois
npm run test:e2e
```

- `tests/e2e/configurateur.spec.js` : sélection d’une pièce et total, incompatibilité mémoire, longueur de carte graphique, retrait d’une pièce, sauvegarde et rechargement local, partage par lien, lien invalide, composition automatique, fiche imprimable, débordement mobile.
- `tests/e2e/catalogue.spec.js` : recherche, filtres catégorie et marque, tri par prix, fiche technique, comparaison de deux pièces, filtre de compatibilité, débordement mobile.

Le fichier `playwright.config.js` démarre un serveur `python3 -m http.server` sur le port 3002 : aucun build n’est nécessaire. Le workflow `.github/workflows/e2e.yml` lance `npm test` puis ces tests à chaque envoi et à chaque demande de fusion. En cas d’échec, le rapport HTML et les traces sont publiés en artefact.

Le badge en haut de ce fichier pointe vers la dernière exécution de ce workflow, toutes branches confondues. Clique dessus pour voir le journal complet : les 8 étapes du travail (récupération du code, installation, `npm test`, Chromium, tests navigateur) y sont détaillées.

### Depot CI

`.depot/workflows/e2e.yml` est la copie du workflow e2e pour Depot CI. `.github/workflows/e2e.yml` reste en place : les deux tournent en parallèle jusqu’à la bascule.

- Un seul fichier est copié : `e2e.yml`. Le workflow de prix n’est pas copié, il utilise les secrets Supabase.
- Seul changement de comportement : `runs-on: depot-ubuntu-24.04-4` (4 vCPU, 16 Go) remplace `ubuntu-latest`, pour Chromium et les 2 workers Playwright. Les déclencheurs (`push`, `pull_request`, `workflow_dispatch`) ne changent pas.
- Aucun secret dans le fichier. Depot lit le dépôt avec l’application GitHub « Depot Code Access ».
- Tant que les deux copies existent, chaque envoi lance deux exécutions : installation des dépendances, `npm test`, Chromium, `npm run test:e2e`.
- Le fichier est généré par `scripts/depot-workflow.js` (`npm run depot:workflow`) : le script reprend les commandes du workflow GitHub et refuse d’écrire si elles diffèrent ou si un secret apparaît.
- Pour tester le fichier sans envoi : `depot ci run --workflow .depot/workflows/e2e.yml`.

## Données et honnêteté des prix

- **Les prix sont indicatifs.** Ils sont saisis à la main, aucun revendeur n’est interrogé. L’interface le rappelle sur les trois pages.
- **Fourchettes recalées en décembre 2026.** Chaque famille porte un prix arrondi, aligné sur les prix constatés en décembre 2026 chez des revendeurs français (LDLC, TopAchat, Materiel.net, Cybertek, Grosbill, Amazon.fr). Le marché est tendu cette année, surtout sur la mémoire et les cartes graphiques : les fourchettes sont donc plus hautes que les prix de lancement. Le mois de référence est `BF.META.pricePeriod` (« décembre 2026 ») et il est affiché avec la note de prix.
- **Les générations en fin de vie suivent l’occasion.** RTX 20/30/40, RX 5000/6000, AM4, LGA1200 et 12e génération Intel ne sont plus vendues neuves : leur prix suit les cotes d’occasion, plus volatiles et plus dépendantes de l’état de la pièce.
- **Les prix vérifiés n’ont pas bougé.** Le recalage touche les estimations de `catalog.js` ; `data/prices.json` et `data/prices.js` restent la seule source des prix vérifiés, avec leur date.
- **41 pièces ont un prix vérifié, sur 64 offres de deux enseignes.** `data/prices.json` garde les prix relevés sur une fiche revendeur, avec l’URL, la date et le stock. Le lot du 13/12/2026 couvre les pièces les plus courantes : 7 processeurs, 10 cartes graphiques, 4 kits mémoire, 5 stockages, 5 cartes mères, 4 alimentations, 3 boîtiers et 3 refroidissements. Un prix vérifié remplace l’estimation : le « ≈ » disparaît et la ligne affiche « vérifié le 13/12/2026 · LDLC », plus « · rupture » quand le revendeur n’a plus de stock.
- **Issue automatique quand un prix vieillit.** `scripts/stale-report.js` liste les offres de plus de 30 jours (pièce, enseigne, date, âge, stock, lien). Le workflow `Prix à revérifier` passe chaque lundi, ouvre l’issue « Prix à revérifier (offres de plus de 30 jours) » et la met à jour à chaque passage. Elle se ferme seule quand tous les relevés ont moins de 30 jours. Rien à configurer : le jeton GitHub Actions suffit. Essai local : `npm run prices:stale`.
- **Deux enseignes sur 23 pièces.** LDLC et Materiel.net. Le prix affiché est le moins cher en stock. La ligne « Autre enseigne » n’apparaît que si le tarif diffère, ou si l’autre enseigne n’a pas le même stock (par exemple « Autre enseigne : Materiel.net en rupture »). Les deux enseignes appartiennent au même groupe : leurs prix sont souvent identiques, donc la ligne reste le plus souvent cachée.
- **Les prix des modèles déclinés sont des estimations.** Le prix d’un modèle (marque, version) est calculé à partir du prix de la famille avec un coefficient. L’interface affiche « ≈ » devant ces prix, explique le signe et indique la part estimée du total (« Dont X € estimés »).
- Les scores (`s`) sont des indices relatifs ButterFix, pas des mesures de banc d’essai.
- Le goulot d’étranglement est une estimation : elle ne tient compte ni du jeu, ni du pilote, ni du refroidissement.
- Aucun prix n’est inventé à l’exécution : le workflow de prix n’écrit que des offres marquées `verified: true` dans `data/prices.json`, rempli à la main.

## Prix vérifiés

`data/prices.json` est la source. Chaque offre porte `component_id`, `price`, `source`, `url`, `checked_at`, `stock` et `verified: true`. Une offre sans source, sans date ou sans `verified: true` est refusée.

Le lot du 13/12/2026 a été relevé sur les fiches produit LDLC : le prix affiché, la disponibilité et le nom exact du modèle viennent de la fiche, pas d’un agrégateur. Deux offres sont marquées en rupture (Ryzen 5 5600, Thermalright Peerless Assassin 120 SE) : le prix reste affiché, avec la mention « · rupture ».

Plusieurs offres peuvent viser la même pièce : `scripts/build-prices.js` garde la moins chère en stock comme prix principal, et toutes les offres dans `offers`. La page affiche alors l’autre tarif sous la mention « vérifié le … ». `BF.priceCompare(piece)` renvoie cette ligne, `BF.priceOffers` reste accessible dans `piece.priceOffers`.

Une offre est toujours rattachée au modèle qu’elle nomme. Quand un revendeur vend un modèle absent des listes de marques du catalogue (G.Skill Flare X5, G.Skill Aegis, Arctic Liquid Freezer III Pro 240, ASUS TUF GAMING B650M-PLUS), la variante est ajoutée à sa famille avec `addModel` dans `catalog.js`, plutôt que posée sur un autre modèle. Le test de `data/prices.js` refuse un identifiant inconnu.

```bash
npm run prices:build   # régénère data/prices.js, chargé avant catalog.js
npm test               # vérifie que data/prices.js est à jour et que les prix sont appliqués
```

- Le site ne fait aucune requête vers un revendeur : les prix sont figés dans le dépôt.
- Un prix vérifié remplace le prix estimé du catalogue ; les autres pièces gardent le « ≈ ».
- Pour ajouter un prix : ouvre la fiche du revendeur, note le prix affiché, l’URL, la date et le stock, ajoute l’offre, puis relance `npm run prices:build`.
- Un prix vérifié peut bouger vite : la date affichée dit quand il a été relevé, pas qu’il est valable aujourd’hui.
- **Un prix de plus de 30 jours est marqué.** Passé ce délai (`BF.STALE_DAYS`), la mention devient « vérifié le 12/11/2026 · LDLC · à revérifier ». Le prix et sa date restent affichés, mais ils ne passent plus pour actuels. `BF.priceStale(item)` donne la réponse dans le code ; la mention apparaît dans le configurateur, le catalogue et la fiche imprimable.

## Enseignes, pays et monnaies

`BF.SHOPS` (dans `catalog.js`) décrit chaque enseigne relevée : pays, monnaie, livraison en France, montant des frais de port quand la boutique le publie, note et lien vers la page de livraison.

| Enseigne | Pays | Monnaie | Livre en France | Frais publiés vers la France |
|---|---|---|---|---|
| LDLC | FR | EUR | oui | au poids, dès 1,95 € |
| Materiel.net | FR | EUR | oui | au poids |
| Amazon.fr | FR | EUR | oui | 3,99 € par livraison |
| Amazon.de | DE | EUR | oui | 4,49 € + 1,49 €/kg |
| Amazon.it, .es, .nl | IT, ES, NL | EUR | oui | au panier |
| Amazon.co.uk | GB | GBP | oui | au panier, droits et TVA en sus |
| Alternate.fr | FR | EUR | oui | 10,98 € par colis |
| Alternate.de | DE | EUR | non | commande sur devis |
| Rue du Commerce | FR | EUR | oui | gratuit dès 39 € |
| Drako.it | IT | EUR | oui | au panier |
| ProLine.pl, Morele.net | PL | PLN | non | tarifs polonais |

Un prix relevé hors zone euro garde sa monnaie d’origine dans `data/prices.json` (`currency: "GBP"`). `scripts/build-prices.js` le convertit en euros avec `BF.FX.rates`, le taux de référence de la Banque centrale européenne, et sa date. Aucun taux n’est écrit à la main sans date : `BF.toEuro(montant, monnaie)` renvoie `null` si le taux manque.

Pour changer un taux : relève-le sur `BF.FX.url`, puis mets à jour `BF.FX.date` et `BF.FX.rates` dans `catalog.js` et relance `npm run prices:build`.

## Total par enseigne

Le configurateur additionne la configuration chez chaque enseigne, sous le total indicatif. `BF.shopBasket(build, enseigne)` ne compte que les pièces qui ont un tarif relevé chez cette enseigne. Une pièce sans offre relevée, ou en rupture, n’entre pas dans le total : elle est listée à part. `BF.shopTotal(basket, frais)` ajoute les frais de port pour donner le total livré. `BF.shopView(build)` liste toutes les enseignes du panier, la plus complète d’abord, puis la moins chère à couverture égale.

Les frais de port d’un montant variable ne sont pas écrits dans le code : ils dépendent du poids du colis et du transporteur. Quand la boutique publie un montant fixe, la vue le pré-remplit et garde la note. Sinon le champ reste vide, avec la raison. La saisie est conservée en `localStorage` (`butterfix.ship.v1`). Tant que rien n’est saisi, le total livré vaut le total des pièces.

Une boutique qui ne livre pas en France apparaît dans un bloc replié : son prix existe, mais on ne peut pas se faire livrer.

## Filtre « compatible avec ma configuration »

Le catalogue lit la configuration en cours (même `localStorage`, même origine) et peut masquer les pièces qui ne passent pas.

- Le test réutilise `BF.problems` : socket, génération de mémoire, format de carte mère, longueur GPU, hauteur et TDP du ventirad, radiateur, format et puissance d’alimentation.
- Une pièce d’une famille déjà choisie **remplace** l’ancienne, elle ne s’y ajoute pas.
- Une famille reste affichée si au moins un de ses modèles passe (le format d’alimentation dépend du modèle, pas de la famille).
- Si la configuration en cours a déjà des conflits, ils sont signalés dans le bandeau du catalogue.
- Sans configuration enregistrée, le filtre reste désactivé.
- L’état du filtre est conservé dans l’URL (`catalogue.html?cat=gpu&compat=1`).

## Page Montage

`montage.html` suit l’ordre de montage : processeur, pâte et refroidissement, mémoire, stockage, carte mère dans le boîtier, alimentation, carte graphique, branchements.

- Aucune vidéo : chaque étape a un dessin SVG animé en CSS (`@keyframes`). Le poids de la page reste faible et l’animation suit la pièce choisie.
- Les pièces viennent du lien `#b=` ou de la configuration enregistrée (`butterfix.current.v1`). Un modèle non choisi s’affiche « non choisie » avec un lien vers le configurateur.
- Les conseils s’adaptent à la pièce : socket du processeur, hauteur du ventirad ou taille du radiateur, nombre de barrettes, type de stockage, format de carte mère, format et puissance de l’alimentation, longueur de la carte graphique.
- Un sélecteur de profil (Jeu, Montage vidéo, Bureautique) change l’ordre des étapes quand c’est utile et ajoute un conseil par étape, sans dupliquer la page : en montage vidéo, le stockage passe avant le refroidissement pour atteindre les fentes M.2 ; en bureautique, l’étape carte graphique devient facultative.
- Le profil part de l’usage du configurateur (`butterfix.current.v1`) et le dernier choix est gardé dans `butterfix.montage.profile.v1`.
- Une case « Fait » ferme chaque étape. L’avancement est gardé dans `butterfix.montage.done.v1` et un bandeau affiche le compte sur 8. Le bouton « Reprendre à l’étape N » amène à la première étape non cochée, « Tout décocher » remet à zéro.
- L’avancement suit la clé de l’étape (processeur, stockage…), pas son numéro : il reste juste quand le profil change l’ordre.
- Une étape s’anime quand elle entre dans l’écran (IntersectionObserver) et un bouton « Rejouer » la relance. `prefers-reduced-motion` coupe l’animation et laisse la scène finale.
- Si la configuration contient une incompatibilité, un bandeau en haut renvoie au configurateur.

## Export imprimable

Le bouton « Fiche imprimable (PDF) » du configurateur ouvre `fiche.html` avec la configuration, la résolution et l’usage choisis.

- La fiche contient les 8 familles (les pièces non choisies sont marquées « Non choisie »), le prix de chaque pièce avec « ≈ » pour les estimations, le total, la part estimée, puis les points de vigilance : incompatibilités et raisons, pièces manquantes, marges d’alimentation, consommation, équilibre processeur / carte graphique.
- Une section liste ce que ButterFix ne vérifie pas, et les notes sur les prix.
- Impression par le navigateur : `@page A4`, marges de 14 mm, lignes et blocs non coupés, boutons masqués. « Enregistrer en PDF » dans la boîte d’impression donne le même résultat.
- Le lien de la configuration est imprimé en bas de page.

## Sauvegarde et partage

- La configuration en cours est enregistrée automatiquement dans `localStorage` (`butterfix.current.v1`) : un rechargement ne la perd pas.
- Le bouton « Sauvegarder » garde jusqu’à 20 configurations nommées (`butterfix.builds.v1`), rechargeables et supprimables.
- Le partage utilise l’ancre `#b=` (identifiants des 8 familles de pièces). Un lien incomplet ou inconnu affiche un message et garde les pièces reconnues.
- Aucun compte, aucun cookie, aucun traceur.

## Vue 3D

Three.js r128 est chargé depuis cdnjs. La vue est construite à partir des pièces choisies et se met à jour à chaque changement.
Si WebGL ou Three.js est indisponible, le schéma 2D reste affiché et un message l’explique. La boucle de rendu est arrêtée au changement d’onglet et à la fermeture de la page, et les géométries/matériaux sont libérés.

## SEO et accessibilité

- Titres, descriptions, Open Graph, JSON-LD sur l’accueil, `robots.txt`, `sitemap.xml`, favicon vectoriel.
- Navigation au clavier, lien d’évitement, `aria-*` sur les contrôles, contrastes du thème sombre, respect de `prefers-reduced-motion`.
- **À faire avant publication** : remplacer `https://violetantz.github.io/ButterFix/` dans `robots.txt` et `sitemap.xml` par l’adresse réelle du site.

## Déploiement

Site statique : GitHub Pages, Netlify, Cloudflare Pages ou tout hébergeur de fichiers. Il suffit de publier la racine du dépôt.

1. Servir les fichiers à la racine (pas dans un sous-dossier `dist`).
2. Garder `index.html`, `configurateur.html`, `catalogue.html`, `catalog.js`, `assets/`, les images `.webp` et `logo.jpg`.
3. Mettre à jour l’URL dans `robots.txt`, `sitemap.xml` et le cas échéant `og:image`.

GitHub Pages : Settings → Pages → Source « Deploy from a branch » → branche `main`, dossier `/ (root)`.

## Supabase (optionnel)

Le site fonctionne sans Supabase. L’intégration sert uniquement à importer des prix vérifiés.

1. Créer un projet Supabase gratuit.
2. Créer une table `component_offers` avec les colonnes `component_id` (texte, clé unique), `price` (numérique), `currency` (texte), `source` (texte), `last_updated` (date), `verified` (booléen), `imported_at` (date).
3. Ajouter `SUPABASE_URL` et `SUPABASE_SERVICE_KEY` dans les secrets GitHub du dépôt. La clé `service_role` ne doit jamais être placée dans un fichier du site.
4. Renseigner `data/prices.json` avec des offres vérifiées, puis lancer `npm run prices` (simulation) ou `npm run prices:apply` (écriture).

Tant que `data/prices.json` reste vide, le script ne modifie rien.

## Limitations connues

- Prix, longueurs, hauteurs et puissances sont des ordres de grandeur : vérifie la fiche du fabricant pour le modèle exact.
- Les coefficients par marque servent seulement à distinguer les modèles entre eux. Ils ne remplacent pas un relevé de prix : aucun prix de modèle n’est vérifié.
- Une seule génération de mémoire par carte mère est modélisée (pas de carte mère hybride DDR4/DDR5).
- Pas de vérification des connecteurs d’alimentation (nombre de PCIe 8 broches), des slots M.2 ni des dimensions internes autres que GPU/ventirad/radiateur.
- Les cartes mères sont regroupées par chipset : le modèle exact (et donc le prix) varie.
- Pas de comparaison de prix en temps réel : aucune API gratuite et fiable n’a été retenue.
- Beaucoup de boutiques refusent un client HTTP simple. Relevé du 13/12/2026 : refus ou page vide chez Grosbill, Cybertek, 1FODiscount, Fnac, TopAchat, Cdiscount, Boulanger, Hardware-Planet, Mindfactory, Caseking, Cyberport, Galaxus, Conrad, MediaMarkt, Kaufland, Otto, PcComponentes, MediaWorld, ePrice, MediaExpert, x-kom, Azerty, ProShop, Scan, Overclockers, Ebuyer, Newegg, Micro Center et Amazon.com. Elles ne sont pas dans le dépôt : aucun prix ne peut y être lu sans navigateur.
- Une offre Amazon peut venir d’un vendeur du marché (marketplace), pas d’Amazon. Le nom du vendeur n’est pas toujours lisible sans JavaScript : vérifie-le avant d’acheter.
- Les frais de port réels dépendent du poids, de l’encombrement et de l’adresse. Les montants pré-remplis sont les tarifs publiés, pas le montant de la commande.
