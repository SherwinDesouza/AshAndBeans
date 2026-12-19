/* ==========================================================================
   ASH & BEANS — Full Online Ordering Catalog (PKR)
   Authentic Menu.jfif Pricing + Pastas + Combos + Add-Ons + Upsells
   ========================================================================== */

window.ASH_CATEGORIES = [
  {
    id: 'combos',
    name: 'Hot Combos',
    title: 'Hot Combos & Deals',
    displayTitle: 'HOT COMBOS',
    tagline: 'Bundle Up & Save More',
    leftCutout: 'assets/images/cutouts/burger-chefs-special.png',
    rightCutout: 'assets/images/cutouts/coffee-signature.png',
    thumb: 'assets/images/dark-feast-promo.jpg',
    isCover: true,
    isFeaturedDeals: true,
    cols: 3
  },
  {
    id: 'burgers',
    name: 'Burgers',
    title: 'Gourmet Burgers',
    displayTitle: 'BURGERS',
    tagline: 'Smashed Hot To Order',
    leftCutout: 'assets/images/cutouts/burger-smash.png',
    rightCutout: 'assets/images/cutouts/burger-paris-stack.png',
    thumb: 'assets/images/burger-smash.jpg',
    cols: 4
  },
  {
    id: 'shawarmas',
    name: 'Shawarmas',
    title: 'Shawarmas & Wraps',
    displayTitle: 'SHAWARMAS',
    tagline: 'Char-Grilled & Loaded',
    leftCutout: 'assets/images/cutouts/shawarma-classic.png',
    rightCutout: 'assets/images/cutouts/shawarma-laffa.png',
    thumb: 'assets/images/shawarma-laffa.jpg',
    cols: 3
  },
  {
    id: 'pastas',
    name: 'Pastas',
    title: 'Artisan Pastas',
    displayTitle: 'PASTAS',
    tagline: 'Creamy, Smoky & Baked',
    leftCutout: 'assets/images/cutouts/pasta-alfredo.png',
    rightCutout: 'assets/images/cutouts/pasta-arrabbiata.png',
    thumb: 'assets/images/pasta-alfredo.jpg',
    cols: 4
  },
  {
    id: 'crispy',
    name: 'Crispy Corner',
    title: 'Crispy Corner',
    displayTitle: 'CRISPY CORNER',
    tagline: 'Golden Double Crunch',
    leftCutout: 'assets/images/cutouts/crispy-wings.png',
    rightCutout: 'assets/images/cutouts/crunchy-chicken.png',
    thumb: 'assets/images/crispy-wings.jpg',
    cols: 4
  },
  {
    id: 'coffee',
    name: 'Coffee & Drinks',
    title: 'Coffee & Beverages',
    displayTitle: 'COFFEE & DRINKS',
    tagline: 'Freshly Ground Daily',
    leftCutout: 'assets/images/cutouts/coffee-signature.png',
    rightCutout: 'assets/images/cutouts/hot-chocolate.png',
    thumb: 'assets/images/coffee-signature.jpg',
    cols: 4
  }
];

window.ASH_ADDONS = {
  savory: [
    { id: 'extra-cheese', label: 'Extra Cheese Slice', price: 60 },
    { id: 'garlic-dip', label: 'Garlic Mayo Dip', price: 50 },
    { id: 'cocktail-dip', label: 'Spicy Cocktail Dip', price: 50 },
    { id: 'fries-side', label: 'Crispy Golden Fries', price: 150 },
    { id: 'reg-drink', label: 'Chilled Soft Drink (Regular)', price: 80 },
    { id: 'hot-latte-add', label: 'Add Velvet Latte', price: 220 }
  ],
  coffee: [
    { id: 'extra-shot', label: 'Extra Espresso Shot', price: 90 },
    { id: 'caramel-drizzle', label: 'Caramel Drizzle', price: 50 },
    { id: 'iced-upgrade', label: 'Serve Over Ice', price: 40 }
  ],
  minimal: [
    { id: 'garlic-dip', label: 'Garlic Mayo Dip', price: 50 },
    { id: 'reg-drink', label: 'Chilled Soft Drink (Regular)', price: 80 }
  ]
};

