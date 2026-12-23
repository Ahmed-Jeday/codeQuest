# Codédex — Référence visuelle et palette de couleurs (clone React)

> **Périmètre** : homepage du site Codédex uniquement (`src/components/sites/codedex/`).
> **Hors périmètre** : le site Twilight Comix (monté sur `/`), les styles de son `custom.css` non liés à Codédex, et l'analyse colorimétrique interne des images, GIF et vidéos.
> **Langue** : français ; les termes techniques, classes, libellés d'interface et noms de fichiers restent tels quels dans le code.

## 0. Conventions de lecture

- Les feuilles de style sont importées dans cet ordre depuis `src/app/codedex/layout.tsx` : `codedex.css`, puis `custom.css`. Une règle de `custom.css` l'emporte donc à spécificité égale.
- Les classes de type `iQVYCr`, `hOlZS`, `OBXty`, `kIloDC`… sont des classes générées par styled-components et conservées telles quelles dans le CSS compilé. Elles servent de sélecteurs de référence.
- **Aucun token de couleur CSS n'existe dans le dépôt** : les couleurs sont des littéraux `rgb()` / `rgba()` dans `codedex.css`, `custom.css`, les SVG inline ou quelques attributs `style` React. Les valeurs HEX ci-dessous sont la conversion directe des valeurs RGB du code.
- Les couleurs sont indiquées au format `rgb(r, g, b)` (valeur source) et `#RRGGBB` (équivalent HEX). Pour les couleurs alpha, la base est donnée avec l'opacité.
- Les comptages (occurrences, valeurs uniques, occurrences de breakpoints) portent sur `codedex.css` et `custom.css` tels qu'ils existent dans le dépôt.
- `index.html` et `src/app/codedex/layout.tsx` déclarent `theme-color: #020617`.

---

## 1. Vue d'ensemble de l'identité

### 1.1 Direction artistique

Codédex se présente comme une **aventure de code rétro pixel-art / fantasy RPG** :

- **Nuit permanente** : fond principal bleu-noir `#020617`, surfaces ardoise `#0F172A` / `#1E293B`, bordures froides `#334155` / `#475569`.
- **Lisibilité arcade** : titres et boutons en polices bitmap (`PixelGridM`, `PixelGridS`), textes courants en `Mulish`. Les textes sombres sur fond clair sont réservés au ciel du hero (`#042D4D` sur bleu ciel `#157DD0`) et aux boutons jaunes.
- **Relief pixel** : boutons à trois couches (face colorée, bordure pixel SVG, épaisseur décalée) ; cartes encadrées par `border-image` SVG et découpées en `clip-path` à coins escaliers de 2 px ; images rendues en `image-rendering: pixelated`.
- **Palette d'accent** : jaune lumineux pour les actions principales (`#FACC15` → `#FDE047`), bleu électrique pour les actions secondaires et l'interactivité (`#14ADFF`, `#2CBAFF`), violet/rose/vert pour l'identité « Club » (dégradé arc-en-ciel et halos).
- **Mascotte et décor** : le hero empile des calques pixel-art (ciel, montagne, collines, mascotte, herbe) animés en parallaxe et en oscillation ; les sections suivantes alternent captures d'écran encadrées, vidéos et cartes de témoignages.
- **Ton éditorial** : « Start Your Coding Adventure », vocabulaire de quête (`XP`, `Club`, `Club 4 Life`, `Join the Club!`), mais interface et offres en anglais.

### 1.2 Structure de la homepage et ordre de rendu

Composant racine : `src/components/sites/codedex/CodedexHome.tsx`.

| Ordre | Section | Composant / ancre | Fond / ambiance dominante |
|---|---|---|---|
| 1 | Bannière de vente | `SaleBanner.tsx` (`.fsfkah` / `.kIloDC`) | Dégradé nuit-violet `#0B0616` → `#1C0B3D`, halos violet/jaune |
| 2 | Header fixe | `Header.tsx` (`.cdpcpS`, `.eTwyju`, `.eYElgU`) | `#020617`, bordure basse `#334155`, logo et CTA jaune |
| 3 | Overlays | `SearchDrawer.tsx`, `MobileMenu.tsx` | Panneaux `#020617` bordés `#475569`, voile `rgba(51,65,85,0.6)` |
| 4 | Hero | `Hero.tsx` (`.gLruEU`, `.dWEbIM`) | Ciel `#157DD0` + calques pixel-art + overlay `#020617` |
| 5 | Parcours en 3 étapes | `StepsSection.tsx` (`.bOFTep`, `.ioCcoI`) | `#020617`, captures encadrées `#334155`, carte profil `#1E293B` |
| 6 | Catalogue de cours | `CoursesSection.tsx` (`.dRXCkE`, `.clLXpB`, `.hgtPUn`) | `#020617`, cartes `#1E293B` / `#020617`, tags bleus |
| 7 | Vidéo communauté + stats | `CommunityVideo.tsx` (`.cLfJou`, `.JmIUg`) | `#020617`, chiffres inline jaune/vert/violet/rose |
| 8 | Lignes « features » | `FeatureRows.tsx` (`id="product-features"`, `#character`, `#cert`) | `#020617` inline, alternance texte/image |
| 9 | Pricing | `Pricing.tsx` (`.OBXty`, `.laMlpe`, `.paid-teir`) | Dégradé multicolore sur `#2E1065`, cartes `#020617` |
| 10 | Témoignages + award band | `Testimonials.tsx`, `AwardBand.tsx` (`.iHgJPc`, `.kKAmBX`) | Dégradé `#020617` + image `town-sq.webp` |
| 11 | Footer | `Footer.tsx` (`.ePGsKJ`) | `#0F172A`, bordure haute `#334155`, liens blancs |

### 1.3 Palette de synthèse (couleurs structurantes)

| Rôle | HEX | RGB (source) | Où elle apparaît |
|---|---|---|---|
| Fond principal / nuit | `#020617` | `rgb(2, 6, 23)` | `.codedex` (`custom.css`), header, cartes, pricing, testimonials, footer border, overlay hero |
| Surface secondaire | `#0F172A` | `rgb(15, 23, 42)` | Footer, hover de cartes/résultats, accordéon inactif, skeleton |
| Surface carte / hover | `#1E293B` | `rgb(30, 41, 59)` | Bas de carte cours, hover nav/items, tags, bordure d'outline |
| Bordure standard | `#334155` | `rgb(51, 65, 85)` | Header, lignes de séparation, médias, accordéon inactif, bordure dropdown |
| Bordure / icône forte | `#475569` | `rgb(71, 85, 105)` | Encadrements pixel, épaisseur du bouton sombre, tags, panneaux latéraux |
| Texte principal | `#F8FAFC` | `rgb(248, 250, 252)` | Titres, prix, nav hover, bouton sombre |
| Texte secondaire | `#CBD5E1` | `rgb(203, 213, 225)` | Paragraphes, descriptions, labels, flèches |
| Texte atténué / eyebrow | `#94A3B8` | `rgb(148, 163, 184)` | Eyebrows, icônes, placeholders, textes d’état |
| Texte désactivé / placeholder sombre | `#64748B` | `rgb(100, 116, 139)` | Liens grisés, placeholder du drawer recherche, bordure avatar |
| Accent interactif | `#2CBAFF` | `rgb(44, 186, 255)` | Hover liens/icônes, onglet actif, caret, tags sélectionnés, bordures focus |
| Bleu CTA | `#14ADFF` | `rgb(20, 173, 255)` | Face du bouton bleu, bordure de nav active, spinner |
| Jaune CTA | `#FACC15` | `rgb(250, 204, 21)` | Face du bouton jaune, bordure pricing payant, bordure badge |
| Jaune clair / hover | `#FDE047` | `rgb(253, 224, 71)` | Hover bouton jaune, halo pricing, texte fort bannière, étoile |
| Jaune foncé / relief | `#EAB308` | `rgb(234, 179, 8)` | Épaisseur active et ombre texte du bouton jaune, 1er compteur |
| Marron badge « NEW / paid » | `#854D0E` / `#422006` | `rgb(133, 77, 14)` / `rgb(66, 32, 6)` | Badge nouveauté, fond badge pricing payant |
| Violet « Club » | `#A78BFA` / `#8B5CF6` / `#C4B5FD` / `#4C1D95` | `rgb(167, 139, 250)` / `rgb(139, 92, 246)` / `rgb(196, 181, 253)` / `rgb(76, 29, 149)` | Bordures, ombre CTA bannière, texte CTA, badge Lifer |
| Rose / vert arc-en-ciel | `#FF7286` / `#A3E635` | `rgb(255, 114, 134)` / `rgb(163, 230, 53)` | Dégradés arc-en-ciel, 4e compteur, dégradé pricing |
| Bleu nuit « coming soon » / actif | `#00568D` / `#042D4D` | `rgb(0, 86, 141)` / `rgb(4, 45, 77)` | Badge coming soon, tag sélectionné, accordéon actif |

---

## 2. Typographie

### 2.1 Déclarations `@font-face`

Source : `src/components/sites/codedex/codedex.css`, lignes 3–14. Toutes les polices sont auto-hébergées sous `/sites/codedex/fonts/` avec `font-display: swap`.

| Famille | Graisse déclarée | Style | Fichiers / formats | Usage réel homepage |
|---|---|---|---|---|
| `Press Start 2P` | 400 | normal | `press-start-2p-latin.woff2` (woff2) | Police de base héritée de `.codedex` ; presque tous les composants la surchargent |
| `Mulish` | 400, 500, 600, 700, 800 | normal | `mulish-{400,500,600,700,800}-latin.woff2` (woff2) | Corps de texte, navigation, footer, labels, eyebrows, badges, formulaires |
| `Hack` | non spécifiée (400 par défaut) | normal | `Hack-Regular.ttf` (truetype) | Déclarée, non référencée par les composants de la homepage |
| `Dogica` | non spécifiée (400 par défaut) | normal | `dogica.otf` (opentype) | Déclarée ; seule la règle `.codedex div.work-sans { font-family: "Work Sans", Dogica, monospace; }` la cite, `work-sans` n'étant pas utilisé dans les TSX de la homepage |
| `ScrambledEggs` | 700 | normal | `Scrambled_Eggs_Bold.ttf` (truetype) | Déclarée, non référencée par les composants de la homepage |
| `PixelGridS` | 400 | normal | `pixelgrid-squarebolds.woff2` + `.woff` | Boutons, eyebrows, code, CTA de bannière |
| `PixelGridM` | 400 | normal | `pixelgrid-squareboldm.woff2` + `.woff` | Titres, logo, prix, compteurs, chiffres de statistiques |
| `PixelGridXL` | 400 | normal | `pixelgrid-squareboldxl.woff2` + `.woff` | Déclarée, non référencée par les composants de la homepage |

> Note : `PixelGridS` et `PixelGridM` sont déclarées en graisse 400 mais utilisées avec `font-weight: 700` dans les titres et `400` dans les boutons. Le rendu gras des titres repose donc sur la synthèse de graisse du navigateur.

### 2.2 Rôles typographiques

