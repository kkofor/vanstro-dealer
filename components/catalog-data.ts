import type { StaticImageData } from 'next/image';
import { VANSTRO_IMAGES } from './vanstro-images';

export interface CabinetProduct {
  id: string;
  name: string;
  category: 'base' | 'wall' | 'tall' | 'vanity' | 'moulding_hardware';
  sku: string;
  dimensions: string;
  description: string;
  priceCad: number;
  inStockWinnipeg: boolean;
  boxMaterial: string;
  features: string[];
  whiteFinish: string;
  greyFinish: string;
  imageWhite: StaticImageData;
  imageGrey: StaticImageData;
  isFlagshipB15?: boolean;
}

export interface DealerHub {
  id: string;
  city: string;
  province: string;
  partnerName: string;
  address: string;
  turnaround: string;
  hours: string;
  phone: string;
  isWinnipegHub?: boolean;
}

export interface VanityPreset {
  size: string;
  label: string;
  sku: string;
  dims: string;
  config: string;
  priceCad: number;
  productId: string;
}

export interface HomeTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  outcome: string;
}

export const DEALER_HUBS: DealerHub[] = [
  {
    id: 'winnipeg',
    city: 'Winnipeg',
    province: 'MB',
    partnerName: 'VanStro Winnipeg Warehouse (Head Office)',
    address: '856 Century Street, Winnipeg, MB R3H 0M5',
    turnaround: 'Same-Day / Next-Day Pickup',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
    isWinnipegHub: true,
  },
  {
    id: 'brandon',
    city: 'Brandon',
    province: 'MB',
    partnerName: 'Authorized Westman Dealer Hub',
    address: 'Brandon, MB Regional Pickup',
    turnaround: '2–3 Day Regional Dispatch',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
  },
  {
    id: 'calgary',
    city: 'Calgary',
    province: 'AB',
    partnerName: 'Authorized Calgary Dealer Hub',
    address: 'Calgary, AB Pickup & Trade Desk',
    turnaround: 'Local Dealer Fulfillment',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
  },
  {
    id: 'saskatoon',
    city: 'Saskatoon',
    province: 'SK',
    partnerName: 'Authorized Saskatoon Dealer Hub',
    address: 'Saskatoon, SK Local Pickup',
    turnaround: 'Local Dealer Fulfillment',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
  },
  {
    id: 'waterloo',
    city: 'Waterloo',
    province: 'ON',
    partnerName: 'Authorized Ontario Dealer Hub',
    address: 'Waterloo, ON Regional Pickup',
    turnaround: 'Local Dealer Fulfillment',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
  },
  {
    id: 'pointe-claire',
    city: 'Pointe-Claire',
    province: 'QC',
    partnerName: 'Authorized Quebec Dealer Hub',
    address: 'Pointe-Claire, QC Local Pickup',
    turnaround: 'Local Dealer Fulfillment',
    hours: 'Mon–Fri, 9:00 a.m. – 5:00 p.m.',
    phone: '1-855-826-7876',
  },
];

export const VANITY_PRESETS: VanityPreset[] = [
  {
    size: '24"',
    label: '24" Powder',
    sku: 'VS-VAN24',
    dims: '24"W × 34.5"H × 21"D',
    config: 'Single Sink · 2 Soft-Close Doors',
    priceCad: 345,
    productId: 'vanity-24',
  },
  {
    size: '30"',
    label: '30" Single',
    sku: 'VS-VAN30',
    dims: '30"W × 34.5"H × 21"D',
    config: 'Single Sink · 2 Doors + Bottom Drawer',
    priceCad: 435,
    productId: 'vanity-36',
  },
  {
    size: '36"',
    label: '36" Drawer',
    sku: 'VS-VAN36',
    dims: '36"W × 34.5"H × 21"D',
    config: 'Single Sink · 2 Doors + 2 Side Drawers',
    priceCad: 520,
    productId: 'vanity-36',
  },
  {
    size: '42"',
    label: '42" Single',
    sku: 'VS-VAN42',
    dims: '42"W × 34.5"H × 21"D',
    config: 'Single Sink · 2 Doors + 4 Side Drawers',
    priceCad: 615,
    productId: 'vanity-48',
  },
  {
    size: '48"',
    label: '48" Deluxe',
    sku: 'VS-VAN48',
    dims: '48"W × 34.5"H × 21"D',
    config: 'Master Single · 2 Doors + 6 Dovetail Drawers',
    priceCad: 690,
    productId: 'vanity-48',
  },
  {
    size: '60"',
    label: '60" Double',
    sku: 'VS-VAN60D',
    dims: '60"W × 34.5"H × 21"D',
    config: 'Double Sink · 4 Doors + 3 Center Drawers',
    priceCad: 890,
    productId: 'vanity-60',
  },
  {
    size: '66"',
    label: '66" Executive',
    sku: 'VS-VAN66D',
    dims: '66"W × 34.5"H × 21"D',
    config: 'Executive Double · 4 Doors + Max Drawer Stack',
    priceCad: 995,
    productId: 'vanity-66',
  },
];

