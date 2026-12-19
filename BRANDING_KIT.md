# Ash & Beans — Brand Identity & Design System Kit

> **Brand Tagline:** *Crafted Roasts. Flame-Grilled Cravings.*
> **Official Sub-Descriptor:** *Coffee, Tea, Snacks & Tobacco*
> **Location:** Shop #6 Bhatti Arcade, Tulsa Road, Lalazar, Rawalpindi, Pakistan
> **Hotline:** `051-5122164`
> **Social Handles:** Instagram & Facebook — `@ASH & BEANS`

---

## 1. Brand Essence & Positioning

**Ash & Beans** is Rawalpindi's neighborhood artisan coffee house and gourmet comfort-food kitchen. Derived directly from the visual DNA of the circular coffee-leaf emblem, textured parchment menu, caramel-splash coffee creative, and warm espresso-leather location poster, the brand bridges **craft café warmth** with **bold, satisfying street-gourmet flavors** — spanning specialty coffees, smashed & crispy burgers, Middle Eastern shawarmas & laffa wraps, creamy handcrafted pastas, and crispy snack baskets.

### Brand Personality Pillars
1. **Artisanal & Grounded** — Vintage stamp emblem, hand-drawn botanical coffee leaves, roasted earth tones, and kraft-paper textures.
2. **Bold & Crave-Worthy** — Juicy flame-grilled beef patties, flaky croissant stacks, rich garlic sauces, and glossy espresso crema.
3. **Warm & Welcoming** — Relaxed evening hangout energy in Lalazar, Rawalpindi — equally inviting for a morning cappuccino, an afternoon shawarma, or a late-night triple-patty feast.
4. **Honest Value** — Transparent, approachable PKR pricing with generous portions and zero pretension.

---

## 2. Color System

Every hex code is sampled and harmonized directly from the four Ash & Beans reference assets (`Logo.jpg`, `Menu.jfif`, `Sample Post.jpg`, and `Sample Post 2.jpg`).

### Primary Brand Palette
| Role | Token Name | Hex | RGB | Source & Usage |
|---|---|---|---|---|
| **Deep Espresso** | `--color-espresso` | `#1E1712` | `30, 23, 18` | Primary dark surfaces (footer, promo banner, stats overlay), primary headline ink |
| **Roasted Mocha** | `--color-mocha` | `#7A4D2E` | `122, 77, 46` | Primary brand surface from `Sample Post 2.jpg`; curved category arcs, delivery CTA banner, primary borders & interactive emphasis |
| **Caramel Latte Gold** | `--color-caramel` | `#D99B52` | `217, 155, 82` | Signature warm highlight from `Sample Post.jpg`; primary CTA buttons, active filter pills, offer badges, accent typography on dark backgrounds |
| **Warm Parchment** | `--color-parchment` | `#F6EBDC` | `246, 235, 220` | Heritage menu background from `Menu.jfif`; Hero surface, sticky header tint, card hover state, alternating light bands |

### Supporting & Accent Palette
| Role | Token Name | Hex | RGB | Source & Usage |
|---|---|---|---|---|
| **Cream Canvas** | `--color-cream` | `#FCF9F4` | `252, 249, 244` | Clean light section ground ensuring airy legibility |
| **Botanical Olive** | `--color-olive` | `#5B6B38` | `91, 107, 56` | Coffee-leaf green from `Logo.jpg`; Halal/Fresh badges, botanical checkmarks, organic highlights |
| **Ash Charcoal** | `--color-ash` | `#5C5852` | `92, 88, 82` | Emblem slate grey from `Logo.jpg`; muted body descriptions, subtle icons, doodle line-art |
| **Ember Pin Red** | `--color-ember` | `#C83223` | `200, 50, 35` | Energetic location-pin red from `Sample Post 2.jpg`; high-attention promo ribbons, prices, cart counter badge, hotline ring, "Hot / Best Seller" tags |
| **Toasted Kraft** | `--color-kraft` | `#E3C7A3` | `227, 199, 163` | Soft dividers, subtle borders, coffee-cup warmth |
| **Pure White** | `--color-white` | `#FFFFFF` | `255, 255, 255` | Elevated product cards, text on dark espresso & mocha grounds |

### Accessibility Contrast Ratios
- `#1E1712` (Deep Espresso) on `#F6EBDC` (Warm Parchment): **14.5:1 (AAA)**
- `#FFFFFF` on `#7A4D2E` (Roasted Mocha): **6.8:1 (AA+)**
- `#1E1712` on `#D99B52` (Caramel Gold): **8.1:1 (AAA)**
- `#FFFFFF` on `#C83223` (Ember Pin Red): **5.1:1 (AA)**

---

## 3. Typography System

Directly uniting the **editorial high-contrast serif** of `Sample Post.jpg` & `Sample Post 2.jpg` (*"BEST COFFEE IN TOWN"*, *"WHERE ARE WE?"*) with the **bold condensed menu display** of `Menu.jfif` (*"ASH & BEANS"*, *"OUR MENU"*, prices) and clean modern UI sans-serif.