| Rôle | Sélecteur(s) de référence | Famille | Taille | Graisse | Interlignage | Interlettrage | Couleur |
|---|---|---|---|---|---|---|---|
| Base `.codedex` (écrasée ensuite) | `.codedex` (`codedex.css` l. 71) | `Press Start 2P` | 16px | 400 | — | — | `rgb(33, 37, 41)` sur fond blanc, puis fond `#020617` via `custom.css` |
| Titres de section | `.clLXpB` titres cours, `.juKKYN .text-container .title`, `.cLfJou h3` | `PixelGridM` | 24px < 768px, 32px ≥ 768px | 700 | 140% | 0.96px | `#F8FAFC` / `#FFFFFF` |
| Titre CTA final « Ready… » | `.ioCcoI .ready` | `PixelGridM` | 32px < 768px, 48px ≥ 768px | 700 | 140% | 1.44px | `#FFFFFF`, text-shadow `#020617 0 4px 0` |
| Titre Pricing | `.OBXty .copy-section h2` | `PixelGridM` | 32px | 700 | 140% | 0.96px | `#F8FAFC` |
| Titre Hero (ligne au-dessus du GIF) | `.hOJAPF` | `PixelGridM` | 20px | 700 | 22px | 3.4px | `#042D4D` |
| Nom sur carte profil / témoignage | `.fjXeWz .name` | `PixelGridM` | 20px | 700 | — | 0.6px | `#FFFFFF` |
| Prix | `.laMlpe .price-free` | `PixelGridM` | 24px | 700 | 140% | 0.72px | `#F8FAFC` |
| Logo header / footer | `.kbVCSr a.global-logo`, `.ejfTYu .logo span` | `PixelGridM` | 24px | 400 (non surchargé) | — | 0.1px (header) | `#F8FAFC` (header) / `#FFFFFF` (footer) |
| Chiffres de statistiques | `.JmIUg .counter .number` | `PixelGridM` | 32px | 700 | — | 0.96px | Couleurs inline TSX (voir §3.9) |
| Boutons pixel | `.btn-content` | `PixelGridS` | 16px (`.iQVYCr`, `.ihwqip`) ou 18px (`.cOTAuk`, `.cljkZW`, `.chwrwA`) | 400 | 1.4 | 0.03rem sur le bouton | Noir, `#F8FAFC` ou blanc selon variante |
| Eyebrow de bannière | `.kIloDC .eyebrow` | `PixelGridS` | 13px | — | — | 0.12em | `#EDE9FE`, uppercase |
| Code promo bannière | `.kIloDC .code` | `PixelGridS` | 14px | — | — | 0.08em | Blanc |
| CTA bannière | `.kIloDC .cta-face` | `PixelGridS` | 14px | — | — | — | `#0B0616` |
| Titre fort bannière | `.kIloDC .headline strong` | `PixelGridM` | 17px | 700 | — | — | `#FDE047`, text-shadow `#A16207 0 2px 0` |
| Texte de bannière | `.kIloDC .headline` | `Mulish` | 15px | 500 | — | — | `#D6D0F0` |
| Eyebrows / labels de section | `.row-title p`, `.catagory-label`, `.course-number`, `.diff-tag p`, badges | `Mulish` | 12px | 600 ou 700 | 150% | 1.68px | `#94A3B8` (eyebrow), `#CBD5E1` (tags), etc. |
| Corps de texte courant | `.copy`, `.description`, `.jZqqZP`, `.cLfJou`, etc. | `Mulish` | 16px (parfois 18px hero/pricing) | 500 | 150% | — | `#CBD5E1`, blanc dans le hero |
| Navigation header | `.oVMBP button`, `.esqNLS button` | `Mulish` | — | 700 | — | — | `rgba(255, 255, 255, 0.87)` |
| Liens footer | `.cKyRBe .links a` | `Mulish` | 14px | 500 | 150% | — | `#FFFFFF` |
| Textes footer secondaires | `.love-text p`, `.dImgbE` | `Mulish` | 14px | 500 | 150% | — | `#CBD5E1` |

### 2.3 Ombres portées typographiques (relief pixel)

| Contexte | `text-shadow` / `filter: drop-shadow` |
|---|---|
| Bouton jaune (`.iQVYCr`, `.cljkZW`) | `rgb(234, 179, 8) 0 2px 0` (texte et SVG) |
| Bouton sombre (`.cOTAuk`) | `rgb(51, 65, 85) 0 2px 0` (texte et SVG) |
| Bouton bleu (`.chwrwA`) | `rgb(0, 128, 212) 0 2px 0` (texte et SVG) |
| Bouton actif (`:active`) | `text-shadow: none` |
| Titre CTA final `.ioCcoI .ready` | `rgb(2, 6, 23) 0 4px 0` |
| Titre fort bannière `strong` | `rgb(161, 98, 7) 0 2px 0` |
| Texte hero `.jZqqZP` | `rgba(0, 0, 0, 0.25) 0 4.375px 4.375px` |

---

## 3. Palette de couleurs détaillée

Les règles homepage de `codedex.css` (l. 1218–3458) contiennent **72 valeurs de couleur uniques** : 71 en `rgb()` / `rgba()` et 1 en HEX (`#2e1065`), hors data-URI et hors couleurs internes des images. Les tableaux ci-dessous regroupent ces couleurs par fonction ; les valeurs purement « boilerplate » (NES.css, highlight.js, etc.), présentes dans la plage l. 17–1217, sont isolées au §8. S'y ajoutent, citées pour mémoire dans les tableaux ci-dessous car présentes dans le reset (l. 37–73), quatre valeurs hors décompte homepage : `#007BFF`, `#0056B3`, `#6C757D` et `#212529` (toutes écrasées par les styles de composants, sauf la couleur de base `.codedex`).

### 3.1 Fonds, surfaces et encadrements