export const HOME_TESTIMONIALS: HomeTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'We quoted three big-box stores in Winnipeg and all wanted 8 to 10 weeks for particle-board boxes. We picked up our entire 14-box ¾" birch plywood kitchen flat-packed at VanStro 856 Century Street the very next morning and saved over $4,200.',
    author: 'David Kowalski',
    role: 'General Contractor · Winnipeg, MB',
    project: '12×14 L-Shape Kitchen · Pure White Shaker',
    outcome: 'Picked up next day · Saved 8 weeks',
  },
  {
    id: 'test-2',
    quote:
      'Sent a simple wall sketch of our River Heights kitchen on Tuesday and got an itemized VanStro SKU list and free 3D layout back within a day. Every box assembled square in about 15 minutes and the DTC soft-close drawers feel rock solid.',
    author: 'Rachel & Ben Martens',
    role: 'Homeowners · River Heights, Winnipeg',
    project: 'Full Kitchen + 48" Ensuite Vanity · Light Grey',
    outcome: 'Free 3D layout · 15-min RTA assembly',
  },
  {
    id: 'test-3',
    quote:
      'Solid wood shaker doors always split at the seams in Manitoba dry winters. VanStro pairs crack-free baked MDF Shaker fronts with true ¾" birch plywood boxes and transparent national pricing. Best cabinet supply in the city.',
    author: 'Gord Friesen',
    role: 'Finish Carpenter · Steinbach & Winnipeg',
    project: '18+ Kitchen & Vanity Projects Supplied',
    outcome: 'Zero winter joint cracks · 12-mo warranty',
  },
];

const IMG_WHITE = VANSTRO_IMAGES.b15WhiteToekick;
const IMG_WHITE_ALT = VANSTRO_IMAGES.b15WhiteFront;
const IMG_GREY = VANSTRO_IMAGES.b15GreyFront;
const IMG_JOINERY = VANSTRO_IMAGES.b15InteriorJoinery;
const IMG_KITCHEN = VANSTRO_IMAGES.heroKitchen;
const IMG_VANITY = VANSTRO_IMAGES.bathroomVanity;
const IMG_CRAFT = VANSTRO_IMAGES.cabinetCraftsmanship;
const IMG_WALL = VANSTRO_IMAGES.wallCabinetShaker;
const IMG_PANTRY = VANSTRO_IMAGES.tallPantryShaker;
const IMG_DRAWER_BASE = VANSTRO_IMAGES.drawerBaseDovetail;
const IMG_MOULDING = VANSTRO_IMAGES.shakerMouldingsTrim;
const IMG_HARDWARE = VANSTRO_IMAGES.cabinetHardwarePulls;