| Role | Font Family | Weights | Tracking / Case | Usage |
|---|---|---|---|---|
| **Display & Editorial Headlines** | **Playfair Display** | `700`, `800`, `900`, `700 Italic` | `-0.02em`, Title Case / Uppercase hero | Hero `H1`, Section `H2`, Story Quotes, Category Showcase titles |
| **Menu & Badge Display** | **Oswald** | `500`, `600`, `700` | `+0.06em`–`+0.12em`, Uppercase | Eyebrow labels, Menu prices (`Rs. 549`), Stat counters, Navigation links, Promo badges |
| **UI & Body Copy** | **Plus Jakarta Sans** | `400`, `500`, `600`, `700` | `0em`, Sentence Case | Dish descriptions, buttons, dropdown selects, cart drawer, footer metadata |

### Fluid Type Scale
- **Hero H1:** `clamp(2.5rem, 5vw, 4.25rem)` / Line-height `1.08`
- **Section H2:** `clamp(1.9rem, 3.2vw, 2.85rem)` / Line-height `1.18`
- **Card Title H3:** `1.25rem` (`20px`) / Line-height `1.3`
- **Eyebrow Tag:** `0.8125rem` (`13px`) / Uppercase / Letter-spacing `0.16em`
- **Body Copy:** `0.95rem`–`1rem` (`15–16px`) / Line-height `1.65`

---

## 4. Logo Usage Guidelines

The primary brand mark is the **Ash & Beans Circular Coffee-Leaf Seal** (`assets/images/logo-emblem.png`):
- **Header Lockup:** Circular emblem (`54–64px` desktop, `44px` mobile) optionally paired with stacked **`ASH & BEANS`** (`Playfair Display` Bold) and tracked **`COFFEE · GRILL · LOUNGE`** sub-label.
- **Clear Space:** Maintain at least `20%` of the emblem diameter as clear space around all sides.
- **On Dark Grounds (Footer / Dark Banners):** Place the circular parchment emblem with a subtle `2px` warm caramel ring (`rgba(217, 155, 82, 0.45)`) and soft elevation shadow so the vintage stone medallion pops cleanly against Deep Espresso (`#1E1712`).
- **Don'ts:** Never stretch disproportionately, clip the outer double ring, or rotate the badge beyond decorative stamp watermarks (`opacity <= 0.08`).

---

## 5. Visual & Photographic Direction

- **Food Photography:** Warm, tactile, appetizing studio lighting with crisp depth of field — glistening melted cheddar, char marks on flame-grilled patties, glossy espresso crema, flaky croissant layers, and vibrant fresh lettuce/jalapeños.
- **Surface Continuity:** Product menu cards sit cleanly on crisp white/warm parchment grounds; promotional banners use rich dark slate or toasted mocha backdrops with faint botanical coffee-bean & burger chalk line-art motifs.
- **Iconography & Motifs:** Hand-drawn botanical coffee leaves, roasted coffee beans, subtle curved wave arcs, stamp-style offer badges, and rounded pill CTAs (`border-radius: 999px`) inherited from the Panpie reference structure.

---

## 6. Voice & Tone

- **Conversational & Appetizing:** *"Smashed hot on the griddle, brewed dark to order."*
- **Local Pride:** Celebrates Lalazar & Rawalpindi's late-night coffee-and-burger culture.
- **Clear & Scannable:** Menu items use clean pipe-separated ingredient listings (`Grilled beef patty · Flaky croissant · Sunny-side-up egg · Smoky BBQ mayo`) just like the physical menu.

---

## 7. Complete Menu Architecture (PKR)

| Category | Signature Items | Price Range |
|---|---|---|
| **Gourmet Burgers** | Prime Patty (319), Zingster (349), Smoky Blaze (499), Beef Smash (549), Mighty Zingster (549), Mexican Spicy (649), Chef's Special Double (799), Paris Stack Croissant (849), Chef's Special Triple (999) | Rs. 319 – 999 |
| **Shawarmas & Wraps** | Classic Chicken Shawarma (299), Zingster Wrap (399), Laffa Loaded Wrap (749) | Rs. 299 – 749 |
| **Artisan Pastas** | Creamy Chicken Alfredo (649), Smoky Cajun Penne (699), Classic Arrabbiata Penne (549), Baked Cheesy Mac & Grill (749) | Rs. 549 – 749 |
| **Crispy Corner** | Crunchy Chicken Piece (249), Nuggy Pops (349), Zing Shot 12 Pcs (399), Hot Wings 6/12 Pcs (399 / 749), BBQ Wings 6/12 Pcs (399 / 749) | Rs. 249 – 749 |
| **Coffee & Beverages** | Coffee — Latte / Cappuccino / Choco-Cream (249), Hot Chocolate (249), Chicken Corn Soup (200), Cold Drinks Regular/0.5L/1L/1.5L (80–200), Mineral Water (50/100) | Rs. 50 – 249 |
