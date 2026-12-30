import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'sk-cleaner-150',
    serialNumber: 'FLAGSHIP NO. 01 / CARE',
    name: 'The Shoe Kicks Foaming Shoe Cleaner (150ml)',
    tagline: 'Deep Self-Foaming Cleaning Solution for Suede, Leather & Sneakers',
    category: 'shoe-care',
    price: 7.17,
    compareAtPrice: 10.76,
    rating: 4.99,
    reviewsCount: 342,
    description: 'The official The Shoe Kicks self-foaming deep cleaner formulated in Camp, Pune. Engineered specifically for all footwear materials: suede, nubuck, patent leather, synthetics, and canvas. Instant dense self-foaming solution lifts road dirt, grease, and oxidation without water soaking, preserving delicate leather oils and Goodyear welt longevity.',
    notes: {
      head: 'Active Self-Foaming Surfactant Complex (No water required)',
      heart: 'pH-Neutral Leather-Safe Cleansers (Safe for Suede & Nubuck)',
      base: 'Anti-Residue Fast-Drying Lift Formulation'
    },
    craftDetails: {
      upper: '150 ML Ergonomic Cylinder with High-Pressure Foaming Pump',
      lining: 'Non-Toxic, Biodegradable Water-Free Formula',
      sole: 'Certified Suede, Nubuck, Leather, Patent & Canvas Safe',
      construction: 'Self-Foaming Instant Aeration Chamber',
      origin: 'Formulated for The Shoe Kicks Atelier, Camp, Pune',
      craftHours: 1
    },
    features: [
      'Instant self-foaming pump — creates dense, airy cleaning foam on contact without water basin dilution',
      'Gentle & safe across all footwear materials: full-grain leather, suede, nubuck, canvas, knit, and rubber midsoles',
      'Tested and recommended by master cobblers at The Shoe Kicks Camp Pune salon',
      'Directions: 1. Remove laces. 2. Apply foam. 3. Brush in gentle circular motion. 4. Wipe dry with microfiber cloth',
      'Direct Pune atelier concierge support & refill inquiries: +91 73500 51590 (Instagram @shoekickss7)'
    ],
    colors: [
      { name: '150ml Solo Bottle', hex: '#111116', material: 'Foam Cleaner (150ml)', finish: 'Signature Pump Dispenser' },
      { name: 'Care Kit (Bottle + Brush + Cloth)', hex: '#d4af37', material: 'Full Atelier Care Set', finish: 'Cleaner + Horsehair Brush + Cloth' }
    ],
    sizes: [150],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/cleaner/cleaner-luxury-gradient.webp',
      profile: '/images/cleaner/cleaner-colorblock-pop.webp',
      top: '/images/cleaner/cleaner-studio-hero.webp',
      sole: '/images/cleaner/cleaner-action-foam.webp',
      detail: '/images/cleaner/cleaner-lifestyle-kit.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-oxford-01',
    serialNumber: 'NO. 02 / OXFORD',
    name: 'The Imperial Obsidian Oxford',
    tagline: 'The Pinnacle of Formal Bespoke Elegance',
    category: 'oxfords',
    price: 119.75,
    compareAtPrice: 149.69,
    rating: 4.98,
    reviewsCount: 142,
    description: 'Sculpted from unbroken single-piece French boxcalf from Tannery D’Annonay. Features a hand-beveled fiddleback waist, mirror-polished cap-toe, and channel-stitched oak-bark tanned leather soles with recessed brass toe-plates.',
    notes: {
      head: 'French Boxcalf Tannery D’Annonay (1.4mm)',
      heart: '5mm Granulated Portuguese Virgin Cork Bed',
      base: 'J. & F.J. Baker Oak-Bark Pit-Tanned Sole'
    },
    craftDetails: {
      upper: 'Full-Grain French Boxcalf Leather (1.4mm)',
      lining: 'Natural Vegetable-Tanned Drum-Dyed Calfskin',
      sole: 'J. & F.J. Baker Oak-Bark Tanned Leather Sole',
      construction: '360° Hand-Welted Goodyear Construction',
      origin: 'Bespoke Atelier, Marche, Italy',
      craftHours: 42
    },
    features: [
      'Mirror-glazed toe cap burnished with champagne and organic beeswax',
      'Hand-carved fiddleback bevelled waist for supreme arch contouring',
      'Solid brass toe-taps flush-mounted with hand-peened screws',
      'Includes pair of cedar lasting shoe trees and bespoke travel dust bags'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#0a0a0c', material: 'French Boxcalf', finish: 'High Glaze Mirror' },
      { name: 'Tuscan Cognac', hex: '#633917', material: 'Hand-Patinated Calf', finish: 'Antique Sunburst' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/aesthetic-oxford-noir.webp',
      profile: '/images/shoes/aesthetic-oxford-noir.webp',
      top: '/images/shoes/aesthetic-oxford-noir.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-oxford-cognac.webp'
    },
    badge: 'MASTERPIECE',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-oxford-02',
    serialNumber: 'NO. 02 / PATINA',
    name: 'The Tuscan Patina Oxford',
    tagline: 'Artisanal Hand-Burnished Cap-Toe',
    category: 'oxfords',
    price: 107.77,
    compareAtPrice: 131.72,
    rating: 4.94,
    reviewsCount: 88,
    description: 'Each pair undergoes a 7-stage hand-patination process using organic alcohol and mineral pigments in our Florence workshop. Subtle gradient hues transition seamlessly from rich amber to deep espresso at the chiseled toe.',
    notes: {
      head: 'Florence Hand-Dyed Crust Boxcalf',
      heart: 'Orthopedic Tempered Steel Arch Shank',
      base: 'Closed-Channel Double Leather Welted Sole'
    },
    craftDetails: {
      upper: 'Crust Calfskin Hand-Patinated in Florence',
      lining: 'Butter-Soft Italian Vachetta',
      sole: 'Double Oak-Bark Tanned Leather with Rubber Inlay',
      construction: 'Goodyear Welted with Closed-Channel Stitching',
      origin: 'Florence Atelier, Italy',
      craftHours: 36
    },
    features: [
      '7-stage hand-dyed patina unique to every single customer',
      'Closed-channel bottom stitching protected from ground abrasions',
      'Orthopedic arch-supporting tempered steel shank',
      'Waxed braided cotton laces with solid brass aglets'
    ],
    colors: [
      { name: 'Tuscan Cognac', hex: '#6b3d1b', material: 'Patinated Crust Leather', finish: 'Ombré Patina' },
      { name: 'Burgundy Cordovan', hex: '#4a1525', material: 'Bespoke Patina', finish: 'Deep Wine Glaze' }
    ],
    sizes: [7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/shoes/aesthetic-oxford-cognac.webp',
      profile: '/images/shoes/aesthetic-oxford-cognac.webp',
      top: '/images/shoes/aesthetic-oxford-cognac.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-oxford-noir.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-chelsea-01',
    serialNumber: 'NO. 03 / CHELSEA',
    name: 'The Sovereign Chelsea Boot',
    tagline: 'Architectural Seamless Silhouette',
    category: 'chelsea-boots',
    price: 95.8,
    compareAtPrice: 119.75,
    rating: 4.96,
    reviewsCount: 119,
    description: 'Cut from an unbroken whole piece of French calfskin to eliminate side seams. Features a chiseled almond toe, reinforced elastic side gussets woven in England, and a seamless stacked leather Cuban heel.',
    notes: {
      head: 'Seamless Single-Piece French Boxcalf',
      heart: 'English Woven High-Tension Gore Panels',
      base: 'Stacked Leather Heel with Vibram Inlay'
    },
    craftDetails: {
      upper: 'Seamless Single-Piece Italian Boxcalf',
      lining: 'Breathable Glove-Tanned Calfskin',
      sole: 'Stacked Leather with Vibram Rubber Forepart',
      construction: 'Hand-Stitched Blake-Rapid Welt',
      origin: 'Civitanova Marche, Italy',
      craftHours: 32
    },
    features: [
      'Seamless wholecut upper design for sleek pant drape',
      'Heavy-duty English woven elasticated gore panels',
      'Solid brass interior pull tabs for effortless slip-on',
      'Natural cork filler molds naturally to foot contours'
    ],
    colors: [
      { name: 'Obsidian Noir', hex: '#0d0d0f', material: 'Smooth Vitello Calf', finish: 'Satin Luster' },
      { name: 'Espresso Suede', hex: '#3d2b1f', material: 'Weatherproof Suede', finish: 'Velvet Nap' }
    ],
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/aesthetic-chelsea-noir.webp',
      profile: '/images/shoes/aesthetic-chelsea-noir.webp',
      top: '/images/shoes/aesthetic-chelsea-noir.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-chelsea-suede.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-zipboot-01',
    serialNumber: 'NO. 04 / SIDE-ZIP BOOT',
    name: 'The Sahara Suede Side-Zip Boot',
    tagline: 'Sculpted Camel Suede with Brushed Brass Zipper',
    category: 'chelsea-boots',
    price: 101.78,
    compareAtPrice: 125.74,
    rating: 4.97,
    reviewsCount: 68,
    description: 'Sleek almond-toe ankle boot crafted from velvety sand-camel Italian reverse suede. Finished with an antique brushed brass lateral zipper, tonal suede heel pull tab, rich tan glove-leather lining, and stitched leather welt sole.',
    notes: {
      head: 'Velvet Sand-Camel Reverse Suede',
      heart: 'Tan Calfskin Glove Lining & Arch Footbed',
      base: 'Solid Brass Lateral Zipper & Welted Leather Sole'
    },
    craftDetails: {
      upper: 'Full-Nap Camel Sand Italian Suede',
      lining: 'Tan Vegetable-Tanned Calfskin Lining',
      sole: 'Blake-Rapid Stitched Leather Sole with Stacked Heel',
      construction: 'Stitched Leather Welt with Brass Side-Zip',
      origin: 'Curated for The Shoe Kicks Atelier, Camp, Pune',
      craftHours: 32
    },
    features: [
      'Smooth solid brass side-zip closure with interior leather storm flap',
      'Sleek chiseled almond toe profile tailored for chinos, wool trousers, or denim',
      'Plush tan calfskin lining with padded memory heel bed for all-day wear',
      'Safe to refresh anytime using The Shoe Kicks 150ml Foaming Shoe Cleaner'
    ],
    colors: [
      { name: 'Sahara Camel Suede', hex: '#b8976f', material: 'Reverse Velvet Suede', finish: 'Brushed Matte' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/suede-zip-boot-pair.webp',
      profile: '/images/shoes/suede-zip-boot-side.webp',
      top: '/images/shoes/suede-zip-boot-studio.webp',
      sole: '/images/shoes/suede-zip-boot-keyfob.webp',
      detail: '/images/shoes/suede-zip-boot-editorial.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-zipboot-02',
    serialNumber: 'NO. 04B / SIDE-ZIP BOOT',
    name: 'The Slate Ash Suede Side-Zip Boot',
    tagline: 'Stone Grey Suede with Gunmetal Side Zipper',
    category: 'chelsea-boots',
    price: 101.78,
    compareAtPrice: 125.74,
    rating: 4.98,
    reviewsCount: 54,
    description: 'Architectural ankle boot crafted from velvety slate-ash Italian reverse suede. Paired with a dark gunmetal lateral zipper, tonal grey suede pull tab, rich cognac calfskin lining, and stitched leather welt sole.',
    notes: {
      head: 'Velvet Slate-Ash Reverse Suede',
      heart: 'Cognac Calfskin Glove Lining & Memory Footbed',
      base: 'Gunmetal Lateral Zipper & Welted Leather Sole'
    },
    craftDetails: {
      upper: 'Full-Nap Slate Ash Italian Suede',
      lining: 'Cognac Vegetable-Tanned Calfskin Lining',
      sole: 'Blake-Rapid Stitched Leather Sole with Stacked Heel',
      construction: 'Stitched Leather Welt with Gunmetal Side-Zip',
      origin: 'Curated for The Shoe Kicks Atelier, Camp, Pune',
      craftHours: 32
    },
    features: [
      'Smooth dark gunmetal lateral zipper with interior leather storm flap',
      'Refined almond toe silhouette built for monochrome tailoring or dark denim',
      'Supple cognac calfskin lining with cushioned arch support bed',
      'Maintained effortlessly with The Shoe Kicks 150ml Foaming Shoe Cleaner'
    ],
    colors: [
      { name: 'Slate Ash Suede', hex: '#717378', material: 'Reverse Velvet Suede', finish: 'Brushed Matte' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/slate-suede-zip-boot-pair.webp',
      profile: '/images/shoes/slate-suede-zip-boot-side.webp',
      top: '/images/shoes/slate-suede-zip-boot-studio.webp',
      sole: '/images/shoes/slate-suede-zip-boot-keyfob.webp',
      detail: '/images/shoes/slate-suede-zip-boot-editorial.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-zipboot-03',
    serialNumber: 'NO. 04C / SIDE-ZIP BOOT',
    name: 'The Obsidian Noir Suede Side-Zip Boot',
    tagline: 'Jet Black Suede with Matte Gunmetal Zipper',
    category: 'chelsea-boots',
    price: 101.78,
    compareAtPrice: 125.74,
    rating: 4.99,
    reviewsCount: 79,
    description: 'Stealth chiseled ankle boot crafted from rich jet-black Italian reverse suede. Finished with a dark gunmetal side zipper, suede pull tab, warm cognac calfskin lining, and natural walnut leather welt sole.',
    notes: {
      head: 'Jet Black Italian Reverse Suede',
      heart: 'Cognac Calfskin Glove Lining & Memory Footbed',
      base: 'Matte Gunmetal Zipper & Natural Welted Sole'
    },
    craftDetails: {
      upper: 'Full-Nap Obsidian Black Italian Suede',
      lining: 'Cognac Vegetable-Tanned Calfskin Lining',
      sole: 'Blake-Rapid Stitched Walnut Leather Sole',
      construction: 'Stitched Leather Welt with Matte Side-Zip',
      origin: 'Curated for The Shoe Kicks Atelier, Camp, Pune',
      craftHours: 32
    },
    features: [
      'Precision matte gunmetal side zipper with internal leather storm flap',
      'Sharp almond toe silhouette tailored for evening wear or black denim',
      'Contrast cognac calfskin interior with cushioned arch support footbed',
      'Cleaned safely with The Shoe Kicks 150ml Foaming Shoe Cleaner'
    ],
    colors: [
      { name: 'Obsidian Black Suede', hex: '#141418', material: 'Reverse Velvet Suede', finish: 'Deep Matte' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/noir-suede-zip-boot-pair.webp',
      profile: '/images/shoes/noir-suede-zip-boot-side.webp',
      top: '/images/shoes/noir-suede-zip-boot-studio.webp',
      sole: '/images/shoes/noir-suede-zip-boot-keyfob.webp',
      detail: '/images/shoes/noir-suede-zip-boot-editorial.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-chelsea-02',
    serialNumber: 'NO. 04 / SUEDE',
    name: 'The Tuscan Suede Chelsea',
    tagline: 'Water-Repellent Italian Reverse Suede',
    category: 'chelsea-boots',
    price: 89.81,
    compareAtPrice: 111.37,
    rating: 4.91,
    reviewsCount: 64,
    description: 'Treated with hydrophobic nano-coating during tanning to repel moisture and urban elements. Sits atop an authentic English Dainite studded rubber sole for all-season traction.',
    notes: {
      head: 'Hydrophobic Tuscan Reverse Split Suede',
      heart: 'Drum-Dyed Supple Italian Vachetta',
      base: 'British Dainite Studded Rubber Sole'
    },
    craftDetails: {
      upper: 'Tuscan Reverse Split Suede with Nano-Shield',
      lining: 'Supple Drum-Dyed Vachetta',
      sole: 'Authentic British Dainite Studded Rubber',
      construction: 'Goodyear Storm Welt 360°',
      origin: 'Montegranaro, Italy',
      craftHours: 30
    },
    features: [
      'Hydrophobic suede treatment tested against wet rain and snow',
      'Dainite all-weather studded rubber sole provides discreet grip',
      'Storm welt stitch keeps moisture from penetrating bottom cavity'
    ],
    colors: [
      { name: 'Charcoal Suede', hex: '#26262b', material: 'Treated Suede', finish: 'Matte' }
    ],
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/shoes/aesthetic-chelsea-suede.webp',
      profile: '/images/shoes/aesthetic-chelsea-suede.webp',
      top: '/images/shoes/aesthetic-chelsea-suede.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-chelsea-noir.webp'
    },
    inStock: true,
    featured: false
  },
  {
    id: 'sk-loafer-01',
    serialNumber: 'NO. 05 / LOAFER',
    name: 'The Aurelius Horsebit Loafer',
    tagline: 'Timeless Milanese Riviera Aristocracy',
    category: 'loafers',
    price: 71.84,
    compareAtPrice: 89.81,
    rating: 4.97,
    reviewsCount: 96,
    description: 'Crafted on our relaxed chisel last with an ultra-flexible sacchetto construction. Accented with custom 18K pale gold electroplated solid brass equestrian bit hardware that never tarnishes.',
    notes: {
      head: 'French D’Annonay Glazed Boxcalf',
      heart: 'Sacchetto Bologna Glove Construction',
      base: 'Bevelled Waist Flexible Leather Sole'
    },
    craftDetails: {
      upper: 'Hand-Glazed French Boxcalf',
      lining: 'Unlined Vamp with Calf-Lined Counter',
      sole: 'Ultra-Flexible Vegetable-Tanned Sole with Rubber Tap',
      construction: 'Italian Sacchetto (Bologna Construction)',
      origin: 'Milan Atelier, Italy',
      craftHours: 28
    },
    features: [
      'Solid 18K pale gold plated solid brass horsebit hardware',
      'Sacchetto construction wraps foot like a glove from day one',
      'No break-in period required, pliable natural glove leather'
    ],
    colors: [
      { name: 'Obsidian Lacquer', hex: '#0c0c0e', material: 'French Boxcalf', finish: 'Deep Polish' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/loafer-luxury-gradient.webp',
      profile: '/images/shoes/aesthetic-loafer-noir.webp',
      top: '/images/shoes/aesthetic-loafer-brown.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-loafer-brown.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-monk-01',
    serialNumber: 'NO. 06 / MONKSTRAP',
    name: 'The Vendôme Double Monk-Strap',
    tagline: 'Sartorial Power with Hand-Chiseled Buckles',
    category: 'oxfords',
    price: 101.78,
    compareAtPrice: 125.74,
    rating: 4.95,
    reviewsCount: 84,
    description: 'Command the boardroom and gallery alike. The Vendôme features twin solid brass roller buckles, hand-burnished toe bloom, and sweeping cutaway quarters that hug the ankle securely.',
    notes: {
      head: 'French Patina Boxcalf & Brass Roller Buckles',
      heart: 'Cork-Filled Memory Imprint Cavity',
      base: '360° Goodyear Storm Welted Sole'
    },
    craftDetails: {
      upper: 'French D’Annonay Boxcalf',
      lining: 'Full Glove Leather Lining',
      sole: 'Hand-Cut Oak Bark Leather Sole with Bevelled Waist',
      construction: 'Goodyear Welt 360°',
      origin: 'Marche, Italy',
      craftHours: 35
    },
    features: [
      'Twin custom cast brass buckles hand-polished in Vicenza',
      'Hand-painted sole edges using traditional carnauba waxes',
      'Cork-filled cavity provides personalized footbed molding'
    ],
    colors: [
      { name: 'Midnight Onyx', hex: '#0f0f12', material: 'Boxcalf', finish: 'Polished Mirror' }
    ],
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/aesthetic-monkstrap-cognac.webp',
      profile: '/images/shoes/aesthetic-monkstrap-cognac.webp',
      top: '/images/shoes/aesthetic-monkstrap-cognac.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-craft-atelier.webp'
    },
    inStock: true,
    featured: true
  },
  {
    id: 'sk-derby-01',
    serialNumber: 'NO. 07 / PENNY LOAFER',
    name: 'The St. Moritz Venetian Penny Loafer',
    tagline: 'Hand-Sewn Apron in Antique Chestnut Patina',
    category: 'loafers',
    price: 77.83,
    compareAtPrice: 95.8,
    rating: 4.95,
    reviewsCount: 72,
    description: 'Hand-sewn pie-crust apron stitch with antique chestnut ombré patina. Constructed with an open glove flex welt that allows effortless slip-on comfort without creasing.',
    notes: {
      head: 'Antique Chestnut Patinated Calfskin',
      heart: 'Tempered Arch Shank & Cork Isolation',
      base: 'Double Leather Sole with Recessed Rubber Insets'
    },
    craftDetails: {
      upper: 'Antique Chestnut French Calfskin',
      lining: 'Full Drum-Dyed Vachetta',
      sole: 'Double Leather Sole with Vibram Forepart',
      construction: 'Norwegian Storm Welt',
      origin: 'Civitanova Marche, Italy',
      craftHours: 34
    },
    features: [
      'Hand-burnished chestnut ombré patina that patinates deeper with age',
      'Pie-crust apron stitch hand-gathered over wooden lasting block',
      'Includes brass-tipped cedar shoe trees'
    ],
    colors: [
      { name: 'Chestnut Patina', hex: '#693e20', material: 'Waxed Calf', finish: 'Antique Glow' }
    ],
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/shoes/aesthetic-loafer-brown.webp',
      profile: '/images/shoes/aesthetic-loafer-brown.webp',
      top: '/images/shoes/aesthetic-loafer-brown.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-oxford-noir.webp'
    },
    inStock: true,
    featured: true
  },
  {
    id: 'sk-sneaker-01',
    serialNumber: 'NO. 08 / SNEAKER',
    name: 'The Sovereign Vitello Kick',
    tagline: 'Architectural Minimalist Leather Kick',
    category: 'luxury-sneakers',
    price: 53.88,
    compareAtPrice: 65.86,
    rating: 4.99,
    reviewsCount: 218,
    description: 'The definitive luxury sneaker. Handcrafted from supple Italian Vitello calfskin, lined in full-grain glove leather, and stitched directly through the custom sculpted Margom rubber cupsole.',
    notes: {
      head: 'Full-Grain Italian Vitello Nappa (1.2mm)',
      heart: 'Memory Arch Support Removable Leather Bed',
      base: 'Italian Margom 360° Sidewall Stitched Cupsole'
    },
    craftDetails: {
      upper: '100% Full-Grain Italian Vitello Nappa Leather',
      lining: 'Plush Glove-Tanned Calfskin Lining',
      sole: 'Italian Margom Natural Rubber Cupsole with 360° Sidewall Stitch',
      construction: 'Stitched Cupsole Construction',
      origin: 'Civitanova Marche, Italy',
      craftHours: 20
    },
    features: [
      'Debossed gold foil unique atelier serial number on lateral heel',
      'Memory arch-supporting leather-covered removable footbed',
      'Waxed Japanese cotton laces with brushed palladium metal tips',
      'Clean unpadded collar for modern, architectural trouser drape'
    ],
    colors: [
      { name: 'Vitello White', hex: '#f0f0f2', material: 'Vitello Nappa', finish: 'Pure Alabaster' },
      { name: 'Obsidian Stealth', hex: '#0e0e11', material: 'Vitello Leather', finish: 'Deep Black' }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/shoes/sneaker-colorblock-pop.webp',
      profile: '/images/shoes/aesthetic-sneaker-white.webp',
      top: '/images/shoes/aesthetic-sneaker-noir.webp',
      sole: '/images/shoes/aesthetic-craft-atelier.webp',
      detail: '/images/shoes/aesthetic-sneaker-noir.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-insole-01',
    serialNumber: 'CARE NO. 02 / ORTHO INSOLE',
    name: 'The Shoe Kicks Doctor Padding Insole',
    tagline: 'Orthopedic Arch-Support & Shock-Absorbing Memory Insole',
    category: 'shoe-care',
    price: 4.79,
    compareAtPrice: 7.17,
    rating: 4.98,
    reviewsCount: 184,
    description: 'Ergonomic orthopedic doctor padding insole engineered by The Shoe Kicks for 14-hour all-day walking comfort. Features a contoured U-shaped heel cradle, raised medial arch cushion, breathable anti-slip forefoot flex grooves, and a high-density ribbed EVA shock-absorbing base.',
    notes: {
      head: 'Breathable Charcoal Micro-Fabric Top Cloth',
      heart: 'Contoured Medial Arch & Heel Cup Cushion',
      base: 'Anti-Slip Ribbed High-Density EVA Shock Base'
    },
    craftDetails: {
      upper: 'Sweat-Wicking Charcoal Jersey Top-Layer with Branded Heel Print',
      lining: 'Orthopedic Dual-Density Foam Arch Support Pad',
      sole: 'Ribbed White Anti-Slip Shock-Absorbing EVA Underside',
      construction: 'Precision Molded Anatomical Footbed',
      origin: 'Engineered for The Shoe Kicks Atelier, Camp, Pune',
      craftHours: 2
    },
    features: [
      'Deep anatomical heel cup stabilizes posture and reduces heel strike impact',
      'Raised medial arch pad relieves flat-foot strain and long-standing fatigue',
      'Forefoot ventilation ribs prevent moisture build-up inside boots, oxfords, or sneakers',
      'Trim-to-fit / exact UK/US sizing compatibility across formal and casual footwear'
    ],
    colors: [
      { name: 'Obsidian Charcoal / White Base', hex: '#141418', material: 'Ortho Dual-Density EVA', finish: 'Contoured Matte' }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    widths: ['Standard (D)', 'Wide (EE)'],
    images: {
      hero: '/images/cleaner/doctor-insole-wordmark-hero.webp',
      profile: '/images/cleaner/doctor-insole-wordmark-dual.webp',
      top: '/images/cleaner/doctor-insole-wordmark-hero.webp',
      sole: '/images/cleaner/doctor-insole-wordmark-back.webp',
      detail: '/images/cleaner/doctor-insole-wordmark-dual.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-socks-antisocial-white',
    serialNumber: 'TRENDING / SOCKS 01',
    name: 'AntiSocial Ribbed Crew Socks (White)',
    tagline: 'Heavyweight Combed Cotton Streetwear Crew Socks',
    category: 'socks',
    price: 3.58,
    compareAtPrice: 5.98,
    rating: 4.96,
    reviewsCount: 128,
    description: 'Crisp white heavyweight combed cotton ribbed crew socks featuring woven jacquard typography, cushioned terry footbed, and seamless toe closure (Mens EU 41–47).',
    craftDetails: {
      upper: '85% Combed Cotton, 12% Polyamide, 3% Elastane',
      lining: 'Cushioned Breathable Terry Footbed',
      sole: 'Reinforced Heel & Arch Compression Band',
      construction: '200-Needle Seamless Knit',
      origin: 'Curated by The Shoe Kicks, Camp, Pune',
      craftHours: 1
    },
    features: [
      'Free size Mens EU 41–47 (UK 7–12) precision stretch fit',
      'Plush combed cotton knit prevents heel slip inside sneakers',
      'Jacquard woven graphic retains crisp detail wash after wash'
    ],
    colors: [
      { name: 'Optic White / Black', hex: '#f4f4f5', material: 'Combed Cotton', finish: 'Ribbed Knit' }
    ],
    sizes: [41, 42, 43, 44, 45, 46, 47],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/socks/socks-antisocial-white.webp',
      profile: '/images/socks/socks-antisocial-white.webp',
      top: '/images/socks/socks-antisocial-white.webp',
      sole: '/images/socks/socks-antisocial-white.webp',
      detail: '/images/socks/socks-antisocial-white.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-socks-cactus-blue',
    serialNumber: 'TRENDING / SOCKS 02',
    name: 'Cactus Cross Speckled Crew Socks (Blue)',
    tagline: 'Sky Blue & Paint-Splatter Black Crew Socks',
    category: 'socks',
    price: 3.58,
    compareAtPrice: 5.98,
    rating: 4.97,
    reviewsCount: 114,
    description: 'Street-ready sky blue ribbed shaft paired with crimson cuff trim, woven red cross emblem, and paint-speckled obsidian sole knit (Mens EU 41–47).',
    craftDetails: {
      upper: '85% Combed Cotton, 12% Polyamide, 3% Elastane',
      lining: 'Cushioned Breathable Terry Footbed',
      sole: 'Speckled Reinforced Heel & Toe',
      construction: '200-Needle Seamless Knit',
      origin: 'Curated by The Shoe Kicks, Camp, Pune',
      craftHours: 1
    },
    features: [
      'Free size Mens EU 41–47 (UK 7–12)',
      'Contrast crimson ribbed cuff and speckled black foot',
      'High-density arch support for all-day sneaker comfort'
    ],
    colors: [
      { name: 'Sky Blue / Black', hex: '#3b82f6', material: 'Combed Cotton', finish: 'Speckled Knit' }
    ],
    sizes: [41, 42, 43, 44, 45, 46, 47],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/socks/socks-cactus-blue.webp',
      profile: '/images/socks/socks-cactus-blue.webp',
      top: '/images/socks/socks-cactus-blue.webp',
      sole: '/images/socks/socks-cactus-blue.webp',
      detail: '/images/socks/socks-cactus-blue.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-socks-drew-yellow',
    serialNumber: 'TRENDING / SOCKS 03',
    name: 'Drew Smiley Ribbed Crew Socks (Mustard)',
    tagline: 'Mustard Gold Dual-Stripe Streetwear Crew Socks',
    category: 'socks',
    price: 3.58,
    compareAtPrice: 5.98,
    rating: 4.98,
    reviewsCount: 146,
    description: 'Signature golden mustard ribbed crew socks finished with dual varsity cuff stripes and knit smiley emblem (Mens EU 41–47).',
    craftDetails: {
      upper: '85% Combed Cotton, 12% Polyamide, 3% Elastane',
      lining: 'Cushioned Breathable Terry Footbed',
      sole: 'Reinforced Heel & Arch Compression Band',
      construction: '200-Needle Seamless Knit',
      origin: 'Curated by The Shoe Kicks, Camp, Pune',
      craftHours: 1
    },
    features: [
      'Free size Mens EU 41–47 (UK 7–12)',
      'Dual varsity black cuff stripes',
      'Plush combed cotton for zero sneaker friction'
    ],
    colors: [
      { name: 'Mustard Gold / Black', hex: '#eab308', material: 'Combed Cotton', finish: 'Varsity Rib' }
    ],
    sizes: [41, 42, 43, 44, 45, 46, 47],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/socks/socks-drew-yellow.webp',
      profile: '/images/socks/socks-drew-yellow.webp',
      top: '/images/socks/socks-drew-yellow.webp',
      sole: '/images/socks/socks-drew-yellow.webp',
      detail: '/images/socks/socks-drew-yellow.webp'
    },
    badge: 'BESTSELLER',
    inStock: true,
    featured: true
  },
  {
    id: 'sk-socks-cactus-pink',
    serialNumber: 'TRENDING / SOCKS 04',
    name: 'Cactus Oval Streetwear Crew Socks (Rose)',
    tagline: 'Dusty Rose Dual-Graphic Ribbed Crew Socks',
    category: 'socks',
    price: 3.58,
    compareAtPrice: 5.98,
    rating: 4.95,
    reviewsCount: 92,
    description: 'Warm dusty-rose combed cotton crew socks featuring asymmetrical dual jacquard knit motifs and ribbed arch support (Mens EU 41–47).',
    craftDetails: {
      upper: '85% Combed Cotton, 12% Polyamide, 3% Elastane',
      lining: 'Cushioned Breathable Terry Footbed',
      sole: 'Reinforced Heel & Arch Compression Band',
      construction: '200-Needle Seamless Knit',
      origin: 'Curated by The Shoe Kicks, Camp, Pune',
      craftHours: 1
    },
    features: [
      'Free size Mens EU 41–47 (UK 7–12)',
      'Asymmetric left/right jacquard street art weave',
      'Breathable arch-rib compression fit'
    ],
    colors: [
      { name: 'Dusty Rose', hex: '#c08488', material: 'Combed Cotton', finish: 'Ribbed Knit' }
    ],
    sizes: [41, 42, 43, 44, 45, 46, 47],
    widths: ['Standard (D)'],
    images: {
      hero: '/images/socks/socks-cactus-pink.webp',
      profile: '/images/socks/socks-cactus-pink.webp',
      top: '/images/socks/socks-cactus-pink.webp',
      sole: '/images/socks/socks-cactus-pink.webp',
      detail: '/images/socks/socks-cactus-pink.webp'
    },
    badge: 'NEW ATELIER',
    inStock: true,
    featured: true
  }
];