export const CABINET_PRODUCTS: CabinetProduct[] = [
  // Flagship Base Cabinet B15 (Synced directly with B15 PDP)
  {
    id: 'b-15',
    name: 'Base Cabinet B15 — 15" Single Door & Drawer',
    category: 'base',
    sku: '011720130',
    dimensions: '15"W × 34.5"H × 24"D',
    description:
      'Flagship frameless 15" base unit with solid ¾" birch plywood carcass, French dovetail top drawer, and 6-way DTC soft-close hinges.',
    priceCad: 308.21,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid birch plywood + full ¾" structural back',
    features: ['DTC 6-way soft-close hinges', '⅝" birch dovetail drawer', 'Fits standard SUVs (48 lbs)'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WHITE,
    imageGrey: IMG_GREY,
    isFlagshipB15: true,
  },
  {
    id: 'b-24',
    name: 'Standard 2-Door Base Cabinet (24")',
    category: 'base',
    sku: 'VS-B24',
    dimensions: '24"W × 34.5"H × 24"D',
    description: 'Double shaker doors with 1 top roll-out drawer shelf. Ideal for food prep zones and everyday storage.',
    priceCad: 285,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid birch plywood with UV natural finish',
    features: ['Soft-close European hinges', 'Full ¾" plywood back', 'Adjustable shelf'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WHITE,
    imageGrey: IMG_GREY,
  },
  {
    id: 'b-30',
    name: 'Standard 2-Door Base Cabinet (30")',
    category: 'base',
    sku: 'VS-B30',
    dimensions: '30"W × 34.5"H × 24"D',
    description: 'Spacious 30" base cabinet with dual shaker doors and full-width adjustable shelf.',
    priceCad: 325,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid birch plywood with UV natural finish',
    features: ['Soft-close 6-way hinges', 'Solid ¾" plywood sides', 'Adjustable heavy-duty shelf'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WHITE,
    imageGrey: IMG_GREY,
  },
  {
    id: 'b-36',
    name: 'Standard 2-Door Base Cabinet (36")',
    category: 'base',
    sku: 'VS-B36',
    dimensions: '36"W × 34.5"H × 24"D',
    description: 'Generous 36" wide base unit for large cooktops or broad kitchen prep runs.',
    priceCad: 365,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid birch plywood',
    features: ['Soft-close hinges standard', 'Reinforced corner gussets', '200lb load capacity'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_KITCHEN,
    imageGrey: IMG_GREY,
  },
  {
    id: 'db-18',
    name: '3-Drawer Bank Base Cabinet (18")',
    category: 'base',
    sku: 'VS-3DB18',
    dimensions: '18"W × 34.5"H × 24"D',
    description: 'Three deep dovetail drawers with undermount soft-close glides. Perfect for utensils and heavy pots.',
    priceCad: 395,
    inStockWinnipeg: true,
    boxMaterial: '¾" birch plywood box + solid wood dovetail drawers',
    features: ['Undermount soft-close slides', 'Full extension dovetail drawers', 'Solid plywood face'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_DRAWER_BASE,
    imageGrey: IMG_DRAWER_BASE,
  },
  {
    id: 'sb-36',
    name: 'Farmhouse / Drop-in Sink Base (36")',
    category: 'base',
    sku: 'VS-SB36',
    dimensions: '36"W × 34.5"H × 24"D',
    description: 'Open interior cavity designed for plumbing and undermount or drop-in sinks with false front drawer.',
    priceCad: 340,
    inStockWinnipeg: true,
    boxMaterial: '¾" moisture-resistant birch plywood',
    features: ['Removable false drawer front', 'Reinforced top stretchers', 'Plumbing-friendly cut-path'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WHITE_ALT,
    imageGrey: IMG_GREY,
  },
  {
    id: 'ls-36',
    name: 'Lazy Susan Corner Base (36" × 36")',
    category: 'base',
    sku: 'VS-LS36',
    dimensions: '36"W × 36"W × 34.5"H × 24"D',
    description: 'Smooth rotating dual-tier chrome carousel shelves. Maximize corner kitchen real estate.',
    priceCad: 520,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood core with chrome carousel',
    features: ['360° dual independent turntables', 'Bi-fold soft-close corner doors', 'Heavy gauge center pole'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_CRAFT,
    imageGrey: IMG_GREY,
  },

  // Wall Cabinets
  {
    id: 'w-3030',
    name: '2-Door Wall Cabinet (30"W × 30"H)',
    category: 'wall',
    sku: 'VS-W3030',
    dimensions: '30"W × 30"H × 12"D',
    description: 'Standard upper wall cabinet with dual shaker doors and two adjustable plywood shelves.',
    priceCad: 245,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood with matching interior veneer',
    features: ['Concealed 6-way soft-close hinges', '2 adjustable ¾" plywood shelves', 'Solid hanging rails'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WALL,
    imageGrey: IMG_GREY,
  },
  {
    id: 'w-3636',
    name: '2-Door Wall Cabinet (36"W × 36"H)',
    category: 'wall',
    sku: 'VS-W3636',
    dimensions: '36"W × 36"H × 12"D',
    description: 'High-capacity 36" tall wall cabinet for 9ft ceilings or extra vertical dishware storage.',
    priceCad: 310,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood box with ¾" shelves',
    features: ['3 adjustable shelves', 'Heavy-duty hanging cleat', 'Soft-close bumpers & hinges'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WALL,
    imageGrey: IMG_GREY,
  },
  {
    id: 'w-3015',
    name: 'Over-the-Range / Fridge Bridge (30"W × 15"H)',
    category: 'wall',
    sku: 'VS-W3015',
    dimensions: '30"W × 15"H × 12"D or 24"D',
    description: 'Short bridge wall cabinet designed to mount above standard microwaves, range hoods, or refrigerators.',
    priceCad: 195,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood',
    features: ['Compact profile', 'Reinforced top and bottom', 'Soft-close hinges'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_WALL,
    imageGrey: IMG_GREY,
  },
  {
    id: 'wdc-2430',
    name: 'Diagonal Corner Wall Cabinet (24" × 30"H)',
    category: 'wall',
    sku: 'VS-WDC2430',
    dimensions: '24"W × 24"D × 30"H',
    description: 'Smooth diagonal transition for corner wall layouts. Provides deep storage for dishes and glassware.',
    priceCad: 345,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid birch plywood',
    features: ['Wide-angle 120° soft-close hinges', '2 pentagonal ¾" shelves', 'Rigid corner structure'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_KITCHEN,
    imageGrey: IMG_GREY,
  },

  // Tall Pantries
  {
    id: 'pantry-2484',
    name: 'Single Tall Pantry Cabinet (24"W × 84"H)',
    category: 'tall',
    sku: 'VS-PC2484',
    dimensions: '24"W × 84"H × 24"D',
    description: 'Floor-to-ceiling kitchen pantry with 4 adjustable plywood shelves and upper storage cavity.',
    priceCad: 720,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood with full ¾" back panel',
    features: ['4 adjustable internal shelves', 'Upper & lower shaker doors', 'Optional roll-out trays'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_PANTRY,
    imageGrey: IMG_PANTRY,
  },
  {
    id: 'pantry-3090',
    name: 'Double Tall Pantry Cabinet (30"W × 90"H)',
    category: 'tall',
    sku: 'VS-PC3090',
    dimensions: '30"W × 90"H × 24"D',
    description: 'Flagship executive pantry with double doors top and bottom, accommodating 9ft ceilings.',
    priceCad: 865,
    inStockWinnipeg: true,
    boxMaterial: '¾" heavy plywood with structural center partition',
    features: ['6 heavy-duty shelves', '4 soft-close doors', 'Compatible with roll-out drawer kits'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_PANTRY,
    imageGrey: IMG_PANTRY,
  },

  // Bathroom Vanities (24" to 66")
  {
    id: 'vanity-24',
    name: 'Single Sink Bathroom Vanity (24")',
    category: 'vanity',
    sku: 'VS-VAN24',
    dimensions: '24"W × 34.5"H × 21"D',
    description: 'Compact shaker vanity with 2 soft-close doors and plumbing cutout. Ideal for powder rooms.',
    priceCad: 345,
    inStockWinnipeg: true,
    boxMaterial: '¾" moisture-sealed plywood box',
    features: ['Pre-notched back for drain', 'Soft-close doors', 'Durable baked lacquer finish'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_VANITY,
    imageGrey: IMG_VANITY,
  },
  {
    id: 'vanity-36',
    name: 'Single Sink Vanity w/ 2 Drawers (36")',
    category: 'vanity',
    sku: 'VS-VAN36',
    dimensions: '36"W × 34.5"H × 21"D',
    description: 'Single center sink cabinet flanked by side dovetail drawers for toiletries and towels.',
    priceCad: 520,
    inStockWinnipeg: true,
    boxMaterial: '¾" furniture-grade plywood',
    features: ['Full-extension soft-close glides', 'Waterproof sealed interior', 'Clean shaker profile'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_VANITY,
    imageGrey: IMG_VANITY,
  },
  {
    id: 'vanity-48',
    name: 'Luxury Single Vanity w/ 6 Drawers (48")',
    category: 'vanity',
    sku: 'VS-VAN48',
    dimensions: '48"W × 34.5"H × 21"D',
    description: 'Spacious master ensuite vanity with center double doors and six full-extension dovetail drawers.',
    priceCad: 690,
    inStockWinnipeg: true,
    boxMaterial: '¾" plywood with solid birch drawer boxes',
    features: ['6 soft-close dovetail drawers', 'Center plumbing cabinet', 'Rigid floor-leveling legs'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_VANITY,
    imageGrey: IMG_VANITY,
  },
  {
    id: 'vanity-60',
    name: 'Double Sink Bathroom Vanity (60")',
    category: 'vanity',
    sku: 'VS-VAN60D',
    dimensions: '60"W × 34.5"H × 21"D',
    description: 'Dual sink master bathroom vanity with dual double doors and central 3-tier drawer stack.',
    priceCad: 890,
    inStockWinnipeg: true,
    boxMaterial: '¾" plywood box with heavy-duty center support',
    features: ['Dual sink configurations', '3 center soft-close drawers', '4 soft-close doors'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_VANITY,
    imageGrey: IMG_VANITY,
  },
  {
    id: 'vanity-66',
    name: 'Executive Double Sink Vanity (66")',
    category: 'vanity',
    sku: 'VS-VAN66D',
    dimensions: '66"W × 34.5"H × 21"D',
    description: 'VanStro largest luxury vanity: 66 inches wide with dual sink bays and maximum storage banks.',
    priceCad: 995,
    inStockWinnipeg: true,
    boxMaterial: '¾" solid plywood construction',
    features: ['Dual basin cutouts', 'Deep storage drawers', 'Dovetail solid birch boxes'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_VANITY,
    imageGrey: IMG_VANITY,
  },

  // Mouldings, Baseboards & Hardware
  {
    id: 'mould-crown',
    name: 'Shaker Crown Moulding (8ft piece)',
    category: 'moulding_hardware',
    sku: 'VS-CRN96',
    dimensions: '96"L × 2.75"H × 1.5"D',
    description: 'Architectural flat shaker crown moulding to seamlessly finish upper wall cabinets to the ceiling.',
    priceCad: 48,
    inStockWinnipeg: true,
    boxMaterial: 'Matching factory-painted MDF stock',
    features: ['Factory-painted finish', 'Crisp 90° reveal', 'Matches White & Light Grey doors'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_MOULDING,
    imageGrey: IMG_MOULDING,
  },
  {
    id: 'mould-baseboard',
    name: 'Flush Cabinet Baseboard & Toe Kick (8ft)',
    category: 'moulding_hardware',
    sku: 'VS-TK96',
    dimensions: '96"L × 4.5"H × 0.25"D',
    description: 'Continuous toe kick cover for clean, seamless under-cabinet floor transition.',
    priceCad: 28,
    inStockWinnipeg: true,
    boxMaterial: 'Moisture-resistant painted composite',
    features: ['Easy clip or pin nail install', 'Seals out kitchen floor debris', 'Matching factory finish'],
    whiteFinish: 'Pure White Enamel',
    greyFinish: 'Contemporary Light Grey',
    imageWhite: IMG_MOULDING,
    imageGrey: IMG_MOULDING,
  },
  {
    id: 'hard-matte-black',
    name: 'Modern Bar Pulls 160mm (Pack of 10)',
    category: 'moulding_hardware',
    sku: 'VS-HW-MB10',
    dimensions: '160mm Center-to-Center',
    description: 'Heavy solid zinc alloy bar pulls in electroplated matte black. Clean minimalist profile.',
    priceCad: 45,
    inStockWinnipeg: true,
    boxMaterial: 'Solid zinc alloy',
    features: ['Scratch-resistant electroplating', 'Includes 1" and 1.5" mounting screws', 'Pack of 10'],
    whiteFinish: 'Matte Black',
    greyFinish: 'Matte Black',
    imageWhite: IMG_HARDWARE,
    imageGrey: IMG_HARDWARE,
  },
  {
    id: 'hard-brushed-brass',
    name: 'Brushed Brass Knurled Handles (Pack of 10)',
    category: 'moulding_hardware',
    sku: 'VS-HW-BB10',
    dimensions: '128mm Center-to-Center',
    description: 'Warm champagne brushed brass finish with knurled grip texture. Pairs cleanly with Light Grey and White.',
    priceCad: 58,
    inStockWinnipeg: true,
    boxMaterial: 'Solid forged brass & zinc',
    features: ['Diamond knurled texture', 'Anti-tarnish clear coat', 'Pack of 10'],
    whiteFinish: 'Brushed Brass',
    greyFinish: 'Brushed Brass',
    imageWhite: IMG_HARDWARE,
    imageGrey: IMG_HARDWARE,
  },
];

export const FAQS = [
  {
    question: 'Where do I pick up my cabinets in Winnipeg?',
    answer: 'Orders are picked up directly from our local Winnipeg warehouse and distribution desk at 856 Century Street (Winnipeg, MB R3H 0M5). We are centrally located just off Route 90, approximately 5 minutes from the Winnipeg James Armstrong Richardson International Airport and CF Polo Park. When you arrive, pull into our loading bays and our team will help load your flat-packed boxes into your truck, SUV, or trailer.',
  },
  {
    question: 'How fast can I get my cabinets once I place an order?',
    answer: 'For all in-stock cabinet boxes, doors, and hardware, your pickup is ready the same day (if placed before 12:00 PM) or the very next business day. If you need a complete 20-piece kitchen order, we verify stock and stage boxes within 24 to 48 hours—no 8-to-12 week custom factory delays.',
  },
  {
    question: 'Do the cabinets come assembled or flat-packed?',
    answer: 'VanStro cabinets are packaged flat in heavy-duty, reinforced corrugated cartons for safe, scratch-free transport and easy handling. Flat-packing allows an entire 15-cabinet kitchen to fit inside a standard pickup truck bed or large SUV. Assembly takes 10–15 minutes per box with pre-drilled dowel and cam-lock connectors. If you prefer your cabinets pre-assembled or installed, we arrange this through our authorized local Winnipeg dealers.',
  },
  {
    question: 'Which cabinet colours and door styles are available?',
    answer: 'We stock two timeless designer finishes in the classic 5-piece Shaker profile: Pure White and Contemporary Light Grey. Both feature a multi-layer baked enamel lacquer over high-density moisture-resistant MDF door cores, preventing the cracking and seam-splitting common with solid wood doors during Winnipeg dry winters.',
  },
  {
    question: 'Can delivery and installation be arranged in Winnipeg and across Canada?',
    answer: 'Yes. VanStro maintains consistent national pricing online and fulfills orders through authorized local dealers in Winnipeg (856 Century St), Brandon, Calgary, Saskatoon, Waterloo, and Pointe-Claire. Your selected dealer can coordinate pickup, curbside delivery, free 3D kitchen design, and professional installation.',
  },
  {
    question: 'What warranty is included on VanStro cabinets?',
    answer: 'Every VanStro cabinet box, drawer glide, and door hinge is backed by our 12-Month Manufacturer Warranty covering structural defects in ¾" plywood boxes, drawer dovetail joinery, baked enamel finishes, and soft-close mechanical hardware. Replacement parts are handled locally at 856 Century Street.',
  },
];