window.ASH_MENU_DATA = [
  /* -------------------- HOT COMBOS & DEALS -------------------- */
  {
    id: 'combo-smash-sip',
    name: 'Smash & Sip Box',
    category: 'combos',
    isCombo: true,
    tag: 'Save Rs. 79',
    tagType: 'save',
    image: 'assets/images/cafe-story.jpg',
    oldPrice: 798,
    description: '1 Beef Smash Burger paired with your choice of freshly brewed Velvet Latte, Cappuccino, or Choco-Cream Coffee.',
    variantHeading: 'Choose Your Coffee',
    addonGroup: 'savory',
    variants: [
      { label: 'With Velvet Latte', price: 719 },
      { label: 'With Classic Cappuccino', price: 719 },
      { label: 'With Choco-Cream Mocha', price: 719 },
      { label: 'With Iced Caramel Latte', price: 789 }
    ]
  },
  {
    id: 'combo-feast-box',
    name: 'All-Rounder Duo Feast',
    category: 'combos',
    isCombo: true,
    tag: 'Best Value',
    tagType: 'hot',
    image: 'assets/images/dark-feast-promo.jpg',
    oldPrice: 1257,
    description: '2 Zingster Burgers, 6 Crispy Hot or BBQ Wings, and 1L Chilled Soft Drink — built for two.',
    variantHeading: 'Choose Wings Flavor',
    addonGroup: 'savory',
    variants: [
      { label: 'With 6 Hot Wings', price: 1099 },
      { label: 'With 6 BBQ Wings', price: 1099 }
    ]
  },
  {
    id: 'combo-paris-brew',
    name: 'Paris Stack & Brew',
    category: 'combos',
    isCombo: true,
    tag: 'Save Rs. 99',
    tagType: 'save',
    image: 'assets/images/hero-feast.jpg',
    oldPrice: 1098,
    description: 'Our signature flaky croissant Paris Stack Burger paired with a hot café coffee or Belgian Hot Chocolate.',
    variantHeading: 'Choose Your Drink',
    addonGroup: 'savory',
    variants: [
      { label: 'With Hot Coffee (Latte)', price: 999 },
      { label: 'With Belgian Hot Chocolate', price: 999 }
    ]
  },

  /* -------------------- GOURMET BURGERS (8 items) -------------------- */
  {
    id: 'beef-smash',
    name: 'Beef Smash Burger',
    category: 'burgers',
    tag: 'Best Seller',
    tagType: 'hot',
    image: 'assets/images/burger-smash.jpg',
    description: 'Single smashed beef patty, melted cheese, caramelized onions, jalapeños, crisp lettuce & special house sauce.',
    variantHeading: 'Choose Size',
    addonGroup: 'savory',
    variants: [
      { label: 'Single Patty', price: 549 },
      { label: 'Double Smash', price: 749 },
      { label: 'Meal (+Fries & Drink)', price: 699 }
    ]
  },
  {
    id: 'paris-stack',
    name: 'Paris Stack Burger',
    category: 'burgers',
    tag: 'Signature',
    tagType: 'dark',
    image: 'assets/images/burger-paris-stack.png',
    description: 'Flame-grilled beef patty served in a flaky butter croissant, sunny-side-up egg, melted cheese, iceberg lettuce & smoky BBQ mayo.',
    variantHeading: 'Choose Serving',
    addonGroup: 'savory',
    variants: [
      { label: 'Croissant Burger', price: 849 },
      { label: 'Meal (+Fries & Drink)', price: 999 }
    ]
  },
  {
    id: 'chefs-special',
    name: "Chef's Special Burger",
    category: 'burgers',
    tag: 'Popular',
    tagType: 'hot',
    image: 'assets/images/burger-chefs-special.jpg',
    description: 'Double or triple beef patties, double cheese, sunny-side-up egg, shredded vegetables, crisp lettuce & special butter sauce.',
    variantHeading: 'Choose Patties',
    addonGroup: 'savory',
    variants: [
      { label: 'Double Patty', price: 799 },
      { label: 'Triple Patty', price: 999 }
    ]
  },
  {
    id: 'mexican-spicy',
    name: 'Mexican Spicy Burger',
    category: 'burgers',
    tag: 'Spicy',
    tagType: 'hot',
    image: 'assets/images/burger-mexican.jpg',
    description: 'Double Mexican-style beef patties, melted cheese, crispy onion rings, jalapeños, lettuce & house special spicy sauce.',
    variantHeading: 'Choose Serving',
    addonGroup: 'savory',
    variants: [
      { label: 'Double Beef', price: 649 },
      { label: 'Meal (+Fries & Drink)', price: 799 }
    ]
  },
  {
    id: 'mighty-zingster',
    name: 'Mighty Zingster Burger',
    category: 'burgers',
    image: 'assets/images/burger-zingster.jpg',
    description: 'Double crispy zinger fillets, melty cheese slice, fresh iceberg lettuce & signature creamy sauce.',
    variantHeading: 'Choose Serving',
    addonGroup: 'savory',
    variants: [
      { label: 'Double Crispy', price: 549 },
      { label: 'Meal (+Fries & Drink)', price: 699 }
    ]
  },
  {
    id: 'smoky-blaze',
    name: 'Smoky Blaze Burger',
    category: 'burgers',
    image: 'assets/images/burger-smoky-blaze.jpg',
    description: 'Smoky grilled chicken fillet, melted cheese, golden onion rings, iceberg lettuce & tangy yellow sauce.',
    variantHeading: 'Choose Serving',
    addonGroup: 'savory',
    variants: [
      { label: 'Classic', price: 499 },
      { label: 'Meal (+Fries & Drink)', price: 649 }
    ]
  },
  {
    id: 'zingster-burger',
    name: 'Zingster Burger',
    category: 'burgers',
    image: 'assets/images/burger-zingster-single.jpg',
    description: 'Crispy golden chicken thigh fillet, fresh iceberg lettuce, spicy cocktail sauce & roasted garlic mayo.',
    variantHeading: 'Choose Option',
    addonGroup: 'savory',
    variants: [
      { label: 'Classic', price: 349 },
      { label: 'With Cheese Slice', price: 399 }
    ]
  },
  {
    id: 'prime-patty',
    name: 'Prime Patty Burger',
    category: 'burgers',
    image: 'assets/images/burger-prime-patty.jpg',
    description: 'Crispy seasoned chicken patty, fresh lettuce & creamy mayo on a soft toasted bun.',
    addonGroup: 'savory',
    variants: [{ label: 'Classic', price: 319 }]
  },

  /* -------------------- SHAWARMAS & WRAPS (3 items) -------------------- */
  {
    id: 'classic-shawarma',
    name: 'Chicken Shawarma',
    category: 'shawarmas',
    image: 'assets/images/shawarma-classic.jpg',
    description: 'Grilled spiced chicken strips, fresh salad, crunchy pickles & creamy garlic mayo in warm pita bread.',
    variantHeading: 'Choose Option',
    addonGroup: 'savory',
    variants: [
      { label: 'Classic Pita', price: 299 },
      { label: 'Cheese Shawarma', price: 369 }
    ]
  },
  {
    id: 'zingster-wrap',
    name: 'Zingster Wrap',
    category: 'shawarmas',
    image: 'assets/images/shawarma-zingster-wrap.jpg',
    description: 'Crispy fried chicken, fresh iceberg lettuce, spicy cocktail sauce & garlic mayo in toasted flatbread.',
    variantHeading: 'Choose Option',
    addonGroup: 'savory',
    variants: [
      { label: 'Regular Wrap', price: 399 },
      { label: 'Cheese Loaded', price: 469 }
    ]
  },
  {
    id: 'laffa-wrap',
    name: 'Laffa Loaded Wrap',
    category: 'shawarmas',
    tag: 'Fan Favorite',
    tagType: 'hot',
    image: 'assets/images/shawarma-laffa.jpg',
    description: 'Laffa chicken, melted cheese, golden fries, mixed cabbage, iceberg lettuce, spicy sauce & garlic sauce.',
    variantHeading: 'Choose Option',
    addonGroup: 'savory',
    variants: [
      { label: 'Full Laffa Wrap', price: 749 },
      { label: 'With Extra Garlic Dip', price: 799 }
    ]
  },

  /* -------------------- ARTISAN PASTAS (4 items) -------------------- */
  {
    id: 'chicken-alfredo',
    name: 'Creamy Chicken Alfredo',
    category: 'pastas',
    tag: 'Popular',
    tagType: 'dark',
    image: 'assets/images/pasta-alfredo.jpg',
    description: 'Silky fettuccine in velvety parmesan cream sauce topped with char-grilled herb chicken & fresh parsley.',
    variantHeading: 'Choose Size',
    addonGroup: 'minimal',
    variants: [
      { label: 'Regular Bowl', price: 649 },
      { label: 'Sharing Bowl', price: 949 }
    ]
  },
  {
    id: 'cajun-penne',
    name: 'Smoky Cajun Penne',
    category: 'pastas',
    tag: 'Spicy',
    tagType: 'hot',
    image: 'assets/images/pasta-cajun.jpg',
    description: 'Al dente penne tossed in smoky spiced tomato-cream Cajun glaze, grilled chicken strips & parmesan.',
    variantHeading: 'Spice Level',
    addonGroup: 'minimal',
    variants: [
      { label: 'Medium Spice', price: 699 },
      { label: 'Extra Fiery', price: 699 }
    ]
  },
  {
    id: 'baked-mac-grill',
    name: 'Baked Cheesy Grill Mac',
    category: 'pastas',
    tag: 'New',
    tagType: 'save',
    image: 'assets/images/pasta-mac-cheese.jpg',
    description: 'Bubbling three-cheese macaroni baked golden with smoky diced grilled chicken, jalapeños & herb crumbs.',
    addonGroup: 'minimal',
    variants: [{ label: 'Baked Dish', price: 749 }]
  },
  {
    id: 'arrabbiata-penne',
    name: 'Garlic Arrabbiata Penne',
    category: 'pastas',
    image: 'assets/images/pasta-arrabbiata.jpg',
    description: 'Slow-simmered crushed tomato, roasted garlic & chili herb sauce tossed with penne & grilled chicken.',
    addonGroup: 'minimal',
    variants: [{ label: 'Regular Bowl', price: 549 }]
  },

  /* -------------------- CRISPY CORNER (4 items) -------------------- */
  {
    id: 'crispy-wings',
    name: 'Hot & BBQ Wings',
    category: 'crispy',
    tag: 'Popular',
    tagType: 'hot',
    image: 'assets/images/crispy-wings.jpg',
    description: 'Golden crispy chicken wings tossed in your choice of fiery Hot sauce or smoky BBQ glaze with garlic dip.',
    variantHeading: 'Choose Flavor & Size',
    addonGroup: 'minimal',
    variants: [
      { label: 'Hot Wings (6 Pcs)', price: 399 },
      { label: 'Hot Wings (12 Pcs)', price: 749 },
      { label: 'BBQ Wings (6 Pcs)', price: 399 },
      { label: 'BBQ Wings (12 Pcs)', price: 749 }
    ]
  },
  {
    id: 'zing-shot',
    name: 'Zing Shots (12 Pcs)',
    category: 'crispy',
    image: 'assets/images/zing-shots.jpg',
    description: 'Twelve crispy spicy bite-sized chicken poppers served hot with creamy cocktail dipping sauce.',
    addonGroup: 'minimal',
    variants: [{ label: '12 Pieces', price: 399 }]
  },
  {
    id: 'nuggy-pops',
    name: 'Nuggy Pops',
    category: 'crispy',
    image: 'assets/images/zing-shots.jpg',
    description: 'Tender seasoned chicken nuggets coated in golden crunchy breading — crisp outside, juicy inside.',
    addonGroup: 'minimal',
    variants: [{ label: 'Standard Box', price: 349 }]
  },
  {
    id: 'crunchy-piece',
    name: 'Crunchy Chicken Piece',
    category: 'crispy',
    image: 'assets/images/crunchy-chicken.jpg',
    description: 'Signature hand-breaded golden fried broast chicken piece seasoned with house spices.',
    variantHeading: 'Choose Quantity',
    addonGroup: 'minimal',
    variants: [
      { label: '1 Piece', price: 249 },
      { label: '2 Pieces', price: 479 }
    ]
  },

  /* -------------------- COFFEE & BEVERAGES (4 items) -------------------- */
  {
    id: 'signature-coffee',
    name: 'Signature Coffee',
    category: 'coffee',
    tag: 'Best Seller',
    tagType: 'dark',
    image: 'assets/images/coffee-signature.jpg',
    description: 'Freshly ground house-roast espresso poured silky smooth — Latte, Cappuccino, or Choco-Cream.',
    variantHeading: 'Choose Brew',
    addonGroup: 'coffee',
    variants: [
      { label: 'Latte', price: 249 },
      { label: 'Cappuccino', price: 249 },
      { label: 'Choco-Cream', price: 249 },
      { label: 'Iced Caramel Latte', price: 320 }
    ]
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    category: 'coffee',
    image: 'assets/images/hot-chocolate.jpg',
    description: 'Rich slow-whisked Belgian cocoa blended with velvety steamed milk and fine cocoa dusting.',
    addonGroup: 'coffee',
    variants: [{ label: 'Hot Mug', price: 249 }]
  },
  {
    id: 'chicken-corn-soup',
    name: 'Chicken Corn Soup',
    category: 'coffee',
    image: 'assets/images/corn-soup.jpg',
    description: 'Steaming savory bowl of shredded chicken, sweet golden corn, egg ribbons & cracked black pepper.',
    variants: [{ label: 'Regular Bowl', price: 200 }]
  },
  {
    id: 'chilled-drinks',
    name: 'Soft Drinks & Water',
    category: 'coffee',
    image: 'assets/images/chilled-drinks.jpg',
    description: 'Ice-cold soft drinks and chilled mineral water bottles in Regular, 0.5L, 1L & 1.5L sizes.',
    variantHeading: 'Choose Size',
    variants: [
      { label: 'Soft Drink (Regular)', price: 80 },
      { label: 'Soft Drink (0.5L)', price: 110 },
      { label: 'Soft Drink (1L)', price: 160 },
      { label: 'Soft Drink (1.5L)', price: 200 },
      { label: 'Water (Regular)', price: 50 },
      { label: 'Water (0.5L)', price: 100 }
    ]
  }
];

window.ASH_UPSELL_IDS = ['signature-coffee', 'crunchy-piece', 'hot-chocolate', 'chilled-drinks'];