| HEX | RGB | Rôle | Usages / sélecteurs principaux |
|---|---|---|---|
| `#020617` | `rgb(2, 6, 23)` | Fond nuit principal | `.codedex` (`custom.css`), `.eTwyju`/`.eYElgU` header, `.hgtPUn .top-card`, `.laMlpe .inner-container`, `.fjXeWz .inner-pixel-wrapper`, `.cOTAuk .before`, `.fxlkse` toast, `.koMJDC` dropdown, `.iWLxUI .notification-hub-container`, `.bHFmdU .inner-mobile-nav-wrapper`, voile vidéo |
| `#0F172A` | `rgb(15, 23, 42)` | Surface secondaire | `.ePGsKJ` footer, `.hgtPUn .top-card:hover`, `.iRTPlK:hover`, `.cMvrAg` accordéon inactif, tooltip footer, crans du skeleton |
| `#1E293B` | `rgb(30, 41, 59)` | Surface carte / hover | `.hgtPUn .bottom-card`, `.hgtPUn .top-card .image-container`, `.diff-tag`, `.jKswUk:hover`, `.fjXeWz`, hover nav/icônes/items, `.clearbutton:hover` |
| `#334155` | `rgb(51, 65, 85)` | Bordure / séparateur | `.eTwyju`, `.eYElgU`, `.ePGsKJ`, `.kWFGao .line`, `.cMvrAg`, `.bVbLgt`/`.kAGwvV`/`.bBBhXP` images, `.kMWzCn .profile-dropdown`, `.cuPOix .link` hover, ombre texte bouton sombre |
| `#475569` | `rgb(71, 85, 105)` | Bordure forte / icône | Bordures pixel `.dZhqiU`, `.hOlZS`, `.bbXSLh`, `.cOTAuk .after`, `.jKswUk` bordure, médias `.juKKYN`, panneaux latéraux, bordure gauche drawer |
| `#64748B` | `rgb(100, 116, 139)` | Placeholder / atténué | `.grey-out-link`, placeholder `.LjlSm input`, bordure `.search-user-image`, bordure avatar menu mobile, bordure SVG des boutons sombres |
| `#042D4D` | `rgb(4, 45, 77)` | Bleu nuit actif | `.jKswUk.tag-selected`, `.iJtoMY` accordéon actif, texte du titre hero `.hOJAPF` |
| `#0B0616` | `rgb(11, 6, 22)` | Extrémité de bannière | Bandeau `.fsfkah` / `.kIloDC` (dégradé linéaire), code promo fond `rgba(11,6,22,0.75)`, texte CTA bannière |
| `#1C0B3D` | `rgb(28, 11, 61)` | Centre de bannière | Dégradé `.kIloDC` (50 %), hover `.code` |
| `#2E1065` | `#2e1065` | Base violette Pricing | `.OBXty` (fond de base sous le dégradé en `hard-light`) |
| `#157DD0` | `rgb(21, 125, 208)` | Ciel du hero | `.dWEbIM` (fond derrière l'image de ciel répétée) |
| `#854D0E` | `rgb(133, 77, 14)` | Badge « NEW » / payant | `.image-container span`, `.course-title span` |
| `#00568D` | `rgb(0, 86, 141)` | Badge « coming soon » | `.coming-soon-label` (fond) ; bordure SVG du bouton bleu |
| `#422006` | `rgb(66, 32, 6)` | Badge pricing payant | `.paid-icon` (fond) |
| `#4C1D95` | `rgb(76, 29, 149)` | Badge Lifer | `.paid-icon.lifer` (fond) |
| `#FFFFFF` | `rgb(255, 255, 255)` | Blanc pur | Texte de titres/cartes, slider toggle, liens footer, bouton bleu, flocons |
| `#000000` | `rgb(0, 0, 0)` | Noir pur | Texte boutons jaunes, ombres `rgba(0,0,0,…)` |

### 3.2 Textes et neutres

| HEX | RGB | Rôle | Usages / sélecteurs principaux |
|---|---|---|---|
| `#F8FAFC` | `rgb(248, 250, 252)` | Texte principal | Logo header, titres, prix, `.cOTAuk .btn-content`, `.OBXty h2`, `.JmIUg`, `.LjlSm input`, `.iJtoMY .title`, `.view-all` |
| `#FFFFFF` | `rgb(255, 255, 255)` | Texte / contraste | Noms et titres, `.laMlpe .label-club` en dégradé, liens footer, `.cLfJou`, prix images, slider toggle |
| `#CBD5E1` | `rgb(203, 213, 225)` | Texte secondaire | Paragraphes `.copy`, `.description`, `.benefit-copy`, labels `.label-free`, liens et textes du footer, flèches de cours |
| `#94A3B8` | `rgb(148, 163, 184)` | Eyebrow / texte atténué | `.row-title p`, `.course-number`, `.cert-tag`, labels de recherche, icônes SVG, `.searching-for`, `.no-search-results`, `.price-free span` |
| `#64748B` | `rgb(100, 116, 139)` | Désactivé / placeholder | `.grey-out-link` (`cursor: not-allowed`), placeholder `.LjlSm input`, bordures d’avatar |
| `#212529` | `rgb(33, 37, 41)` | Couleur de base du reset | `.codedex` (l. 71) ; réutilisée par les styles NES (§8) |
| `rgba(255,255,255,0.87)` | — | Texte nav / menu | Boutons de navigation, items du menu mobile, titres de catégories |
| `rgba(255,255,255,0.7)` | — | État atténué / boilerplate | Boilerplate NES/skeleton (§8) ; pas utilisé directement par les composants homepage |
| `rgba(255,255,255,0.3)` | — | Bordure du toggle | `.kKIBKE`, `.lblcKQ` (bordure 2px) |
| `rgba(0,0,0,0.25)` | — | Ombre texte hero | `.jZqqZP` |
| `#B6E4FF` | `rgb(182, 228, 255)` | Texte « coming soon » | `.coming-soon-label` |
| `#FEF08A` | `rgb(254, 240, 138)` | Texte badges jaunes | Badge « NEW », `.paid-icon p`, `.code-icon` (bannière) |
| `#DDD6FE` | `rgb(221, 214, 254)` | Texte badge Lifer / hover bannière | `.paid-icon.lifer p`, hover `.cta-face` |
| `#FEF9C3` | `rgb(254, 249, 195)` | Reflet de bannière | `.kIloDC::after` (gradient) |
| `#EDE9FE` | `rgb(237, 233, 254)` | Eyebrow de bannière | `.kIloDC .eyebrow` |
| `#D6D0F0` | `rgb(214, 208, 240)` | Texte headline bannière | `.kIloDC .headline` |
| `#A9A3C9` | `rgb(169, 163, 201)` | Texte « use code » | `.kIloDC .use-code` |
| `#5B4A8A` | `rgb(91, 74, 138)` | Point de séparation bannière | `.kIloDC .dot` |

### 3.3 Jaunes

| HEX | RGB | Rôle | Usages / sélecteurs principaux |
|---|---|---|---|
| `#FDE047` | `rgb(253, 224, 71)` | Jaune clair / hover / halo | Hover face bouton jaune (`.iQVYCr`, `.cljkZW`), halo `.laMlpe.paid-teir` (`box-shadow 0 0 35px 0`), `strong` bannière, état `.copied`, étoile d'eyebrow |
| `#FACC15` | `rgb(250, 204, 21)` | Jaune CTA principal | Face `.before` des boutons jaunes, bordure `.paid-icon`, bordure pixel `.dBThgV` (pricing payant) |
| `#EAB308` | `rgb(234, 179, 8)` | Jaune actif / ombre | Face active bouton jaune, text-shadow/drop-shadow du bouton jaune, 1er compteur de statistiques (inline) |
| `#CA8A04` | `rgb(202, 138, 4)` | Épaisseur du bouton jaune | `.iQVYCr .after`, `.cljkZW .after` |
| `#A16207` | `rgb(161, 98, 7)` | Bordure SVG / ombre bannière | Bordure pixel des boutons jaunes, text-shadow du `strong` de bannière |
| `#FEF08A` | `rgb(254, 240, 138)` | Texte de badges jaunes | Badges « NEW », `.paid-icon p`, `.code-icon` |
| `#854D0E` | `rgb(133, 77, 14)` | Fond badge « NEW » | `.image-container span`, `.course-title span` |
| `#422006` | `rgb(66, 32, 6)` | Fond badge payant | `.paid-icon` |
| `#FEF9C3` | `rgb(254, 249, 195)` | Reflet animé bannière | `.kIloDC::after` |
| `rgba(253,224,71,0.55)` | — | Ligne lumineuse bannière | `.kIloDC::before` (gradient à 30 %) |

### 3.4 Bleus

| HEX | RGB | Rôle | Usages / sélecteurs principaux |
|---|---|---|---|
| `#2CBAFF` | `rgb(44, 186, 255)` | Accent interactif principal | Hover liens/icônes/titres, `.current-course-path`, bordure active nav, caret des inputs, texte `.clear-button`, tag sélectionné (texte/icône), bordure + barre de progression de l'accordéon actif, flèche de lien `.teachers-action`, hover du bouton bleu, bordure `.tag-selected` |
| `#14ADFF` | `rgb(20, 173, 255)` | Face du bouton bleu / nav active | `.chwrwA .before`, `.ihwqip .before`, `.current-path` / `.tab-current-path` (bordure basse 2px), `.tag-selected` bordure, spinner de recherche (SVG) |
| `#0080D4` | `rgb(0, 128, 212)` | Bleu actif / ombre bouton bleu | Face active bouton bleu, text-shadow/drop-shadow du bouton bleu |
| `#0065AB` | `rgb(0, 101, 171)` | Épaisseur du bouton bleu | `.chwrwA .after`, `.ihwqip .after` |
| `#00568D` | `rgb(0, 86, 141)` | Bordure SVG bouton bleu / badge coming soon | Bordure pixel des boutons bleus, fond `.coming-soon-label` |
| `#057AC7` | `rgb(5, 122, 199)` | Bleu boilerplate (NES) | Keyframes `glowing` (§8) |
| `#2577B9` | `rgb(37, 119, 185)` | Icône LinkedIn NES | `.nes-icon.linkedin::before` (§8) |
| `#007BFF` | `rgb(0, 123, 255)` | Lien par défaut du reset | `.codedex a` (l. 37), écrasé par les styles de composants |
| `#0056B3` | `rgb(0, 86, 179)` | Hover lien par défaut du reset | `.codedex a:hover` (l. 38) |
| `#157DD0` | `rgb(21, 125, 208)` | Ciel hero | `.dWEbIM` |
| `#B6E4FF` | `rgb(182, 228, 255)` | Texte « coming soon » | `.coming-soon-label` |
| `#042D4D` | `rgb(4, 45, 77)` | Bleu nuit actif | Accordéon actif, tag sélectionné, titre hero |

### 3.5 Violets, roses, verts et arc-en-ciel

| HEX / valeur | RGB | Rôle | Usages / sélecteurs principaux |
|---|---|---|---|
| `#A3E635` | `rgb(163, 230, 53)` | Vert lime arc-en-ciel / 2e compteur | Dégradé arc-en-ciel, dégradé `.label-club`, dégradé `.OBXty`, compteur inline |
| `#84CC16` | `rgb(132, 204, 22)` | Vert compteur | 2e compteur de statistiques (inline TSX) |
| `#2CBAFF` | `rgb(44, 186, 255)` | Bleu arc-en-ciel | Dégradé arc-en-ciel, `.label-club` |
| `#BE53FF` | `rgb(190, 83, 255)` | Violet arc-en-ciel | Dégradé arc-en-ciel, `.label-club` |
| `#FF7286` | `rgb(255, 114, 134)` | Rose arc-en-ciel | Dégradé arc-en-ciel, `.label-club` |
| `#C4B5FD` | `rgb(196, 181, 253)` | Violet clair | Face `.cta-face` bannière, bordure solide au hover de `.code`, flocons (`flake1`, `flakeRight2`) |
| `#DDD6FE` | `rgb(221, 214, 254)` | Violet très clair | Hover `.cta-face`, texte badge Lifer |
| `#A78BFA` | `rgb(167, 139, 250)` | Violet moyen | Bordure pixel `.bduZHB` (pricing Lifer), bordure `.paid-icon.lifer`, 3e compteur inline, flocon |
| `#8B5CF6` | `rgb(139, 92, 246)` | Violet profond | Ombre inset du CTA bannière (`0 -3px 0`), 3e compteur inline |
| `#C084FC` | `rgb(192, 132, 252)` | Violet clair (alpha) | Composante à 70 % de la ligne basse de bannière : `rgba(192,132,252,0.7)` |
| `#4C1D95` | `rgb(76, 29, 149)` | Violet foncé | Fond `.paid-icon.lifer` |
| `#2E1065` | `#2e1065` | Violet nuit | Base `.OBXty` |
| `#1C0B3D` | `rgb(28, 11, 61)` | Violet nuit | Bannière `.kIloDC`, hover `.code` |
| `#0B0616` | `rgb(11, 6, 22)` | Nuit violacée | Bannière, texte `.cta-face` |
| `#EAB308` | `rgb(234, 179, 8)` | Jaune compteur | 1er compteur (inline) |
| `#EC4899` | `rgb(236, 72, 153)` | Rose compteur | 4e compteur (inline), dégradé `.OBXty` (`rgba(236,72,153,0.33)`) |
| `#F0ABFC` | `#F0ABFC` | Fuchsia clair | Flocons de bannière (SVG inline, hors `codedex.css`) |
| `#F43F5E` | `#F43F5E` | Rose-rouge | Cœur du footer (`footerHeart` SVG) |
| `rgba(124,58,237,0.33)` | — | Violet transparent | 2e stop du dégradé `.OBXty` |
| `rgba(20,173,255,0.33)` | — | Bleu transparent | 3e stop du dégradé `.OBXty` (fallback `--Blue-500`) |
| `rgba(163,230,53,0.33)` | — | Vert transparent | 4e stop du dégradé `.OBXty` (fallback `--Green-400`) |
| `rgba(167,139,250,0.24)` | — | Halo violet | Radial-gradient supérieur de `.kIloDC` |
| `rgba(196,181,253,0.55)` | — | Bordure pointillée code | `.kIloDC .code` |
| `rgba(192,132,252,0.7)` | — | Ligne bannière | `.kIloDC::before` (70 %) |

### 3.6 Dégradés principaux

| Nom / sélecteur | Définition exacte |
|---|---|
| Arc-en-ciel « Club » (texte animé) | `.kbVCSr span.club-notification` : `linear-gradient(242deg, rgb(163, 230, 53) 0%, rgb(44, 186, 255) 33%, rgb(190, 83, 255) 66%, rgb(255, 114, 134) 100%) 0% 0% / 400% 100% text`, `-webkit-text-fill-color: transparent`, animation `rainbow 10s ease-in-out infinite` |
| Label « Club » (Pricing) | `.label-club` : `linear-gradient(255deg, rgb(163, 230, 53) 8%, rgb(44, 186, 255) 43%, rgb(190, 83, 255) 78%, rgb(255, 114, 134) 114%) text`, texte transparent |
| Tag « Club only » (dropdown) | `.club-only-tag` : dégradé arc-en-ciel (variables/but stops proches de `242deg`) |
| Fond Pricing `.OBXty` | `linear-gradient(260deg, rgba(236,72,153,0.33) 0%, rgba(124,58,237,0.33) 32.48%, var(--Blue-500, rgba(20,173,255,0.33)) 64.96%, var(--Green-400, rgba(163,230,53,0.33)) 98.43%), #2e1065` avec `background-blend-mode: hard-light, normal` |
| Fond bannière `.kIloDC` | `radial-gradient(45% 140% at 50% 0%, rgba(167,139,250,0.24), transparent 70%), linear-gradient(90deg, rgb(11, 6, 22) 0%, rgb(28, 11, 61) 50%, rgb(11, 6, 22) 100%)` |
| Ligne basse bannière `::before` | `linear-gradient(90deg, transparent, rgba(253,224,71,0.55) 30%, rgba(192,132,252,0.7) 70%, transparent)` (hauteur 1px) |
| Reflet mobile bannière `::after` | `linear-gradient(90deg, transparent, rgb(254,249,195), transparent)` (160px × 1px, animé) |
| Overlay bas du hero `.geptXq` | `linear-gradient(rgba(2,6,23,0) 33%, rgba(2,6,23,0.8) 100%)` |
| Fond témoignages `.iHgJPc` | `linear-gradient(rgb(2,6,23) 40%, rgba(2,6,23,0) 150%), url(.../homepage/town-sq.webp)` |
| Crans de chargement `.fnyymv .image-skeleton-loader` | `linear-gradient(90deg, rgb(15, 23, 42) 25%, rgb(30, 41, 59) 50%, rgb(15, 23, 42) 75%) 0% 0% / 200% 100%`, animation `bthamt 3s linear infinite` |
| Voile vidéo communauté | `background: rgba(2, 6, 23, 0.15)` au-dessus de `video-poster.webp` |
| Dégradés latéraux des flèches de tags `.imLuQV` | `linear-gradient(90deg, rgb(2, 6, 23) 0%, rgba(2, 6, 23, 0) 100%)` (gauche) et `270deg` (droite) |

### 3.7 Voiles, ombres et bordures alpha

| Valeur | Rôle | Usage |
|---|---|---|
| `rgba(2, 6, 23, 0.15)` | Voile vidéo | `.cLfJou .video-wrapper` |
| `rgba(2, 6, 23, 0.8)` | Bas de l'overlay hero | `.geptXq` |
| `rgba(2, 6, 23, 0.25)` | Ombre bouton / panneau | Divers `box-shadow` (boutons, play) |
| `rgba(2, 6, 23, 0.5)` | Ombre de panneau | Ombres portées des cartes |
| `rgba(11, 6, 22, 0.75)` | Fond du code promo bannière | `.kIloDC .code` |
| `rgba(51, 65, 85, 0.6)` | Voile du menu mobile | `.bHFmdU` |
| `rgba(255, 255, 255, 0.2)` | Ombre lumineuse des drawers | `.notification-hub-container`, `.inner-mobile-nav-wrapper` (`0 4px 32px 0`) |
| `rgba(255, 255, 255, 0.3)` | Bordure du toggle pricing | `.kKIBKE`, `.lblcKQ` |
| `rgba(255, 255, 255, 0.7)` | — | Boilerplate / skeleton (§8) |
| `rgba(0, 0, 0, 0.25)` | Ombre texte hero | `.jZqqZP` |
| `rgba(0, 0, 0, 0.5)` | Ombre de bouton / play | Divers `box-shadow` |
| `rgba(255, 255, 255, 0)` | Transparent pour dégradés | `.imLuQV`, `.kIloDC`, etc. |

### 3.8 Couleurs inline dans les composants TSX

Hors `svgs.ts` / `extraSvgs.ts`, les composants de la homepage ne contiennent que peu de littéraux colorés :

| Fichier / ligne | Couleur | Usage |
|---|---|---|
| `CommunityVideo.tsx` l. 5 | `rgb(234, 179, 8)` (`#EAB308`) | 1er compteur (jaune) |
| `CommunityVideo.tsx` l. 6 | `rgb(132, 204, 22)` (`#84CC16`) | 2e compteur (vert) |
| `CommunityVideo.tsx` l. 7 | `rgb(139, 92, 246)` (`#8B5CF6`) | 3e compteur (violet) |
| `CommunityVideo.tsx` l. 8 | `rgb(236, 72, 153)` (`#EC4899`) | 4e compteur (rose) |
| `FeatureRows.tsx` l. 15 | `rgb(2, 6, 23)` (`#020617`) | `backgroundColor` du wrapper `#product-features` |
| `SaleBanner.tsx` l. 81 | `rgb(203, 213, 225)` (`#CBD5E1`) | Styles inline du texte de bannière |
| `Hero.tsx` | `opacity: 0.6` (sans couleur) | Image `csta` de la barre de confiance |

### 3.9 Couleurs des SVG inline (`svgs.ts` / `extraSvgs.ts`)

| Couleur | Occurrences | Rôles / icônes |
|---|---|---|
| `#64748B` | 11 | Icônes d'illustration et d'interface : learn/practice/community, flèches de cours, recherche, diff, certificat, chevrons de menu, icône drawer recherche |
| `#94A3B8` | 9 | Flèches gauche/droite, icône footerSpeaker, icônes du menu (learn, practice, community, pricing, theme, sign in) |
| `#CBD5E1` | 6 | `bannerClose`, `diffIconEasy`, `diffIconMid`, `benefitCheck`, `occupationIcon` |
| `#FDE047` | 2 | `eyebrowStar`, `flake2` |
| `#FFFFFF` | 3 | `flake0`, `flakeRight1`, `flakeRight3` |
| `#C4B5FD` | 2 | `flake1`, `flakeRight2` |
| `#F0ABFC` | 2 | `flake3`, `flakeRight0` |
| `#F43F5E` | 1 | `footerHeart` (cœur) |
| `#020617` | 1 | `footerHeart` (détail sombre) |
| `#14ADFF` | 1 | `spinner` du drawer recherche |
| `currentColor` | 14 | `copyIcon`, `claimArrow`, `searchIcon`, `mobileSearchIcon`, `hamburgerIcon`, `laurel`, `awardText`, `laurel3`, `stars`, `laurel2`, `productHunt`, `productHuntText`, `productHuntStars`, `menuClose` |

---

## 4. Composants et styles appliqués

### 4.1 Boutons pixel

Structure DOM (les trois couches sont indispensables au rendu) :

```html
<button class="sc-4b10e30-0 cOTAuk nes-pointer">
  <span class="before"></span>
  <span class="btn-content">Start for free</span>
  <span class="after"></span>
</button>
```

**Mécanique commune** (`codedex.css` l. 1225–1276 et 2334–2386) :

- Bouton : `height: 42px` pour les variantes 16px (`.iQVYCr`, `.ihwqip`) ou `50px` pour les variantes 18px (`.cOTAuk`, `.cljkZW`, `.chwrwA`) ; `padding: 8px 16px 12px` ; `letter-spacing: 0.03rem` ; `background: none` ; `cursor: url("data:image/png;base64,…") 14 0, pointer` (curseur pixel 32×32) ; reset d'appearance.
- `.before` (face) : `z-index: 1`, `height: calc(100% - 4px)`, `padding: 10px 16px`, `border-image` SVG 6×6 en `2 / 4px / 0 stretch`, `transition: transform 0.1s, background 0.1s`, fond = couleur de face.
- `.after` (épaisseur) : `z-index: 0`, `height: calc(100% - 6px)`, `top: 6px`, fond = couleur d'épaisseur.
- `.btn-content` : `position: relative; z-index: 2`, `font-family: PixelGridS; font-weight: 400; line-height: 1.4`, `transition: transform 0.1s`, `text-shadow: 0 2px 0 <couleur d'ombre>` et `svg { filter: drop-shadow(<même couleur> 0 2px 0) }`.
- État `:active` : `.before` et `.btn-content` descendent de 4px (`translateY(4px)`), le `text-shadow` du texte est supprimé.

| Classe | Taille / hauteur | Contexte d'utilisation | Face | Bordure SVG | Épaisseur `.after` | Face `:hover` | Face `:active` | Texte | Ombre texte / SVG |
|---|---|---|---|---|---|---|---|---|---|
| `.iQVYCr` | 16px / 42px | Header « Sign up » | `#FACC15` | `#A16207` | `#CA8A04` | `#FDE047` | `#EAB308` | Noir | `#EAB308` |
| `.cljkZW` | 18px / 50px | CTA Hero, pricing payant | `#FACC15` | `#A16207` | `#CA8A04` | `#FDE047` | `#EAB308` | Noir | `#EAB308` |
| `.cOTAuk` | 18px / 50px | Pricing Explorer, boutons Testimonials | `#020617` | `#64748B` | `#475569` | `#1E293B` | `#334155` | `#F8FAFC` | `#334155` |
| `.chwrwA` | 18px / 50px | Pricing Lifer, CTA CoursesSection, ReadCta | `#14ADFF` | `#00568D` | `#0065AB` | `#2CBAFF` | `#0080D4` | Blanc | `#0080D4` |
| `.ihwqip` | 16px / 42px | Header « All courses » (dropdown Learn) | `#14ADFF` | `#00568D` | `#0065AB` | `#2CBAFF` | `#0080D4` | Blanc | `#0080D4` |

> `custom.css` ajoute `.codedex .btn-content svg { display: inline; vertical-align: middle; }` pour neutraliser le preflight Tailwind.

### 4.2 Bordures pixel et arrondis

| Classe | Technique | Couleur de bordure | Dimensions / découpe | Usage |
|---|---|---|---|---|
| `.dZhqiU` | Overlay absolu `inset: 0`, `pointer-events: none`, `border-image ... 3 / 6px / 0 stretch` | `#475569` | Image source 8×8, épaisseur rendue 6px | Calque de bordure superposé |
| `.hOlZS` | `border-image` + `clip-path: polygon(...)` en escalier | `#475569` | Source 8×8, `3 / 6px / 0 stretch` ; coins découpés par paliers de 2px (6px / 8px) | Cartes cours (bas), inner container Pricing gratuit, cartes témoignages |
| `.cQezfr` | `clip-path: polygon(...)` seul | — | Coins pixel 2px | `.top-card` des cartes cours |
| `.dBThgV` | `border-image` + `clip-path` | `#FACC15` | Source 8×8, `3 / 6px / 0 stretch` | Carte Pricing payante (`paid-teir`) |
| `.bduZHB` | `border-image` + `clip-path` | `#A78BFA` | Source 8×8, `3 / 6px / 0 stretch` | Carte Pricing Lifer |
| `.bbXSLh` | `border-image` + `clip-path` | `#475569` | Source 6×6, `2 / 4px / 0 stretch` ; coins 4px / 2px | Champ de recherche cours, dropdown profil |

**Arrondis non pixel** utilisés en complément :

| Rayon | Composants |
|---|---|
| `2px` | CTA de bannière (`.cta`) |
| `4px` | Boutons d'icônes, items de menu/dropdown, résultats, clear/close, images de résultats |
| `5px` | Tooltip du footer, skip image |
| `8px` | Médias (images, vidéos), résultats de recherche, accordéons, code promo bannière, boutons de pagination |
| `14px` | Carte Pricing payante `.paid-teir` |
| `24px` | Avatar du menu mobile |
| `50%` | Bouton play, avatar de résultat utilisateur |
| `100px` / `200px` | Pills, badges, tags de difficulté, toggle pricing, tags de filtre `.jKswUk` (200px) |

### 4.3 Cartes de cours, tags et recherche

**Carte de cours** (`.hgtPUn`) :

- `.bottom-card` : `width: 368px`, `height: 310px`, fond `#1E293B`, encadrement pixel `.hOlZS`.
- `.top-card` : `height: 98.5%`, fond `#020617`, découpe `.cQezfr`, hover `#0F172A`.
- `.image-container` : hauteur `120px`, marge `2px`, fond `#1E293B` ; l'image est en `object-fit: cover` avec un `clip-path` pixel (le rendu `image-rendering: pixelated` est réservé aux visuels du hero, des étapes et de certains résultats).
- Badges dans l'image et à côté du titre : fond `#854D0E`, texte `#FEF08A`, `12px`, `700`, `letter-spacing: 1.68px`, `text-transform: uppercase`, `border-radius: 100px`, `padding: 5px 12px`. Variante `.coming-soon-label` : fond `#00568D`, texte `#B6E4FF`.
- `.course-number` : eyebrow `#94A3B8`, `12px`, `600`, `letter-spacing: 1.68px`, uppercase.
- `.course-title` : `#FFFFFF`, `18px`, `700`.
- `.description` : `#CBD5E1`, `16px`, `500`, limité à 2 lignes (`-webkit-line-clamp: 2`).
- `.diff-tag` : fond `#1E293B`, hauteur `25px`, `padding: 5px 12px`, `border-radius: 100px`, texte `#CBD5E1` `12px` `700` uppercase `1.68px` ; icône `.cert-tag svg path` en `#94A3B8`.

**Barre de filtres et tags** :

- `.jKswUk` (tags de catégorie) : `padding: 6px 16px`, `border-radius: 200px`, bordure `2px solid #475569`, `transition: 0.2s` ; texte blanc `600`, `14px` < 768px puis `16px` ≥ 768px ; hover fond `#1E293B`.
- État sélectionné `.tag-selected` : bordure `#14ADFF`, fond `#042D4D`, texte et icône `#2CBAFF`.
- `.kWFGao` (barre de filtres) : `gap: 24px` < 768px, `16px` ≥ 768px ; séparateur `.line` `#334155` (2px horizontal sur mobile, vertical sur desktop).
- `.cCKrnt` (recherche cours) : `padding: 5px 16px`, `gap: 12px` ; input transparent, texte `#F8FAFC` `16px` `500`, `caret-color: #2CBAFF`, placeholder `#94A3B8` ; `.clear-button:hover` fond `#1E293B`.
- `.imLuQV` : flèches de défilement des tags de `44px`, avec dégradés latéraux `#020617` → transparent.
- État vide `.no-results-copy` : `#F8FAFC`, `16px`, `500`, centré.

### 4.4 Pricing (`.OBXty` et cartes)

**Section** `.OBXty` (`codedex.css` l. 1396 et suivantes) :

- `padding: 48px 0`, `min-height: 836px`, `font-family: Mulish`, fond dégradé `260deg` rose/violet/bleu/vert à `0.33` d'opacité sur `#2E1065` avec `background-blend-mode: hard-light, normal` (voir §3.6).
- Titre `h2` : `PixelGridM`, `32px`, `700`, `letter-spacing: 0.96px`, `#F8FAFC`, `line-height: 140%`.
- Paragraphe : `#CBD5E1`, `18px`, `500`, centré.
- `.club-toggeler` : marges `32px 0` < 768px, `32px 0 44.5px` ≥ 768px.
- `.view-all .inner-view-all p` : `#F8FAFC`, `16px`, `600`, hover `opacity: 0.8`.
- `.teachers-action` : `#CBD5E1`, `16px`, `500` ; liens `#2CBAFF` soulignés.

**Toggle annuel / mensuel** (`.kKIBKE` / `.lblcKQ`, dupliqué dans `codedex.css` l. 1369–1372 et `custom.css`) :

- Conteneur : `208px × 41px`, `border-radius: 100px`, bordure `2px solid rgba(255,255,255,0.3)`, `padding: 2px`, fond transparent, `font-family: Mulish`.
- Boutons internes : fond transparent, `border-radius: 100px`, `z-index: 2`, couleur `#020617`, `14px`, `600`, `line-height: 150%` ; état `.inactive` : texte `#FFFFFF`.
- Curseur `.slider` : fond `#FFFFFF`, `z-index: 1`, `top: 2px`, `width: calc(50% - 2px)`, `height: calc(100% - 4px)`, `transition-duration: 0.2s` ; position `left: calc(0% + 2px)` pour `.kKIBKE`, `left: calc(50% + 2px)` pour `.lblcKQ`.

**Cartes** `.laMlpe` :

- Largeur max `95%` ; `.inner-container` : largeur `372px`, `padding: 24px 26px`, fond `#020617`, `font-family: Mulish`, `gap: 24px`.
- Carte gratuite : encadrement `.hOlZS` `#475569`.
- Carte payante `.paid-teir` : `border-radius: 14px`, `box-shadow: rgb(253, 224, 71) 0 0 35px 0`, bordure `.dBThgV` `#FACC15`.
- Carte Lifer : bordure `.bduZHB` `#A78BFA`, badge `.paid-icon.lifer` fond `#4C1D95`, bordure `#A78BFA`, texte `#DDD6FE`.
- Badge `.paid-icon` : position absolue `top: -12.5px`, hauteur `25px`, `min-width: 97px`, `padding: 0 10px`, `border-radius: 100px`, bordure `2px solid #FACC15`, fond `#422006`, centré horizontalement ; texte `#FEF08A`, `12px`, `700`, `letter-spacing: 1.68px`, uppercase.
- `.label-free` : `#CBD5E1`, `16px`, `600`.
- `.label-club` : `16px`, `900`, `line-height: 150%`, `letter-spacing: 0.8px`, `text-transform: capitalize`, texte en dégradé `255deg` (voir §3.6).
- `.price-free` : `PixelGridM`, `24px`, `700`, `line-height: 140%`, `letter-spacing: 0.72px`, `#F8FAFC` ; le `span` (« forever », « /year ») est en `Mulish` `16px` `500` `#94A3B8`.
- `.description`, `.current-plan` (italique), `.benefit-copy` / `.benefit span` : `#CBD5E1`, `16px` / `14px`, `500` ; `strong` : `#F8FAFC`.
- Images de pricing : `boy-working.svg`, `classroom.svg`, `girl-working.svg`, rendues en `60.978 × 56px`.

### 4.5 Header, navigation et menus déroulants

**Barre fixe** :

- `.cdpcpS` : `position: fixed`, `top: 0`, `z-index: 9`.
- `.kUVDmN` : spacer de hauteur `var(--butter-bar-height)` ; valeurs de la variable : `119px` par défaut, `88px` ≥ 480px, `84px` ≥ 768px, `52px` ≥ 900px (`custom.css`). Quand la bannière est fermée, `CodedexHome.tsx` injecte `--butter-bar-height: 0px`.
- `.eTwyju` (desktop, `display: flex` ≥ 1024px) et `.eYElgU` (mobile, `display: flex` < 1024px) : `position: fixed`, `top: var(--butter-bar-height, 0px)`, `height: 62px`, `border-bottom: 2px solid #334155`, fond `#020617`, `z-index: 9` ; inner centré via `.hLnGnR` (max-width 100% → 85vw ≥ 1024px → 1152px ≥ 1200px) et `padding: 0 16px` en mobile.

**Logo et badge Club** :

- `.kbVCSr a.global-logo` : `gap: 12px`, `PixelGridM` `24px`, couleur `#F8FAFC`, `letter-spacing: 0.1px`, `transition: color 0.6s` ; logo `24×26px` (`23×26px` ≥ 768px).
- `.club-notification` : `Mulish` `900`, `13px`, `cursor: default`, `margin-left: 0.1rem` (`0.3rem` ≥ 1024px), texte en dégradé arc-en-ciel `242deg` (400% 100% `text`), `-webkit-text-fill-color: transparent`, animation `rainbow 10s ease-in-out infinite` ; dans le footer, ce badge est masqué par `display: none !important`.
- Le logo est un PNG (`coin-cropped.png`) dimensionné par `.kbVCSr img` à `24×26px` (`23×26px` ≥ 768px), avec `margin-top: -0.6px` (`-1px` ≥ 768px) ; la règle `.kbVCSr .image-container img` prévoit `spin 0.9s ease-in-out 1`, mais le DOM simplifié du clone utilise `.logo-image.animate` sans conteneur `.image-container`.

**Liens de navigation** :

- `.oVMBP` et `.esqNLS` : `Mulish`, `height: 100%`, `border-bottom: 2px solid transparent`, `transition: 0.2s`.
- Onglet actif `.current-path` / `.tab-current-path` : bordure basse `2px solid #14ADFF`.
- Boutons : couleur `rgba(255,255,255,0.87)`, `font-weight: 700`, `padding: 8px 12px`, `border-radius: 4px` ; hover : fond `#1E293B`, texte `#2CBAFF`.
- Flèche `.arrow-to-rotate` : `transition: 0.4s`, rotation `180deg` au hover, remplissage `#CBD5E1` → `#2CBAFF`.
- Zones d'icônes `.gXGTeD` / `.bSfPmD` / `.dOzTBN` : conteneur `padding: 8px`, `border-radius: 4px` ; SVG `fill: #94A3B8` ; hover fond `#1E293B` et `fill: #2CBAFF` ; `gap: 8px`, `.dOzTBN` `gap: 1.75rem`.

**Dropdown « Learn »** (`.koMJDC`) :

- Fond `#020617`, bordure basse `2px solid #334155`, `Mulish` `600`, couleur `rgba(255,255,255,0.87)`, ouverture via `fadeIn` (opacité 0 → 1).
- Grille `2.5fr 4fr` ; séparateur de colonne `1px solid #334155` ; titres en eyebrow `#94A3B8`.
- Item `.course` : hover fond `#1E293B`, titre `#2CBAFF` ; `.current-course-path` : fond `#1E293B`, couleur `#2CBAFF`.
- `.grey-out-link` : `#64748B`, `cursor: not-allowed` ; `.club-only-tag` : dégradé arc-en-ciel.
- Bouton « All courses » : `.ihwqip` (variante bleue 16px, §4.1).

**Dropdown profil** (`.kMWzCn`, `.bdqxDK`) :

- Position absolue `top: calc(100% + 6px)`, animation `fadein 0.3s` (opacité 0 → 1 et `margin-top: 1rem` → `0`).
- `.profile-dropdown.bbXSLh` : `width: 225px`, fond `#020617`, `padding: 0.75rem`, `gap: 8px`, bordure pixel `.bbXSLh` `#475569`.
- Items : `padding: 8px 12px`, `border-radius: 4px`, hover et `.current` : fond `#1E293B`, texte `#2CBAFF`.

**Toasts** (`.fxlkse`, `.kdkoSH`) : fixés en bas, `z-index: 9999`, couleur `#020617`, animation `dWTQVU 0.2s` ; visibilité gérée par `.show` / `.hide`.

### 4.6 Bannière de vente (`.fsfkah` + `.kIloDC`)

- `.fsfkah` : `position: relative`, `overflow: hidden`, `min-height: 52px`, `padding: 10px 48px` → `12px 40px` ≥ 320px → `10px 56px` ≥ 768px, `font-family: Mulish`.
- `.kIloDC` : fond radial + linéaire (voir §3.6), animation `jYUkZg 0.4s ease-out both` (apparition depuis `translateY(-4px)`).
- `::before` : ligne basse de `1px` en dégradé transparent → jaune `rgba(253,224,71,0.55)` à 30 % → violet `rgba(192,132,252,0.7)` à 70 % → transparent.
- `::after` : reflet de `160px × 1px` en dégradé transparent → `#FEF9C3` → transparent, animation `gqTVOS 7s ease-in-out 1s infinite`.
- `.close` : bouton `28×28px`, `opacity: 0.6`, hover/focus `opacity: 1`, `focus-visible` : `outline: currentcolor solid 2px` avec `outline-offset: 2px` ; `right: 8px` ≥ 320px, `16px` ≥ 768px.
- Décor céleste : `.sky-left` à gauche (`width: min(12%, 160px)`), `.sky-right` à droite (`right: 44px`, `52px` ≥ 768px ; `width: min(10%, 140px)`).
- Flocons `.flake` : `position: absolute; top: -14px`, animation `FAtAB` avec durée/délai/position inline (voir §5). Couleurs et répartition :
  - gauche : `flake0` blanc (#FFFFFF), `left: 10%`, durée 6s, délai 0s ; `flake1` `#C4B5FD`, `left: 36%`, 5s, délai 2.4s ; `flake2` `#FDE047`, `left: 60%`, 7s, délai 1.1s ; `flake3` `#F0ABFC`, `left: 84%`, 5.5s, délai 3.6s ;
  - droite : `flakeRight0` `#F0ABFC`, `left: 12%`, 5.5s, délai 1.8s ; `flakeRight1` blanc, `left: 36%`, 6.5s, délai 0.5s ; `flakeRight2` `#C4B5FD`, `left: 62%`, 5s, délai 3s ; `flakeRight3` blanc, `left: 86%`, 7s, délai 1.4s.
- `.eyebrow` : `PixelGridS` `13px`, `letter-spacing: 0.12em`, uppercase, `#EDE9FE`, avec étoile `#FDE047` ; `.dot` : `4×4px`, `#5B4A8A`, masqué < 768px.
- `.headline` : `15px`, `500`, `#D6D0F0` ; `strong` : `PixelGridM` `17px` `700`, `#FDE047`, `text-shadow: #A16207 0 2px 0`.
- `.use-code` : `14px`, `#A9A3C9`, masqué < 768px.
- `.code` : fond `rgba(11,6,22,0.75)`, bordure pointillée `rgba(196,181,253,0.55)`, texte blanc `PixelGridS` `14px`, `letter-spacing: 0.08em`, `border-radius: 8px`, `height: 32px`, `padding: 0 10px 0 12px` ; hover fond `#1C0B3D` et bordure solide `#C4B5FD` ; état `.copied` : bordure `#FDE047` ; icône `.code-icon` : `#FEF08A`.
- `.cta` : `border-radius: 2px` ; `.cta-face` : fond `#C4B5FD`, ombre interne `#8B5CF6 0 -3px 0`, texte `#0B0616`, `PixelGridS` `14px` ; hover fond `#DDD6FE` et SVG `translateX(3px)` ; active `translateY(2px)` et ombre `0 -1px 0`.

---

### 4.7 Hero

- `.gLruEU` : conteneur `position: relative`, `display: flex`, `margin-top: 62px` (sous le header fixe), `min-height: 700px`, `padding: 96px 16px 64px`.
- `.dWEbIM` : couche de fond absolue, `height: 700px`, `overflow: hidden`, fond `#157DD0` doublé d'une image webp en data-URI répétée `repeat-x auto 100%`, `image-rendering: pixelated`.
- Calques superposés (tous en `image-rendering: pixelated`) :
  - `.hVbEQE` — Sky : animation `skyMove 200s linear infinite` (défilement horizontal du `background-position` de 0 à 1050px) ;
  - `.ipQSkd` — Mountain ;
  - `.kPQHbE` — Hills ;
  - `.fZKXoQ` — Mascotte : `212.188 × 250px`, `left: calc(-404px + 50vw)`, `top: 296px`, image-set `LandingPage_Mascot.webp` (1x) et `.png` (2x) ;
  - `.ebotyw` — Grass ;
  - `.geptXq` — overlay bas : `linear-gradient(rgba(2,6,23,0) 33%, rgba(2,6,23,0.8) 100%)`.
- Parallaxe : `Hero.tsx` lit l'attribut `data-speed` de chaque calque et applique au scroll `translate3d(0px, ${y * -speed}px, 0px)` dans une boucle `requestAnimationFrame`.
- `.cqoErA` : animation `oscillate 2s steps(10) infinite alternate` (`top: 5px` ↔ `top: -5px`).
- Contenu :
  - `.hOJAPF` : `PixelGridM` `20px`, `700`, `line-height: 22px`, `letter-spacing: 3.4px`, couleur `#042D4D` ;
  - `.irTbuE` : GIF `LandingPage_Text.gif`, `image-rendering: pixelated`, `max-width: 349px`, `aspect-ratio: 146 / 57` ; à partir de 381px : `height: 136px`, `width: auto` ;
  - `.jZqqZP` : `Mulish` `18px` `500`, `line-height: 150%`, blanc, `margin-bottom: 32px`, `text-shadow: rgba(0,0,0,0.25) 0 4.375px 4.375px` ;
  - CTA : bouton jaune 18px `.cljkZW`.
- Barre de confiance `.jneYGB` : positionnée à `bottom: 100px`, labels blancs `12px` `600`, uppercase, `letter-spacing: 1.68px` ; logos : SVG inline `githubLogo` (`84×19px`), image `csta.png` (`94×26px`, `opacity: 0.6`) et SVG inline `nyStateLogo`.

### 4.8 Étapes, carte profil et CTA final

- `.bOFTep` : `display: flex`, `flex-direction: column`, `gap: 48px` ; à partir de 1024px : disposition en ligne, colonne `.steps` de `418px`, colonne `.images` avec `container-type: size`.
- Images d'étapes `.bVbLgt`, `.kAGwvV`, `.bBBhXP` : bordure `1px solid #334155`, `border-radius: 8px`, `aspect-ratio: 1566 / 1080`, `image-rendering: pixelated` ; transition d'opacité/visibilité `0.4s` pour le fondu enchaîné ; hauteur relative au conteneur (`145cqh`).
- `.bBBhXP .example` : `#CBD5E1`, `14px`, `500`, souligné.
- Carte profil `.fjXeWz` (utilisée aussi pour les témoignages) :
  - fond `#1E293B`, `font-family: Mulish`, `overflow: hidden` ; `max-width: 500px` en mobile puis `368px` sur desktop ; encadrement pixel `.hOlZS` ;
  - `.inner-pixel-wrapper` : fond `#020617`, `height: calc(100% - 6px)`, `padding: 32px` ;
  - `.name` : `PixelGridM` `20px` `700`, `letter-spacing: 0.6px`, blanc ;
  - `.occupation` : `#CBD5E1`, `14px`, `500` ;
  - `.description` : blanc, `16px`, `600`.
- Bloc CTA final `.ioCcoI` : `display: flex; flex-direction: column; align-items: center; gap: 48px`.
  - `.ioCcoI .ready` : `PixelGridM`, `32px` < 768px puis `48px` ≥ 768px, `700`, `line-height: 140%`, `letter-spacing: 1.44px`, blanc, `text-shadow: #020617 0 4px 0`.
  - Illustration `.character-dancing` : `199 × 142px`.

### 4.9 Feature rows, communauté, statistiques et accordéons

**FeatureRows** (`FeatureRows.tsx`) :

- Wrapper `#product-features` : fond inline `#020617` ; contient les ancres `#product-features`, `#character`, `#cert`.
- `.lkdQYa` : `display: flex`, `flex-direction: column`, `gap: 96px`, `padding: 64px 0` en mobile ; ≥ 768px : `gap: 192px`, `padding: 128px 0`.
- `.juKKYN` : ligne flex, `gap: 64px` (48px en mobile) ; `.dLkVDq` : `max-width: 1152px` ≥ 1200px.
- Médias `.cert-image`, `.character-video-container`, `.minesweaper-container .portfolio-video`, `.conversation-container .community-image` : bordure `1px solid #475569` ou `#334155`, `border-radius: 8px`.
- Texte :
  - `.text-container .title` : `PixelGridM`, `24px` < 768px puis `32px` ≥ 768px, `700`, `line-height: 140%`, `letter-spacing: 0.96px`, blanc ;
  - `.copy` : `#CBD5E1`, `16px`, `500`, `line-height: 150%` ;
  - `.minsweaper-link` : `#CBD5E1`, `14px`, `500`.

**Vidéo communauté** (`.cLfJou` dans `CommunityVideo.tsx`) :

- Section : fond `#020617`, `padding: 48px 1rem` < 768px puis `64px 1rem` ≥ 768px.
- `h3` : `PixelGridM`, `24px` → `32px`, blanc ; titre avec curseur machine à écrire (`Typewriter__cursor`, animation `Typewriter-cursor`).
- `.video-wrapper` : `max-width: 992px`, `aspect-ratio: 16 / 9`, `border-radius: 8px`, image de poster `video-poster.webp`, voile `rgba(2, 6, 23, 0.15)` ; hover : `background-size: 105% auto` en `0.2s` ; en lecture (`.playing`) le curseur repasse à `default` et le voile disparaît.
- `.play-btn` : `72px`, cercle `#020617`, hover `scale(1.1)`.
- Statistiques `.JmIUg` : largeur `833px`, `gap: 24px`, `display: flex` ; `.counter .number` : `PixelGridM` `32px` `700` `letter-spacing: 0.96px` avec les 4 couleurs inline ; `.label` : `#CBD5E1`, `18px`, `700`.

**Accordéon** (étapes / features) :

| État | Classe | Style |
|---|---|---|
| Actif | `.iJtoMY` | Bordure `3px solid #2CBAFF`, `border-radius: 8px`, fond `#042D4D` ; `:focus-visible` : `outline: #2CBAFF solid 2px`, `outline-offset: 2px` |
| Barre de progression | `.iJtoMY .counter` | Hauteur `3px`, fond `#2CBAFF`, animation `iusTVN 12s linear forwards` (`scaleX(0)` → `scaleX(1)`) ; désactivée en `prefers-reduced-motion` |
| Contenu actif | `.iJtoMY .inner-wrapper` | `padding: 24px` ; label/eyebrow `#CBD5E1` ; `.title` `#F8FAFC` `20px` `700` `line-height: 120%` ; `.copy` `#CBD5E1` `16px` `500`, `padding-top: 24px` |
| Inactif | `.cMvrAg` | Bordure `3px solid #334155`, fond `#0F172A`, `.counter` de hauteur `0` |

**Témoignages** (`.iHgJPc`) :

- Fond : `linear-gradient(rgb(2,6,23) 40%, rgba(2,6,23,0) 150%), url(.../homepage/town-sq.webp)` ; `gap: 80px`, `padding: 80px 1rem` en mobile, `gap: 120px`, `padding: 120px 1rem` en desktop.
- `h3` : `PixelGridM` `32px`, blanc, avec icône cœur `hearticon.svg` ; `.learner-quotes` : `gap: 24px` ; images d'apprenants `48px`.
- Les cartes réutilisent `.fjXeWz` (encadrement `.hOlZS`, fond `#1E293B` / inner `#020617`).

**AwardBand** (`.kKAmBX`, `AwardBand.tsx`) : conteneur `833px`, images `200px` avec `opacity: 0.8`, badges au ratio `2 / 1` (`.bcFYhE`) avec texte blanc `Mulish` `12px` `700` `line-height: 1.25`.

### 4.10 Footer (`.ePGsKJ`)

- Conteneur : fond `#0F172A`, bordure haute `2px solid #334155`, `padding: 32px` (`padding-left: 1rem` < 768px), `overflow: hidden`, `gap: 32px`.
- Colonnes `.gJiZJo` : disposition en colonne < 768px puis en ligne ≥ 768px.
- Bloc logo `.ejfTYu` :
  - `.logo` : `color: white`, `gap: 10px` ; `span` : `PixelGridM` `24px` ; `.club-notification` masqué (`display: none !important`) ; SVG du logo en `transition-duration: 0.2s`, hover `opacity: 0.8` ;
  - `.love-text p` : `#CBD5E1`, `500`.
- Colonnes de liens `.cKyRBe` et `.ftnVJZ` :
  - eyebrow `.row-title p` : `#94A3B8`, `12px`, `600`, `letter-spacing: 1.68px`, uppercase ;
  - `.links` : `gap: 12px` ; `.links a` : blanc, `14px`, `500`, `line-height: 150%`, `transition-duration: 0.2s` ;
  - `.ftnVJZ` : `margin-top: -28px` < 768px.
- Barre basse `.dImgbE` : textes `#CBD5E1` `14px` `500`, liens `#CBD5E1`.
- Réseaux sociaux : icônes `<i className="nes-icon … icon-hover nes-pointer">` (sprites pixel NES, voir §8) ; hover : `transform: scale(2.2) translateX(-5%) translateY(-5%)` ; tooltip : fond `#0F172A`, bordure `1px solid #1E293B`, texte `#F8FAFC` `8px` `Mulish`, `border-radius: 5px`. Réseaux déclarés : Instagram, Twitter, GitHub, YouTube, LinkedIn, TikTok, Spotify, Discord (icône LinkedIn : `#2577B9` via `.nes-icon.linkedin::before`).
- Le footer héberge aussi le bouton de prononciation du nom (audio `codedex_pronunciation.mp3`).

### 4.11 Drawer de recherche, notification hub et menu mobile

**Voile et panneau latéral** (`.iWLxUI`) :

- Overlay fixe `top: 0; left: 0; width: 100vw; height: 100vh; z-index: 14`, `font-family: Mulish`, `opacity: 0`, animation `opac 0.2s forwards`, `pointer-events: none` (les enfants ont `pointer-events: auto`).
- `.notification-hub-container` : panneau droit de `425px` (`max-width: 101%`), fond `#020617`, bordure gauche `2px solid #475569`, `box-shadow: rgba(255,255,255,0.2) 0 4px 32px 0`, `right: -425px` ; entrée `jvvPJa 0.3s ease`, sortie `.slide-out` `jEbBZG 0.3s ease` (vers `right: -425px`), `transition: right 0.3s ease-out`.
- Recherche :
  - en-tête `.LjlSm` : `padding: 10px 12px`, bordure basse `2px solid #334155`, `display: flex; justify-content: space-between` ; icône recherche SVG `#94A3B8` ;
  - input `.search-drawer-input` : `16px`, `500`, `#F8FAFC`, `caret-color: #2CBAFF`, placeholder `#64748B` ;
  - `.clear-button` : `#2CBAFF`, `16px`, `700`, `border-radius: 4px`, hover fond `#1E293B` ;
  - `.search-drawer-close-icon` : `padding: 6px 8px 8px`, `border-radius: 4px`, SVG `24px` `fill: #94A3B8`, hover fond `#1E293B` et `fill: #2CBAFF`.
- Résultats :
  - `.iyIVOF` : `gap: 12px` ; `.catagory-label` (orthographe du code) : `#94A3B8`, `12px`, `600`, uppercase, `letter-spacing: 1.68px`, `padding: 0 12px` ;
  - `.iRTPlK` : `padding: 8px 12px`, `border-radius: 8px`, `gap: 16px`, `transition: 0.2s`, hover fond `#0F172A` ;
  - vignette `.fnyymv` : `40×40px`, `border-radius: 4px`, overflow caché, skeleton `.image-skeleton-loader` (voir §3.6) ; variante utilisateur `.search-user-image` : `border-radius: 50%`, bordure `2px solid #64748B` ;
  - `.result-copy-header` : `#F8FAFC`, `16px`, `500` ; `.result-copy-subheader` : `#94A3B8`, `14px`, `500`, tronqué avec ellipse.
- États spéciaux (`custom.css`) :
  - chargement `.gIfLZZ` : colonne centrée, `gap: 16px` ; `.spinner` `29×30px`, animation `codedex-spin 1s linear infinite` (SVG `#14ADFF`) ; `.searching-for` `#94A3B8` `16px` `500` centré ;
  - aucun résultat `.hvSDrR` : même mise en page ; `img` `100×100px` `image-rendering: pixelated` ; `.no-search-results` `#94A3B8` `16px` `500`, `span` en `700`.

**Menu mobile** (`.bHFmdU`, masqué ≥ 1024px par `custom.css`) :

- Voile : fond `rgba(51, 65, 85, 0.6)`, bordure basse `2px solid #334155`, `opacity: 0`.
- `.outer-mobile-nav-wrapper` : `--nav-width: calc(100vw - 1rem)`.
- `.inner-mobile-nav-wrapper` : largeur `var(--nav-width)`, fond `#020617`, bordure gauche `2px solid #475569`, `box-shadow: rgba(255,255,255,0.2) 0 4px 32px 0`, entrée `jlQHgU 0.3s ease`, sortie `.slide-out` `hChMME 0.3s ease` (de `right: 0` vers `right: calc(-1 * var(--nav-width))`).
- En-tête `.mobile-tabs-header` : `padding: 18px 14px`, `gap: 16px`, bordure basse `2px solid #334155` ; texte `#F8FAFC`, `20px`, `700`, `line-height: 120%` ; `.close-btn` : `padding: 8px`, `border-radius: 4px`, hover fond `#1E293B` + icône `#2CBAFF`, SVG `24px` `fill: #94A3B8`.
- `.tabs-list` : `padding: 12px` ; dernier `.dropdown-tab` sans bordure basse.
- Onglets `.stFLD` : `Mulish`, bordure basse `1px solid #334155` ; boutons `rgba(255,255,255,0.87)`, `18px`, `700`, `line-height: 150%` ; `.svg-icon-holder` `30px`, SVG `#94A3B8` ; avatar `24×24px`, `border-radius: 24px`, bordure `1px solid #64748B` ; `.icon-container` en `rotate(-90deg)` avec `transition: 0.4s` ; `.menu-items` : `padding-left: 2rem`, texte `rgba(255,255,255,0.87)`, hover `#2CBAFF`.
- Vue « retour » `.cuPOix` : couleur `rgba(255,255,255,0.87)` ; `.back-button` : `#2CBAFF`, `Mulish` `16px` `700`, SVG `rotate(90deg)` et `fill: #2CBAFF` ; `.link` : `padding: 8px 16px`, `border-radius: 4px`, `gap: 12px`, texte `16px` `500`, hover fond `#1E293B` et texte `#2CBAFF`.

### 4.12 Curseurs, reset et focus

- Curseur de base `.codedex` : `cursor: url("data:image/png;base64,…") auto` (PNG 32×32, l. 72).
- Curseur pointeur : `a`, `button`, `.nes-pointer`, `.nes-btn`, et les trois variantes de boutons pixel utilisent un PNG 32×32 avec point chaud `14 0` (`cursor: url(...) 14 0, pointer`).
- `cursor: not-allowed` : `.grey-out-link` et `.nes-btn.is-disabled`.
- `cursor: default` : `.club-notification`, `.iJtoMY` (accordéon actif), `.cLfJou .video-wrapper.playing`.
- Reset : `.codedex a` `#007BFF`, hover `#0056B3` souligné (l. 37–38) ; `caption` `#6C757D` ; ces valeurs par défaut sont écrasées dès qu'un composant redéfinit la couleur (footer, navigation, etc.).
- Focus visible : `.kIloDC .close:focus-visible` (`outline: currentcolor solid 2px; outline-offset: 2px`), `.iJtoMY:focus-visible` (`outline: #2CBAFF solid 2px; outline-offset: 2px`).
- `scroll-behavior: smooth` est activé sur `.codedex:focus-within` et désactivé en `prefers-reduced-motion`.

---

## 5. Animations, transitions et mouvement réduit

### 5.1 Keyframes utilisées sur la homepage

| Keyframes | Définition | Durée / easing / usage |
|---|---|---|
| `rainbow` | `background-position`: `100% 50%` → `0% 20%` → `100% 50%` → `0% 60%` → `100% 50%` | `10s ease-in-out infinite` sur `.kbVCSr span.club-notification` |
| `spin` | `rotateY(0deg)` → `rotateY(1turn) translateY(-20px)` → `rotateY(1turn) translateY(0)` | `0.9s ease-in-out 1` sur `.kbVCSr .image-container img` (règle CSS compilée ; le DOM du clone utilise `.logo-image.animate`) |
| `oscillate` | `top: 5px` → `top: -5px` | `2s steps(10) infinite alternate` sur `.cqoErA` (mascotte hero) |
| `skyMove` | `background-position: 0px center` → `1050px center` | `200s linear infinite` sur `.hVbEQE` (ciel hero) |
| `fadeIn` | `opacity: 0` → `1` | Ouverture du dropdown Learn `.koMJDC` |
| `fadein` | `margin-top: 1rem; opacity: 0` → `margin-top: 0; opacity: 1` | `0.3s` sur `.kMWzCn`, `.bdqxDK` (dropdown profil) |
| `dWTQVU` | `scale(0.8)`, `visibility: hidden`, `opacity: 0` → `scale(1)`, `visibility: visible`, `opacity: 1` | `0.2s` sur `.fxlkse .animate` (toasts) |
| `jYUkZg` | `opacity: 0; translateY(-4px)` → `opacity: 1; translateY(0)` | `0.4s ease-out both` sur `.kIloDC` (bannière) |
| `gqTVOS` | `translateX(-160px)` → `translateX(calc(160px + 100vw))` (palier `45%, 100%`) | `7s ease-in-out 1s infinite` sur `.kIloDC::after` |
| `FAtAB` | `top: -14px; opacity: 0` → `15% opacity: 0.9` → `85% opacity: 0.9` → `top: 100%; opacity: 0` | Durée inline 5–7s, `linear infinite` sur `.kIloDC .flake` |
| `iusTVN` | `scaleX(0)` → `scaleX(1)` | `12s linear forwards` sur `.iJtoMY .counter` |
| `Typewriter-cursor` | `opacity: 0` → `1` (50 %) → `0` | Curseur `.Typewriter__cursor` |
| `bthamt` | `background-position: 200% 0` → `-200% 0` | `3s linear infinite` sur `.fnyymv .image-skeleton-loader` |
| `opac` | `opacity: 0` → `1` | `0.2s forwards` sur `.iWLxUI`, `.bHFmdU` |
| `jvvPJa` / `jEbBZG` | `right: -425px` ↔ `0` | `0.3s ease` sur `.notification-hub-container` (entrée / `.slide-out`) |
| `jlQHgU` / `hChMME` | `right: calc(-1 * var(--nav-width))` ↔ `0` | `0.3s ease` sur `.inner-mobile-nav-wrapper` (entrée / `.slide-out`) |
| `hvDblM` | `opacity: 1` → `0; display: none` | Overlay d'accessibilité `.bhShxE .skip-btn.skip-btn.hide` |
| `kKikvh` | `opacity: 0` → `1` (50 %) → `0` | Overlay d'accessibilité `.dvsxuX` |
| `codedex-spin` (`custom.css`) | `rotate(0deg)` → `rotate(360deg)` | `1s linear infinite` sur `.gIfLZZ .spinner` |

Keyframes définies dans le CSS compilé mais **non référencées** par les règles homepage : `fadeOut`, `opacOut` ; les autres (`blink`, `wave`, `glowing`, `glowing-white`, `react-loading-skeleton`, `react-spinners-BeatLoader-beat`, `scroll`) appartiennent au boilerplate (§8).

### 5.2 Transitions récurrentes

- `0.2s` : cas le plus fréquent (couleurs de liens, tags, backgrounds, bordures, images, hover de boutons d'icônes, `.slide` divers).
- `transform 0.1s`, `background 0.1s`, `transform 0.1s, background 0.1s` : boutons pixel (`.before`, `.btn-content`).
- `0.3s ease-out` : `right` des drawers latéraux ; `0.3s ease-in-out` pour certaines animations colorées.
- `0.4s` : flèche `.arrow-to-rotate`, crossfade des images d'étapes (`opacity 0.4s, visibility 0.4s`), divers `transition: 0.4s`.
- `0.2s` sur `bottom` / `visibility`, `height`, `grid-template-rows` / `opacity`, `color` : menus, tooltips et panneaux.
- `image-rendering: pixelated` est appliqué aux images du hero, des étapes, des résultats « aucun résultat » et à certains visuels de sections.

### 5.3 `prefers-reduced-motion`

`codedex.css` contient 9 blocs `@media (prefers-reduced-motion: reduce)` :

- `.codedex:focus-within { scroll-behavior: auto; }` (l. 601) et neutralisation des durées d'animation/transition ;
- modal d'image (`[data-rmiz-modal-img]`, `[data-rmiz-modal-overlay]`) : transitions à `0.01ms` (l. 974) ;
- bannière `.kIloDC` : animation supprimée, `::after` masqué, flocons statiques à `top: 30%` et `opacity: 0.5` (l. 1578–1583) ;
- hero : `.cqoErA` sans animation (l. 1720), `.kggZAq` sans transform (l. 1732), `.cOoPwD` masqué (l. 1736) ;
- accordéons : `.iJtoMY .counter` et `.cMvrAg .counter` sans animation (l. 2111, 2125) ;
- override global du boilerplate : `animation-duration: 0.01ms !important`, `animation-iteration-count: 1 !important`, `transition-duration: 0.01ms !important`, `scroll-behavior: auto !important` (l. 2315).

---

## 6. Breakpoints, variables CSS et mise en page

### 6.1 Breakpoints

La homepage est écrite en **mobile-first** : les media queries de `codedex.css` utilisent presque exclusivement `min-width`. Il n'y a qu'un seul `max-width` dans `codedex.css` (règle NES `.nes-field.is-inline`, l. 328).

| Requête | Occurrences (`codedex.css`) | Rôle |
|---|---|---|
| `@media only screen and (min-width: 320px)` | 69 | Palier mobile de base (souvent premier palier de surcharge) |
| `@media only screen and (min-width: 381px)` | 1 | Ajustement du GIF du hero (`.irTbuE` : `height: 136px; width: auto`) |
| `@media only screen and (min-width: 768px)` | 69 | Tablette : titres 32px, grille cours 2 colonnes, footer en ligne, barre de confiance, bannière |
| `@media only screen and (min-width: 1024px)` | 20 | Desktop : header desktop `.eTwyju` vs mobile `.eYElgU`, grille cours 3 colonnes, étapes en ligne, `.hLnGnR` à `85vw` |
| `@media only screen and (min-width: 1200px)` | 10 | Grand écran : conteneur `.hLnGnR` plafonné à `1152px` |
| `@media screen and (max-width: 768px)` | 1 | Boilerplate NES (`.nes-field.is-inline`) |
| `@media (prefers-reduced-motion: reduce)` | 9 | Voir §5.3 |
| `@media (-webkit-min-device-pixel-ratio: 0) …` | 13 | Correctifs de bordures des boutons NES (§8) |

`custom.css` ajoute :

| Requête | Rôle |
|---|---|
| `@media (min-width: 480px)` | `--butter-bar-height: 88px` |
| `@media (min-width: 768px)` | `--butter-bar-height: 84px` |
| `@media (min-width: 900px)` | `--butter-bar-height: 52px` |
| `@media (min-width: 1024px)` | Masque le menu mobile `.bHFmdU` |

### 6.2 Variables CSS, conteneurs et grilles

**Variables CSS réellement définies :**

| Variable | Valeur / contexte | Fichier |
|---|---|---|
| `--butter-bar-height` | `119px` par défaut ; `88px` ≥ 480px ; `84px` ≥ 768px ; `52px` ≥ 900px ; `0px` injecté quand la bannière est fermée (`CodedexHome.tsx`) | `custom.css`, `CodedexHome.tsx` |
| `--nav-width` | `calc(100vw - 1rem)` sur `.outer-mobile-nav-wrapper` | `codedex.css` l. 3178 |
| `--Blue-500` | Référencée avec fallback `rgba(20, 173, 255, 0.33)` dans le dégradé `.OBXty` ; non définie ailleurs | `codedex.css` l. 1396 |
| `--Green-400` | Référencée avec fallback `rgba(163, 230, 53, 0.33)` dans le dégradé `.OBXty` ; non définie ailleurs | `codedex.css` l. 1396 |

> Il n'existe **aucune variable CSS de couleur** dans le dépôt. Pour un refactor, les valeurs des §3.1 à §3.8 sont les littéraux de référence à mapper 1:1.

**Conteneurs, grilles et couches :**

- Conteneur générique `.hLnGnR` : `margin: 0 auto` ; `max-width: 100%` ≥ 320px, `85vw` ≥ 1024px, `1152px` ≥ 1200px.
- Grille des cours `.clLXpB` : 1 colonne < 768px, 2 colonnes ≥ 768px, 3 colonnes ≥ 1024px ; `gap: 32px 24px`.
- `.dLkVDq` (FeatureRows) : `max-width: 1152px` ≥ 1200px.
- `.bOFTep .images` (étapes) : `container-type: size` ≥ 1024px ; images en `145cqh`.
- `z-index` : header `.cdpcpS`/`.eTwyju`/`.eYElgU` = `9` ; overlay `.iWLxUI` (recherche / notification hub) = `14` ; toasts `.fxlkse`/`.kdkoSH` = `9999`.
- Ombres de panneaux : `rgba(255, 255, 255, 0.2) 0 4px 32px 0` sur le drawer de recherche et le menu mobile.
- Transitions globales : `.codedex` porte `background-color: #020617; transition: 0.25s` (`codedex.css` l. 1218), puis `custom.css` fixe `position: relative; overflow-x: clip; min-height: 100vh; background-color: #020617` et `--butter-bar-height` ; le thème de la barre navigateur est `theme-color: #020617`.

---

## 7. Assets visuels de la homepage

Les couleurs internes des images, GIF et vidéos ne sont pas analysées ici ; cette section recense uniquement les fichiers référencés par la homepage. Le dossier `public/sites/codedex/` contient 61 images, 15 polices, 12 vidéos et 1 audio.

### 7.1 Images `images/homepage/`

| Fichier | Usage |
|---|---|
| `LandingPage_Sky.webp` / `LandingPage_Sky.png` | Calque ciel du hero (`.hVbEQE`) |
| `LandingPage_Mountain.webp` / `LandingPage_Mountain.png` | Calque montagne du hero |
| `LandingPage_Hills.webp` | Calque collines du hero |
| `LandingPage_Mascot.webp` / `.png` | Mascotte du hero (`image-set` webp 1x / png 2x) |
| `LandingPage_Grass.webp` | Calque herbe du hero |
| `LandingPage_Text.gif` | Logo animé « Codédex » dans le hero (`.irTbuE`) |
| `csta.png` | Logo CSTA de la barre de confiance (94×26px, `opacity: 0.6`) |
| `s.png` | Présent dans le dossier mais non référencé par les composants de la homepage |
| `town-sq.webp` | Image de fond de la section témoignages (`.iHgJPc`) |
| `video-poster.webp` | Poster de la vidéo communauté (`.video-wrapper`) |
| `certificate.webp` | Visuel de la section certificats |
| `monthlychallenge.webp` | Visuel de la feature « monthly challenge » (`FeatureRows.tsx`) |
| `hearticon.svg` | Cœur à côté du titre des témoignages et dans le footer |

> La barre de confiance du hero utilise aussi deux SVG inline (`githubLogo`, `nyStateLogo`) définis dans `svgs.ts` / `extraSvgs.ts`, et le logo du header est `images/coin-cropped.png`.

### 7.2 Autres dossiers

| Dossier | Fichiers | Usage |
|---|---|---|
| `images/pricing/` | `boy-working.svg`, `classroom.svg`, `girl-working.svg` | Illustrations des cartes Pricing (60.978×56px) |
| `images/stories/` | `alan.png`, `anjali.png`, `moses.png` | Portraits des témoignages |
| `images/avatars/` | `intelagense.webp`, `palchhin.webp`, `sonny.gif` | Avatars de résultats de recherche / communauté |
| `images/character_gifs/` | `6wYeoCS.gif`, `Ai30sjf.gif`, `battle.gif`, `dZ7Qu9K.gif`, `qOSmiVc.gif`, `search.gif`, `tekmLsi.gif` | GIF de personnages (étapes, feature rows, CTA) |
| `images/socials/` | `discord.png`, `spotify.png`, `tiktok.png` | Icônes sociales additionnelles |
| `images/` (racine) | `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `coin-cropped.png`, `landing-page-seo.png` | Favicons, icône Apple, pièce, image SEO |
| `video/homepage/` | `chaptercomplete.mp4`, `charactercustomiser.mp4`, `v1video.mp4`, `portfolio-projects/project-showcase1..6.mp4` | Vidéos de démonstration (features, communauté) |
| `video/slideshow/` | `buildstepvideo.mp4`, `learnstepvideo.mp4`, `practicestepvideo.mp4` | Vidéos du parcours en 3 étapes |
| `audio/` | `codedex_pronunciation.mp3` | Prononciation du nom dans le footer |
| `fonts/` | 15 fichiers listés au §2.1 | Polices auto-hébergées |

### 7.3 Métadonnées du document

- `src/app/codedex/layout.tsx` : `title: "CodAcdex | Start Your Coding Adventure"` (orthographe exacte du titre dans le code), description produit, `viewport.themeColor: "#020617"`, icônes `favicon.png` (96×96), `favicon.svg`, `apple-touch-icon.png` (180×180).
- `index.html` : `theme-color` `#020617`.

---

## 8. Boilerplate CSS présent dans `codedex.css` (hors identité homepage)

Cette annexe isole les règles héritées de bibliothèques (NES.css, AOS, react-loading-skeleton, Swiper, KaTeX, highlight.js, reset) présentes dans `codedex.css` mais **non utilisées directement** par les composants de la homepage, à l'exception de `.nes-pointer` et `.nes-icon`. Elles ne doivent pas être reprises comme palette Codédex.

### 8.1 NES.css (l. ~17–1217 et keyframes dupliquées)

Sélecteurs stylés : `.nes-btn` (et variantes `is-primary`, `is-success`, `is-warning`, `is-error`, `is-disabled`), `.nes-container` (`is-dark`, `is-rounded`, `is-centered`, `with-title`), `.nes-balloon`, `.nes-dialog`, `.nes-progress`, `.nes-table`, `.nes-list`, `.nes-text`, `.nes-input`, `.nes-textarea`, `.nes-field`, `.nes-select`, `.nes-checkbox`, `.nes-radio`, `.nes-icon` (sprites pixel-art), `.nes-logo`, `.nes-jp-logo`, `.snes-logo`, `.snes-jp-logo`, `.nes-bcrikko`, `.nes-ash`, `.nes-pokeball`, `.nes-bulbasaur`, `.nes-charmander`, `.nes-squirtle`, `.nes-phone`, `.nes-smartphone`, `.nes-mario`, `.nes-kirby`, `.nes-octocat`, `.nes-pointer`.

**Utilisation réelle sur la homepage** : `.nes-pointer` (48 occurrences dans les TSX, sur les boutons, liens et icônes cliquables) et `.nes-icon` (icônes sociales du footer, 4 occurrences dans `Footer.tsx`). Aucun `.nes-btn`, `.nes-container`, `.nes-badge`, etc. n'est utilisé dans les TSX de la homepage.

| Rôle NES | HEX | RGB | Détails |
|---|---|---|---|
| Primaire | `#209CEE` | `rgb(32, 156, 238)` | Fond `.nes-btn.is-primary`, texte blanc ; hover `#108DE0` `rgb(16, 141, 224)` ; bordure/inset `#006BB3` `rgb(0, 107, 179)` ; focus halo `rgba(0, 107, 179, 0.3)` ; keyframe `glowing` alterne `#209CEE` et `#057AC7` `rgb(5, 122, 199)` |
| Succès | `#92CC41` | `rgb(146, 204, 65)` | Hover/actif `#4AA52E` `rgb(74, 165, 46)` ; bordure `#76C442` `rgb(118, 196, 66)` |
| Avertissement | `#F7D51D` | `rgb(247, 213, 29)` | Hover `#E59400` `rgb(229, 148, 0)` ; bordure `#F2C409` `rgb(242, 196, 9)` |
| Erreur | `#E76E55` | `rgb(231, 110, 85)` | Hover/actif `#8C2022` `rgb(140, 32, 34)` ; bordure `#CE372B` `rgb(206, 55, 43)` |
| Bouton par défaut | — | — | Texte `#212529` `rgb(33, 37, 41)` ; hover fond `#E7E7E7` `rgb(231, 231, 231)` ; inset `#ADAFBC` `rgb(173, 175, 188)` |
| Bouton désactivé | `#D3D3D3` | `rgb(211, 211, 211)` | Fond gris, `opacity: 0.6`, inset `#ADAFBC`, `cursor: not-allowed` |
| Conteneur sombre | `#212529` | `rgb(33, 37, 41)` | `.nes-container.is-dark` ; titre `.title` fond `#212529` texte blanc |
| Icônes pixel-art | `#FFDEC4`, `#CB7066`, `#333333` | `rgb(255, 222, 196)` (×144), `rgb(203, 112, 102)` (×24), `rgb(51, 51, 51)` | Sprites `.nes-icon` ; `.nes-octocat` `#333333` ; `.nes-icon.linkedin::before` `#2577B9` `rgb(37, 119, 185)` |
| Texte / code | `#FAD000` | `rgb(250, 208, 0)` | `.language-html .title`, `.hljs-title` (highlight.js) ; `.glow-white` alterne `rgba(255,255,255,0.7)` et blanc avec `glowing` / `glowing-white` |
| Keyframes NES | — | — | `blink`, `wave`, `glowing`, `glowing-white` ; `blink` est aussi utilisé par `.nes-radio` |

### 8.2 Autres bibliothèques

| Bibliothèque | Éléments présents | Couleurs / valeurs notables | Utilisation homepage |
|---|---|---|---|
| Reset | `.codedex a`, `caption`, `button/input`, `img` | `a` `#007BFF` → hover `#0056B3` ; `caption` `#6C757D` | Defaults écrasés par les composants |
| AOS | `[data-aos]`, `.aos-animate`, variantes `fade`, `zoom`, `slide`, `flip` | Transformations/opacités, aucune couleur dédiée | Aucun `data-aos` dans les TSX de la homepage |
| react-loading-skeleton | `.react-loading-skeleton`, `::after` | `--base-color: #ebebeb`, `--highlight-color: #f5f5f5`, `--animation-duration: 1.5s` ; keyframe `react-loading-skeleton` (`translateX(100%)`) | Non utilisé dans les TSX |
| react-spinners | `.react-spinners-BeatLoader-beat` | Keyframe `react-spinners-BeatLoader-beat` (`scale(0.75); opacity: 0.2` à 50 %) | Non utilisé dans les TSX (le spinner maison est `.gIfLZZ .spinner` / `codedex-spin`) |
| Swiper | `.swiper*` | `--swiper-theme-color: #007aff` ; `--swiper-navigation-size: 44px` | Aucune classe `swiper` dans les TSX de la homepage |
| KaTeX | `.katex*` | Aucune couleur propre relevée dans les règles homepage | Non utilisé dans les TSX |
| highlight.js | `.language-html .title`, `.hljs-title` | `#FAD000` | Non utilisé dans les TSX |
| Marquee / divers | `.rfm-overlay`, `.rfm-marquee`, keyframe `scroll` | Dégradés utilisant `--gradient-color` et `rgba(255,255,255,0)` | Non référencé dans les TSX |

---

## 9. Sources et méthode

### 9.1 Fichiers dépouillés

| Fichier | Zones / contenu utilisé |
|---|---|
| `src/components/sites/codedex/codedex.css` | 3458 lignes : polices l. 3–14 ; reset et boilerplate l. 17–1217 ; règles homepage et keyframes l. 1218–3458 (première keyframe homepage `dWTQVU` l. 2210) |
| `src/components/sites/codedex/custom.css` | Contrat `.codedex` (`background-color: #020617`, `--butter-bar-height`), toggle pricing `.kKIBKE`/`.lblcKQ`, états drawer `.gIfLZZ`/`.hvSDrR`, `@keyframes codedex-spin`, garde-fous hérités de Twilight (couleurs inchangées) |
| `src/components/sites/codedex/CodedexHome.tsx` | Ordre des sections, état `bannerOpen` et `--butter-bar-height: 0px`, overlays |
| `src/components/sites/codedex/{SaleBanner,Header,Hero,StepsSection,CoursesSection,CommunityVideo,FeatureRows,Pricing,Testimonials,AwardBand,ReadCta,Footer,SearchDrawer,MobileMenu}.tsx` | Classes utilisées, styles inline, textes et structure DOM |
| `src/components/sites/codedex/svgs.ts`, `extraSvgs.ts` | 38 + 17 entrées SVG inline ; couleurs de remplissage et styles des flocons |
| `src/components/sites/codedex/data.ts` | Catalogue de cours et contenus (titres, descriptions, catégories) |
| `src/app/codedex/layout.tsx`, `index.html` | Import des CSS, `theme-color: #020617`, favicons, titres et métadonnées |
| `research/asset-map.json` | Correspondance et origine des assets |

### 9.2 Comptages et limites

- **72 valeurs de couleur uniques** dans les règles homepage de `codedex.css` (l. 1218–3458) : 71 en `rgb()` / `rgba()` et 1 en HEX (`#2e1065`), hors data-URI et hors contenu des images. La plage de boilerplate (l. 17–1217) contient 138 valeurs `rgb()` / `rgba()` supplémentaires (sprites pixel NES, highlight.js, skeletons, etc.) et 4 HEX hors data-URI (`#007aff`, `#000`, `#ebebeb`, `#f5f5f5`), isolées au §8.
- **11 couleurs distinctes dans les SVG inline** (voir §3.9), `currentColor` compris. `#F0ABFC` et `#F43F5E` n'apparaissent qu'en HEX dans ces SVG ; `#020617` y est utilisé pour le détail sombre du cœur (`footerHeart`) en plus de son rôle de fond CSS.
- **6 couleurs inline dans les TSX hors SVG** : `#EAB308`, `#84CC16`, `#8B5CF6`, `#EC4899` (4 compteurs), `#020617` (wrapper FeatureRows) et `#CBD5E1` (bannière).
- Les couleurs des images (`webp`, `png`, `gif`, `svg` fichiers) et des vidéos n'ont pas été échantillonnées : la référence porte sur les couleurs déclarées dans le code (CSS, TSX, SVG inline).
- Les classes hachées étant générées, elles peuvent changer si le CSS est régénéré ; se fier aux sélecteurs et aux rôles décrits plutôt qu'à la stabilité des hashes.

