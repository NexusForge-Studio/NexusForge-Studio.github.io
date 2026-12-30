/* =====================================================
   NexusForge Studio — Product catalogue
   This is the single source of truth for the storefront.
   Add a product here and it appears everywhere.

   Product Template:
   {
      slug: "",
      title: "",
      category: "",
      price: ,
      compareAt: ,
      rating: ,
      reviewCount: ,
      stock: ,
      featured: ,
      badge: "",
      short: "",
      description: [
        "",
        "",
      ],
      options: [
        colour([
          { label: "", value: "", price:  },
          { label: "", value: "", price:  },
        ]),
        size([
          { label: "", value: "", price:  },
          { label: "", value: "", price:  },
        ]),
      ],
      soldOut: [["", ""]],
      images: [
        { src: "", alt: "" },
        { src: "", alt: "" },
        { src: "", alt: "" },
      ],
      highlights: [
        "",
        "",
        "",
        "",
      ],
      specs: [
        ["", ""],
        ["", ""],
        ["", ""],
        ["", ""],
        ["", ""],
      ],
      care: "",
      related: ["", "", ""],
      reviews: [
        {
          name: "",
          rating: ,
          date: "",
          title: "",
          body: "",
        },
        {
          name: "",
          rating: ,
          date: "",
          title: "",
          body: "",
        },
      ],
    },
   ===================================================== */

(function () {
  "use strict";

  const COLOR_INK = { label: "Ink", hex: "#12140F" };
  const COLOR_BONE = { label: "Bone", hex: "#ECE7DD" };
  const COLOR_TERRA = { label: "Terracotta", hex: "#BD6B4B" };
  const COLOR_SAGE = { label: "Sage", hex: "#A9B79A" };
  const COLOR_LIME = { label: "Lime", hex: "#D8FF4F" };
  const COLOR_RED = { label: "Red", hex: "#FD2F2F"};
  const COLOR_BLUE = { label: "Blue", hex: "#2fd4fd"};
  const COLOR_GREEN = { label: "Green", hex: "#5ffd2f"};
  const COLOR_PURPLE = { label: "Purple", hex: "#bc2ffd"};
  const COLOR_PINK = { label: "Pink", hex: "#ff80ff" };
  const COLOR_BIEGE = { label: "Biege", hex: "#ECE7DD" };
  const COLOR_BLACK = { label: "Black", hex: "#000000" };
  const COLOR_WHITE = { label: "White", hex: "#FFFFFF" };
  const COLOR_GREY = { label: "Grey", hex: "#A0A0A0" };

  const colour = (values) => ({
    name: "Colour",
    type: "swatch",
    values,
  });

  const size = (values) => ({
    name: "Size",
    type: "pill",
    values,
  });

  const finish = (values) => ({
    name: "Finish",
    type: "pill",
    values,
  });

  window.PRODUCTS = [
    {
      slug: "hexa-planter",
      title: "Hexa Planter",
      category: "Home",
      price: 34,
      compareAt: 39,
      rating: 4.9,
      reviewCount: 128,
      stock: 14,
      featured: false,
      badge: "Best seller",
      short: "A faceted, self-watering planter that keeps herbs happy and windowsills tidy.",
      description: [
        "The Hexa Planter is built from six tapered faces that catch the light differently through the day. It prints as a single piece with a hidden reservoir, so your herbs drink from below and the top soil stays dry.",
        "We print each one in matte PLA+ at 0.2 mm layers, then hand-check the rim and base before it leaves the farm. It is designed to live on a kitchen sill, a desk corner or a shelf that needs a little green.",
      ],
      options: [
        colour([
          { ...COLOR_TERRA, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_SAGE, price: 0 },
          { ...COLOR_INK, price: 2 },
          { ...COLOR_LIME, price: 2 },
        ]),
        size([
          { label: "Small · 12 cm", value: "small", price: 0 },
          { label: "Medium · 16 cm", value: "medium", price: 6 },
          { label: "Large · 20 cm", value: "large", price: 12 },
        ]),
      ],
      soldOut: [
        ["Ink", "Small"],
        ["Lime", "Large"],
      ],
      images: [
        { src: "assets/img/planter-hexa.svg", alt: "Terracotta Hexa Planter with a trailing plant" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/detail-packaging.svg", alt: "NexusForge Studio kraft packaging" },
      ],
      highlights: [
        "Hidden water reservoir holds 180 ml",
        "Drainage grate printed into the base",
        "Matte, fingerprint-resistant surface",
        "Fits a 9 cm nursery pot",
      ],
      specs: [
        ["Material", "PLA+ (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "310 g"],
        ["Reservoir", "180 ml"],
      ],
      care: "Wipe with a damp cloth. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["ripple-vase", "dune-hooks", "moon-lamp"],
      reviews: [
        {
          name: "Marta K.",
          rating: 5,
          date: "March 2026",
          title: "Basil has never looked better",
          body: "The reservoir actually works. I fill it once a week and the soil stays evenly damp. The terracotta colour is warmer in person.",
        },
        {
          name: "Jonas B.",
          rating: 5,
          date: "February 2026",
          title: "Perfectly finished",
          body: "No stringing, no rough edges. You can see the layer lines but they feel intentional. Packed really well too.",
        },
      ],
    },
    {
      slug: "ripple-vase",
      title: "Ripple Vase",
      category: "Home",
      price: 42,
      compareAt: null,
      rating: 4.8,
      reviewCount: 86,
      stock: 9,
      featured: false,
      badge: "New",
      short: "One continuous spiral, printed tall and thin. Holds dried stems and single branches.",
      description: [
        "Printed in spiral vase mode, the Ripple Vase is a single unbroken wall with a soft, rippled silhouette. It is light enough to move with one hand and sturdy enough for a full arm of eucalyptus.",
        "Because every vase is one continuous line of plastic, no two pieces have exactly the same shimmer. The sage and bone versions show the ripples most clearly; ink reads almost sculptural.",
      ],
      options: [
        colour([
          { ...COLOR_SAGE, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_TERRA, price: 0 },
          { ...COLOR_INK, price: 2 },
        ]),
        size([
          { label: "Slim · 22 cm", value: "slim", price: 0 },
          { label: "Tall · 28 cm", value: "tall", price: 8 },
        ]),
      ],
      soldOut: [
        ["Bone", "Tall"],
      ],
      images: [
        { src: "assets/img/vase-ripple.svg", alt: "Sage Ripple Vase with a single stem" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/detail-packaging.svg", alt: "NexusForge Studio kraft packaging" },
      ],
      highlights: [
        "Printed in one continuous spiral",
        "Watertight inner coating",
        "Weighs just 240 g",
        "Ships in a moulded pulp insert",
      ],
      specs: [
        ["Material", "PLA+ (plant-based)"],
        ["Layer height", "0.6 mm"],
        ["Wall", "1.2 mm spiral"],
        ["Weight", "240 g"],
        ["Opening", "38 mm"],
      ],
      care: "Rinse with cool water. For fresh flowers, use the supplied glass insert to keep the print dry.",
      related: ["hexa-planter", "moon-lamp", "arc-shelf"],
      reviews: [
        {
          name: "Elena R.",
          rating: 5,
          date: "April 2026",
          title: "Looks like ceramic",
          body: "Guests always pick it up to check. The spiral seam is barely visible and the sage is a beautiful muted green.",
        },
        {
          name: "Tom H.",
          rating: 4,
          date: "January 2026",
          title: "Lovely, slightly light",
          body: "Great for dried flowers. I would not trust it with a heavy bouquet, but that is what the glass insert is for.",
        },
      ],
    },
    {
      slug: "arc-shelf",
      title: "Arc Desk Shelf",
      category: "Desk",
      price: 58,
      compareAt: 66,
      rating: 4.9,
      reviewCount: 64,
      stock: 7,
      featured: false,
      badge: "Studio pick",
      short: "A riser that tucks under your monitor and lifts the keyboard to a cleaner line.",
      description: [
        "The Arc Desk Shelf is a 60 cm monitor riser with arched legs and a slim top. It clears space underneath for a keyboard or a notebook, and puts your screen at a more comfortable height without a bulky stand.",
        "The top is printed in two pieces and joined with a hidden dovetail, so it stays flat across the full span. Rubber feet come pre-fitted and spare pads are in the box.",
      ],
      options: [
        colour([
          { ...COLOR_INK, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_SAGE, price: 4 },
        ]),
        finish([
          { label: "Matte", value: "matte", price: 0 },
          { label: "Satin", value: "satin", price: 5 },
        ]),
      ],
      soldOut: [
        ["Bone", "Satin"],
        ["Sage", "Satin"],
      ],
      images: [
        { src: "assets/img/shelf-arc.svg", alt: "Ink Arc Desk Shelf with a keyboard underneath" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/workshop.svg", alt: "NexusForge Studio print farm" },
      ],
      highlights: [
        "60 cm span fits a 27-inch display",
        "Hidden dovetail join, no visible seam",
        "Pre-fitted rubber feet",
        "Cable gap along the back edge",
      ],
      specs: [
        ["Material", "PLA+ (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Load", "Up to 12 kg"],
        ["Weight", "1.4 kg"],
        ["Clearance", "9.5 cm"],
      ],
      care: "Dust with a dry cloth. Keep out of direct sunlight for long periods to avoid colour fade.",
      related: ["tidy-clips", "controller-dock", "hexa-planter"],
      reviews: [
        {
          name: "Priya S.",
          rating: 5,
          date: "March 2026",
          title: "Finally a riser that looks grown up",
          body: "The arch legs make it feel like furniture rather than office gear. My keyboard slides under with room to spare.",
        },
        {
          name: "Lukas M.",
          rating: 5,
          date: "February 2026",
          title: "Solid and flat",
          body: "I was worried a printed shelf would sag. Two months with a 27-inch monitor and it is still dead flat.",
        },
      ],
    },
    {
      slug: "tidy-clips",
      title: "Tidy Cable Clips",
      category: "Desk",
      price: 12,
      compareAt: null,
      rating: 4.7,
      reviewCount: 212,
      stock: 40,
      featured: false,
      badge: "6-pack",
      short: "Six springy TPU clips that hold cables where you want them, without adhesive residue.",
      description: [
        "A small thing that fixes a daily annoyance. Each Tidy Clip flexes open to grip cables from 3 to 7 mm and clamps onto a desk edge with a low-tack adhesive pad.",
        "The pack includes six clips in a single colour, plus two spare adhesive pads. They are printed in TPU so they grip without scratching, and they peel off cleanly when you move things around.",
      ],
      options: [
        colour([
          { ...COLOR_INK, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_TERRA, price: 0 },
          { ...COLOR_LIME, price: 2 },
        ]),
      ],
      soldOut: [],
      images: [
        { src: "assets/img/cable-clips.svg", alt: "Six black Tidy Cable Clips holding lime cables" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/detail-packaging.svg", alt: "NexusForge Studio kraft packaging" },
      ],
      highlights: [
        "6 clips + 2 spare adhesive pads",
        "Fits cables from 3–7 mm",
        "Flexible TPU, no sharp edges",
        "Peels off without residue",
      ],
      specs: [
        ["Material", "TPU (flexible)"],
        ["Layer height", "0.16 mm"],
        ["Clip size", "28 × 16 × 14 mm"],
        ["Pack", "6 clips"],
        ["Adhesive", "3M low-tack"],
      ],
      care: "Wipe with water. Replace the adhesive pad if you move the clip to a new surface.",
      related: ["arc-shelf", "controller-dock", "dune-hooks"],
      reviews: [
        {
          name: "Ana P.",
          rating: 5,
          date: "May 2026",
          title: "Small purchase, big difference",
          body: "My desk cables finally stay behind the monitor instead of sliding onto the floor. The lime clips are a fun detail.",
        },
        {
          name: "Derek W.",
          rating: 4,
          date: "April 2026",
          title: "Does the job",
          body: "Grippy and well printed. The adhesive is gentle, which is what I wanted for a rental desk.",
        },
      ],
    },
    {
      slug: "controller-dock",
      title: "Controller Dock",
      category: "Gaming",
      price: 36,
      compareAt: null,
      rating: 4.8,
      reviewCount: 94,
      stock: 11,
      featured: false,
      badge: "Universal",
      short: "A weighted cradle that stands your controller upright and keeps the charging port in reach.",
      description: [
        "The Controller Dock holds PS5, Xbox and Switch Pro controllers at a slight lean, with a cut-out at the base so the charging cable can stay plugged in. The wide, weighted foot keeps it from tipping when you drop the controller in.",
        "The cradle arms are lined with a soft printed lip so nothing gets scuffed. A small hook on the back takes a headset or a spare cable.",
      ],
      options: [
        colour([
          { ...COLOR_INK, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_TERRA, price: 3 },
        ]),
        finish([
          { label: "Matte", value: "matte", price: 0 },
          { label: "Satin", value: "satin", price: 4 },
        ]),
      ],
      soldOut: [
        ["Bone", "Satin"],
        ["Terracotta", "Satin"],
      ],
      images: [
        { src: "assets/img/controller-dock.svg", alt: "Controller Dock with a dark controller seated upright" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/workshop.svg", alt: "NexusForge Studio print farm" },
      ],
      highlights: [
        "Fits PS5, Xbox and Switch Pro",
        "Cable channel keeps charging connected",
        "Weighted non-slip base",
        "Rear hook for a headset",
      ],
      specs: [
        ["Material", "PLA+ (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Footprint", "16 × 12 cm"],
        ["Weight", "420 g"],
        ["Base", "Silicone pads"],
      ],
      care: "Wipe with a dry cloth. Avoid leaving it in a hot car — PLA softens in strong heat.",
      related: ["tidy-clips", "arc-shelf", "moon-lamp"],
      reviews: [
        {
          name: "Sami L.",
          rating: 5,
          date: "April 2026",
          title: "Fits my Elite controller",
          body: "I have a chunky third-party controller and it still sits nicely. The cable channel is a smart detail.",
        },
        {
          name: "Nina G.",
          rating: 4,
          date: "March 2026",
          title: "Bought two",
          body: "One for the living room, one for the desk. Looks much better than a controller lying on the shelf.",
        },
      ],
    },
    {
      slug: "lowpoly-dragon",
      title: "Low-Poly Wyrm",
      category: "Gifts",
      price: 28,
      compareAt: 34,
      rating: 5,
      reviewCount: 156,
      stock: 6,
      featured: false,
      badge: "Small batch",
      short: "A 150 mm desk dragon with 248 facets, printed solid in a single run.",
      description: [
        "The Wyrm is our take on the classic desk dragon: low-poly, chunky and satisfying to hold. It prints as one solid piece with articulated-looking wings and a curled tail, so there are no glued-on parts to snap off.",
        "Each one is printed in a single colour and then checked by hand. The lime version is the loudest; ink and terracotta read more like a sculpture.",
      ],
      options: [
        colour([
          { ...COLOR_LIME, price: 0 },
          { ...COLOR_INK, price: 0 },
          { ...COLOR_TERRA, price: 0 },
          { ...COLOR_SAGE, price: 0 },
        ]),
        size([
          { label: "Desk · 15 cm", value: "desk", price: 0 },
          { label: "Shelf · 22 cm", value: "shelf", price: 10 },
        ]),
      ],
      soldOut: [
        ["Lime", "Shelf"],
        ["Sage", "Shelf"],
      ],
      images: [
        { src: "assets/img/dragon-lowpoly.svg", alt: "Lime low-poly dragon" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/detail-packaging.svg", alt: "NexusForge Studio kraft packaging" },
      ],
      highlights: [
        "248 individual facets",
        "Prints as one solid piece",
        "Weighted tail keeps it upright",
        "Designed in-house",
      ],
      specs: [
        ["Material", "PLA+ (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Height", "150 mm"],
        ["Weight", "260 g"],
        ["Infill", "12%"],
      ],
      care: "Dust with a soft brush. Keep away from direct heat.",
      related: ["moon-lamp", "hexa-planter", "controller-dock"],
      reviews: [
        {
          name: "Rafael D.",
          rating: 5,
          date: "May 2026",
          title: "Gift hit",
          body: "Bought it for my brother and immediately ordered a second for myself. The facets catch the light really nicely.",
        },
        {
          name: "Chloe T.",
          rating: 5,
          date: "April 2026",
          title: "Heavy in a good way",
          body: "Feels solid, not hollow or fragile. The packaging was lovely too.",
        },
      ],
    },
    {
      slug: "dune-hooks",
      title: "Dune Wall Hooks",
      category: "Home",
      price: 26,
      compareAt: null,
      rating: 4.8,
      reviewCount: 73,
      stock: 18,
      featured: false,
      badge: "3-pack",
      short: "Sculptural hooks that hold bags and keys without drilling holes if you prefer.",
      description: [
        "Dune hooks are shaped like small dunes: a rounded wall plate and a curved arm deep enough for a tote handle or a bunch of keys. They come as a set of three and can be screwed in or mounted with the included adhesive strips.",
        "The arm is printed thicker than it looks, so it holds a loaded bag without flexing. A small lip at the tip stops straps from sliding off.",
      ],
      options: [
        colour([
          { ...COLOR_TERRA, price: 0 },
          { ...COLOR_BONE, price: 0 },
          { ...COLOR_SAGE, price: 0 },
          { ...COLOR_INK, price: 2 },
        ]),
        finish([
          { label: "Adhesive mount", value: "adhesive", price: 0 },
          { label: "Screw mount", value: "screw", price: 0 },
        ]),
      ],
      soldOut: [
        ["Ink", "Adhesive"],
      ],
      images: [
        { src: "assets/img/hooks-dune.svg", alt: "Three terracotta Dune wall hooks holding a tote and keys" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/workshop.svg", alt: "NexusForge Studio print farm" },
      ],
      highlights: [
        "Set of three hooks",
        "Holds up to 15 kg per hook",
        "Adhesive or screw mounting",
        "Curved arm keeps straps in place",
      ],
      specs: [
        ["Material", "PETG (tough)"],
        ["Layer height", "0.2 mm"],
        ["Load", "15 kg per hook"],
        ["Depth", "62 mm"],
        ["Pack", "3 hooks"],
      ],
      care: "Wipe with a damp cloth. For adhesive mounting, let the strips cure for 24 hours before loading.",
      related: ["hexa-planter", "ripple-vase", "tidy-clips"],
      reviews: [
        {
          name: "Iris V.",
          rating: 5,
          date: "March 2026",
          title: "No drilling, still strong",
          body: "I used the adhesive mounts in a rental and they have held a heavy canvas tote for months.",
        },
        {
          name: "Marco F.",
          rating: 4,
          date: "February 2026",
          title: "Nice shape",
          body: "The terracotta is a bit more pink in person, but the shape is great and they feel very solid.",
        },
      ],
    },
    {
      slug: "moon-lamp",
      title: "Moon Lamp",
      category: "Gifts",
      price: 48,
      compareAt: null,
      rating: 4.9,
      reviewCount: 119,
      stock: 8,
      featured: false,
      badge: "Glows warm",
      short: "A 15 cm lithophane moon on a wooden base. USB-C, dimmable, warm white.",
      description: [
        "The Moon Lamp is printed as a thin lithophane shell, so the surface glows with the moon's texture when the warm LED inside is on. In daylight it reads as a pale, matte sphere — at night it becomes the softest light in the room.",
        "The base is printed in a wood-fibre filament and holds a USB-C dimmer. It comes with a warm white bulb already fitted and a braided cable in the box.",
      ],
      options: [
        colour([
          { label: "Warm white", value: "warm", price: 0 },
          { label: "Amber", value: "amber", price: 3 },
        ]),
        size([
          { label: "15 cm", value: "15", price: 0 },
          { label: "20 cm", value: "20", price: 14 },
        ]),
      ],
      soldOut: [
        ["Amber", "20"],
      ],
      images: [
        { src: "assets/img/moon-lamp.svg", alt: "Glowing Moon Lamp on a wooden base" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/detail-packaging.svg", alt: "NexusForge Studio kraft packaging" },
      ],
      highlights: [
        "Warm white LED, dimmable",
        "USB-C powered with braided cable",
        "Lithophane surface with real moon texture",
        "Wood-fibre base",
      ],
      specs: [
        ["Material", "PLA (lithophane)"],
        ["Layer height", "0.12 mm"],
        ["Diameter", "150 mm"],
        ["Power", "USB-C, 5 V"],
        ["Cable", "1.8 m braided"],
      ],
      care: "Dust with a soft dry cloth only. Do not use water near the base or the LED.",
      related: ["lowpoly-dragon", "ripple-vase", "controller-dock"],
      reviews: [
        {
          name: "Sofia A.",
          rating: 5,
          date: "May 2026",
          title: "The nicest light in the house",
          body: "It is genuinely calming. The texture shows up beautifully when it is dimmed low.",
        },
        {
          name: "Ben C.",
          rating: 5,
          date: "April 2026",
          title: "Better than the photos",
          body: "Feels like a real object, not a novelty. The wood base is a nice touch and the cable is good quality.",
        },
      ],
    },
    {
      slug: "paw-dog-id-tag",
      title: "Paw Dog ID Tag",
      category: "Pets",
      price: 4.99,
      compareAt: 0,
      rating: 5,
      reviewCount: 4,
      stock: 1,
      featured: true,
      badge: "New",
      short: "A beautiful dog ID tag for your companion.",
      description: [
        "A paw shaped dog ID tag in different colors.",
        "3D text on the front with the pet's name and its owner's name and phone number on the back.",
      ],
      options: [
        colour([
          { ...COLOR_RED, price: 0 },
          { ...COLOR_BLUE, price: 0 },
          { ...COLOR_GREEN, price: 0 },
          { ...COLOR_PURPLE, price: 0 },
          { ...COLOR_PINK, price: 0 },
        ]),
      ],
      soldOut: [
        ["Pink"],
      ],
      images: [
        { src: "assets/img/PawDogIDTag_1.jpeg", alt: "Red Paw Dog ID Tag" },
        { src: "assets/img/PawDogIDTag_2.jpeg", alt: "Purple Paw Dog ID Tag" },
        { src: "assets/img/PawDogIDTag_3.jpeg", alt: "Green Paw Dog ID Tag" },
        { src: "assets/img/PawDogIDTag_4.jpeg", alt: "Backside of Paw Dog ID Tag" },
        { src: "assets/img/detail-layers.svg", alt: "Macro view of printed layer lines" },
        { src: "assets/img/workshop.svg", alt: "NexusForge Studio print farm" },
      ],
      highlights: [
        "3 Color Design",
        "5mm Keyring Hole",
        "3D Relief Design",
        "Pet's name on the front, owner's name and phone number on the back",
      ],
      specs: [
        ["Material", "PLA (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "8 g"],
      ],
      care: "Wipe with a damp cloth or wash with water. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["reindeer-antler-bowl", "hexa-planter", "ripple-vase", "tidy-clips"],
      reviews: [
        {
          name: "Rafael D.",
          rating: 5,
          date: "May 2026",
          title: "Gift hit",
          body: "Bought it for my brother and immediately ordered a second for myself. The facets catch the light really nicely.",
        },
        {
          name: "Chloe T.",
          rating: 5,
          date: "April 2026",
          title: "Heavy in a good way",
          body: "Feels solid, not hollow or fragile. The packaging was lovely too.",
        },
        {
          name: "Sami L.",
          rating: 5,
          date: "April 2026",
          title: "Fits my Elite controller",
          body: "I have a chunky third-party controller and it still sits nicely. The cable channel is a smart detail.",
        },
        {
          name: "Nina G.",
          rating: 4,
          date: "March 2026",
          title: "Bought two",
          body: "One for the living room, one for the desk. Looks much better than a controller lying on the shelf.",
        },
      ],
      personalization: [
        { id: "petName", required: true, maxLength: 5 },
        { id: "ownerName", required: true, maxLength: 7 },
        { id: "ownerPhone", required: true, maxLength: 13, type: "tel", autocomplete: "tel", inputMode: "numeric", pattern: "numbers" },
      ],
    },
    {
      slug: "reindeer-antler-bowl",
      title: "Reindeer Antler Bowl",
      category: "Gifts",
      price: 14.99,
      compareAt: null,
      rating: 0,
      reviewCount: null,
      stock: 1,
      featured: true,
      badge: "New",
      short: "A modern holiday candy bowl featuring a clean, sculptural pair of reindeer antlers rising from the back of a smooth, rounded dish.",
      description: [
        "The minimalist silhouette blends festive charm with contemporary design, making it ideal for holding wrapped candies, ornaments, or small seasonal décor.",
        "The antlers add height and visual interest while keeping the overall form print-friendly and sturdy.",
      ],
      options: [
        colour([
          { ...COLOR_BIEGE, price: 0 },
          { ...COLOR_GREEN, price: 0 },
          { ...COLOR_WHITE, price: 0 },
          { ...COLOR_BLACK, price: 0 },
          { ...COLOR_GREY, price: 0 },
        ]),
      ],
      images: [
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-1.JPG", alt: "reindeer-image-1" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-2.JPG", alt: "reindeer-image-2" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-3.JPG", alt: "reindeer-image-3" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-4.JPG", alt: "reindeer-image-4" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-5.JPG", alt: "reindeer-image-5" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-6.JPG", alt: "reindeer-image-6" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-7.JPG", alt: "reindeer-image-7" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-8.JPG", alt: "reindeer-image-8" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-9.JPG", alt: "reindeer-image-9" },
        { src: "assets/img/reindeer-antler-bowl/reindeer-image-10.JPG", alt: "reindeer-image-10" },
      ],
      highlights: [
        "Minimalist silhouette blends festive charm with contemporary design",
        "Ideal for holding wrapped candies, ornaments, or small seasonal décor",
      ],
      specs: [
        ["Material", "PLA (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "8 g"],
      ],
      care: "Wipe with a damp cloth or wash with water. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["paw-dog-id-tag"],
    },
    {
      slug: "elegant-reindeer-figure",
      title: "Elegant Reindeer Figure",
      category: "Home",
      price: 19.99,
      compareAt: null,
      rating: 0,
      reviewCount: null,
      stock: 1,
      featured: true,
      badge: "New",
      short: "An elegant reindeer with an impressive antler and a modern slightly stylized design language.",
      description: [
        "The clean surfaces of the body combine with the natural silhouette of the deer making the model a beautiful decoration for all year round, especially the large widely branched antler creates an eye-catching impressive focal point.",
        "The figure works wonderfully as forest, autumn or winter decoration.",
      ],
      options: [
        colour([
          { ...COLOR_BIEGE, price: 0 },
          { ...COLOR_GREEN, price: 0 },
          { ...COLOR_WHITE, price: 0 },
          { ...COLOR_BLACK, price: 0 },
          { ...COLOR_GREY, price: 0 },
        ]),
      ],
      images: [
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-1.webp?updatedAt=1798501893129&ik-s=a91b86ff416997114c7d3646bb993fed2df8ffa0", alt: "elegant-reindeer-figure-1" },
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-2.webp?updatedAt=1798501893151&ik-s=074a7674e632b85108fb83eb4f013ddc77c1fb7c", alt: "elegant-reindeer-figure-2" },
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-3.webp?updatedAt=1798501893124&ik-s=3d96f0bdfd926a4124f2df0778771619e59cf814", alt: "elegant-reindeer-figure-3" },
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-4.webp?updatedAt=1798501893171&ik-s=0e77f179e052fa809a5c245c0bfdab9e2b016514", alt: "elegant-reindeer-figure-4" },
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-5.webp?updatedAt=1798501893198&ik-s=7b8bcdb64dc39cc7bbb15027f3e8aa44ccba8cb9", alt: "elegant-reindeer-figure-5" },
        { src: "https://ik.imagekit.io/nexusforgestudio/elegant-reindeer-figure/elegant-reindeer-figure-6.webp?updatedAt=1798501893153&ik-s=2229b0adfb52d4e9af56045450b059fc37ee6b27", alt: "elegant-reindeer-figure-6" },
      ],
      highlights: [
        "Perfect for Autumn or Winter season decoration.",
        "Ideal as a gift, decoration, or everyday helper.",
      ],
      specs: [
        ["Material", "PLA (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "65 g"],
      ],
      care: "Wipe with a damp cloth or wash with water. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["reindeer-antler-bowl", "paw-dog-id-tag"],
    },
    {
      slug: "classic-horse-trophy",
      title: "Classic 3D-Printed Horse Trophy on Pedestal (Customizable)",
      category: "Home",
      price: 29.99,
      compareAt: null,
      rating: null,
      reviewCount: null,
      stock: 1,
      featured: false,
      badge: "New",
      short: "A sleek 3D-printed horse head mounted on a stepped pedestal with crisp white raised lettering. Ideal as a bespoke award, corporate gift, or desk centerpiece.",
      description: [
        "Crafted with sculptural lines, this horse trophy captures strength, grace, and noble character. Subtle layer texture from 3D printing gives the silhouette a modern, tactile edge while preserving recognizable contours along the muzzle, mane, and chest.",
        "Resting on a sturdy stepped base, the piece features bold white lettering on the front plaque (customizable), making it easy to personalize for company milestones, partner appreciation, equestrian clubs, or competitions. Its compact footprint lets it sit comfortably on executive desks, bookshelves, or trophy cabinets.\n",
        "Whether presented as a commemorative award or displayed as statement decor, it bridges traditional trophy symbolism with contemporary fabrication.",
      ],
      options: [
,
        colour([
          { ...COLOR_BLACK, price: 0 },
        ]),
      ],
      soldOut: [],
      images: [
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-1.webp?updatedAt=1798656510257&ik-s=33c96a9cf59bf406f3b47e7a56f4b2715516dc7d", alt: "classic-horse-trophy-1" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-2.webp?updatedAt=1798656510372&ik-s=08717861a77b4ba2364e1093c3b3a6b1aa6632ab", alt: "classic-horse-trophy-2" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-3.webp?updatedAt=1798656511601&ik-s=50b54265dbf047fe45768f6e00c9741b706d098b", alt: "classic-horse-trophy-3" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-4.webp?updatedAt=1798656510218&ik-s=5a614ee8a358b037c4ca2e7d09514100787d99e7", alt: "classic-horse-trophy-4" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-5.webp?updatedAt=1798656510063&ik-s=3474899c5d8063d39e0b8ee688269389162bbc8e", alt: "classic-horse-trophy-5" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-6.webp?updatedAt=1798656511465&ik-s=dc5ce0d9428947d45c9125d4a1455ea90d1fb48b", alt: "classic-horse-trophy-6" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-7.webp?updatedAt=1798656511450&ik-s=3b99f94cfbd681af03fd7508a1d725a219784e70", alt: "classic-horse-trophy-7" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-8.webp?updatedAt=1798656511586&ik-s=5fb3c0036a848cfdef2a5def937e125796e3a2a5", alt: "classic-horse-trophy-8" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-9.webp?updatedAt=1798656511486&ik-s=79f5255921ca30986dea88a36efd950eab0ae9b1", alt: "classic-horse-trophy-9" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-horse-statue/classic-horse-statue-10.webp?updatedAt=1798656511788&ik-s=cce69840b1e10a12b68a27dc74467c74c9b14cf1", alt: "classic-horse-trophy-10" },
      ],
      highlights: [
        "Customizable front lettering: Supports personalized company names, recipients, dates, or event titles.",
        "High-contrast presentation: Matte/satin body paired with crisp white raised text for strong readability.",
        "Stable stepped pedestal: Designed to stand securely on desks, shelves, and display ledges.",
        "Versatile gifting & awards: Suitable for corporate recognition, equestrian events, and collector shelves.",
      ],
      specs: [
        ["Material", "PLA (plant-based)"],
        ["Layer height", "0.2 mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "350 g"],
      ],
      care: "Wipe with a damp cloth or wash with water. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["elegant-reindeer-figure"],
      reviews: [],
      personalization: [
        { id: "trophyName", required: true, maxLength: 15, type: "text", autocomplete: "", inputMode: "", pattern: "" },
      ],
    },
    {
      slug: "black-scorpion-figurine",
      title: "3D Printed Black Scorpion Figurine",
      category: "Home",
      price: 29.99,
      compareAt: null,
      rating: null,
      reviewCount: null,
      stock: 1,
      featured: false,
      badge: "New",
      short: "Bring a bold, striking edge to your space with this intricately detailed matte black scorpion figurine. Crafted with realistic textures and a dynamic pose, it makes an unforgettable centerpiece for any desk, shelf, or collection.",
      description: [
        "Capture the fierce beauty of nature with this stunning matte black scorpion figurine. Designed with remarkable attention to detail, every segment of its armored body, curved tail, and menacing pincers is carefully sculpted to mimic the look of a real scorpion in a defensive strike pose. Its sleek, dark finish highlights the subtle textures across its exoskeleton, giving it a dramatic and sophisticated presence from every angle.",
        "Created using high-precision 3D printing, this piece combines modern craftsmanship with lifelike artistry. The layered texture inherent to the printing process adds a unique, organic feel that catches the light subtly, enhancing its rugged and armored appearance. Lightweight yet sturdy, it is easy to position on wooden surfaces, bookshelves, office desks, or display cabinets without worrying about wear or fragility.",
        "Whether you are a collector of wildlife figures, a fan of gothic and edgy decor, or looking for a standout gift for a Scorpio zodiac enthusiast, this figurine is sure to spark conversation. It blends effortlessly into minimalist, industrial, or nature-inspired interiors, offering a touch of wild elegance to your home or workspace.",
      ],
      options: [
,
        colour([
          { ...COLOR_BLACK, price: 0 },
        ]),
      ],
      soldOut: [],
      images: [
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-1.webp?updatedAt=1798656544573&ik-s=919663709101ff0f59b92d7819c98aae7fa69ffd", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-2.webp?updatedAt=1798656544912&ik-s=2b2884f4b3f9d539eaa03e4d1064d997926e65b2", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-3.webp?updatedAt=1798656545132&ik-s=16bed976c5129649afd5b4e877b6e0d8e39fe4df", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-4.webp?updatedAt=1798656545518&ik-s=da0d4b43c7984d11bf8174a126df098028635174", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-5.webp?updatedAt=1798656546104&ik-s=6e726123063e3865488318a36a29f71373760ef2", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-6.webp?updatedAt=1798656546029&ik-s=293a08cd7a046c98d7e70b2931daa103d3af71c5", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-7.webp?updatedAt=1798656546055&ik-s=318f0ab6f0497e28ca1e81dcfde4ee8a7567e520", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-8.webp?updatedAt=1798656546115&ik-s=0b69fdeb42dcf5422fe64d5ed6ca54883dfd03c1", alt: "" },
        { src: "https://ik.imagekit.io/nexusforgestudio/classic-scorpion-figure/classic-scorpion-figure-9.webp?updatedAt=1798656546088&ik-s=4d94c69de052676ddc50628e1b6e1332e7c14c5a", alt: "" },
      ],
      highlights: [
        "Lifelike Design: Intricately sculpted segments, pincers, legs, and a raised stinger tail for a realistic, dynamic look.",
        "Sleek Matte Black Finish: Bold, modern color that fits seamlessly with any room aesthetic or color scheme.",
        "High-Precision 3D Printing: Durable and lightweight construction with rich, organic surface textures.",
        "Versatile Display Piece: Ideal as a desk ornament, bookshelf accent, terrarium-style display, or collector’s item.",
        "Great Gift Idea: A unique and memorable present for Scorpio birthdays, arachnid lovers, and fans of dark or modern decor.",
      ],
      specs: [
        ["Material", "PLA (plant-based)"],
        ["Layer height", "0.2mm"],
        ["Wall count", "3 perimeters"],
        ["Weight", "100g"],
      ],
      care: "Wipe with a damp cloth or wash with water. Do not put it in the dishwasher — heat above 55 °C will soften PLA.",
      related: ["classic-horse-trophy", "elegant-reindeer-figure"],
      reviews: [],
    }
  ];

  /* Derived helpers -------------------------------------- */

  window.PRODUCT_MAP = window.PRODUCTS.reduce((map, product) => {
    map[product.slug] = product;
    return map;
  }, {});

  window.CATEGORIES = ["All", ...Array.from(new Set(window.PRODUCTS.map((p) => p.category)))];
})();
