import type { StaticImageData } from 'next/image';
import { VANSTRO_IMAGES } from './vanstro-images';

export type VideoGuideCategory =
  | 'all'
  | 'base'
  | 'wall'
  | 'tall'
  | 'hardware'
  | 'vanity'
  | 'install';

export interface VideoChapter {
  id: string;
  timestamp: string;
  seconds: number;
  title: string;
  caption: string;
  tip: string;
  frame: StaticImageData;
}

export interface VideoGuide {
  id: string;
  code: string;
  category: Exclude<VideoGuideCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  durationLabel: string;
  durationSeconds: number;
  buildTime: string;
  difficulty: 'Beginner' | 'Intermediate';
  applicableSkus: string;
  featured?: boolean;
  thumbnail: StaticImageData;
  linkedProductName: string;
  linkedProductPrice?: string;
  isB15Link?: boolean;
  toolsNeeded: string[];
  includedInBox: string[];
  pdfManualId: string;
  chapters: VideoChapter[];
}

export interface AssemblyStage {
  stepNumber: string;
  title: string;
  timeRange: string;
  description: string;
  proTip: string;
  image: StaticImageData;
}

export interface ToolkitItem {
  id: string;
  name: string;
  spec: string;
  purpose: string;
  required: boolean;
}

export interface PdfAssemblyManual {
  id: string;
  docCode: string;
  title: string;
  appliesTo: string;
  pages: string;
  fileSize: string;
  updated: string;
  sections: string[];
  keySpecs: { label: string; value: string }[];
}

export interface VideoFaqItem {
  question: string;
  answer: string;
}

export const VIDEO_CATEGORIES: { id: VideoGuideCategory; label: string }[] = [
  { id: 'all', label: 'All Guides' },
  { id: 'base', label: 'Base Cabinets' },
  { id: 'wall', label: 'Wall & Corner' },
  { id: 'tall', label: 'Tall & Pantry' },
  { id: 'hardware', label: 'Drawers & Hardware' },
  { id: 'vanity', label: 'Bathroom Vanities' },
  { id: 'install', label: 'Measure & Install' },
];

export const VIDEO_GUIDES: VideoGuide[] = [
  {
    id: 'base-cabinet-b15-assembly',
    code: 'VG-01',
    category: 'base',
    categoryLabel: 'Base Cabinets',
    title: 'Standard Base Cabinet Assembly (B09–B36 & B15)',
    summary:
      'Complete step-by-step walkthrough for assembling a ¾" birch plywood base cabinet box, solid wood French dovetail drawer, and DTC 6-way soft-close door.',
    durationLabel: '06:42',
    durationSeconds: 402,
    buildTime: '15 min build',
    difficulty: 'Beginner',
    applicableSkus: 'B09, B12, B15, B18, B24, B30, B36, SB36',
    featured: true,
    thumbnail: VANSTRO_IMAGES.videoCarcassAssembly,
    linkedProductName: 'Base Cabinet B15 (15" × 34½" × 24")',
    linkedProductPrice: '$308.21 CAD',
    isB15Link: true,
    toolsNeeded: [
      'Cordless drill with #2 Phillips / Robertson bit',
      'Rubber mallet',
      'PVA wood glue (optional reinforcement)',
      'Clean cardboard pad or workbench',
    ],
    includedInBox: [
      'Pre-drilled ¾" birch plywood side, bottom, and full back panels',
      'Pre-installed cam-locks, metal corner brackets, and wood screws',
      'Solid wood French dovetail drawer parts & DTC undermount glides',
      'DTC 6-way concealed soft-close hinges & 4 shelf pins',
    ],
    pdfManualId: 'man-base-series',
    chapters: [
      {
        id: 'ch-1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Unbox Flat-Pack Carton & Verify Hardware',
        caption:
          'Lay the corrugated carton flat as a protective work mat. Separate side panels, ¾" full back panel, toe-kick kickplate, and the labeled DTC hardware bag.',
        tip: 'Keep your drill clutch at torque setting 4–6 so screws seat flush without stripping plywood threads.',
        frame: VANSTRO_IMAGES.b15FlatpackBox,
      },
      {
        id: 'ch-2',
        timestamp: '01:25',
        seconds: 85,
        title: 'Lock ¾" Birch Plywood Carcass & Dado Rails',
        caption:
          'Apply a thin bead of PVA glue along the CNC dado grooves, seat the bottom deck and ¾" back frame into the side panels, and tighten every cam-lock 180° clockwise.',
        tip: 'Check diagonals with a tape measure before tightening corner brackets — identical diagonals guarantee a dead-square box.',
        frame: VANSTRO_IMAGES.videoCarcassAssembly,
      },
      {
        id: 'ch-3',
        timestamp: '03:40',
        seconds: 220,
        title: 'Build French Dovetail Drawer & Click Glides',
        caption:
          'Tap the ⅝" solid wood dovetail corners together with a rubber mallet, slide in the plywood floor, mount the rear glide brackets, and snap the drawer box onto the DTC tracks.',
        tip: 'Listen for a crisp metallic double-click from both front locking clips to confirm full engagement.',
        frame: VANSTRO_IMAGES.videoDovetailDrawer,
      },
      {
        id: 'ch-4',
        timestamp: '05:15',
        seconds: 315,
        title: 'Hang Shaker Door & Dial DTC 6-Way Hinges',
        caption:
          'Snap the concealed DTC hinges onto the factory-bored mounting plates and make quarter-turn micro-adjustments for a consistent 1/8" door reveal.',
        tip: 'All B15 single doors are field-reversible — simply rotate the door 180° before snapping into the hinge cups.',
        frame: VANSTRO_IMAGES.videoHingeCalibration,
      },
    ],
  },
  {
    id: 'french-dovetail-drawer-glides',
    code: 'VG-02',
    category: 'hardware',
    categoryLabel: 'Drawers & Hardware',
    title: 'French Dovetail Drawer Box & Undermount Soft-Close Glides',
    summary:
      'Learn how to square solid wood ⅝" dovetail boxes, attach front locking clips, and fine-tune drawer front height and tilt without removing screws.',
    durationLabel: '04:38',
    durationSeconds: 278,
    buildTime: '8 min build',
    difficulty: 'Beginner',
    applicableSkus: 'DB15, DB18, DB24, DB30, DB36 & All Base Drawers',
    thumbnail: VANSTRO_IMAGES.videoDovetailDrawer,
    linkedProductName: '3-Drawer Base Cabinet DB24',
    linkedProductPrice: '$492.00 CAD',
    toolsNeeded: ['Rubber mallet', '#2 Phillips screwdriver', 'PVA wood glue'],
    includedInBox: [
      '4 interlocking solid wood dovetail sides + bottom panel',
      'Left & right DTC full-extension concealed steel glides',
      'Orange/grey front quick-release locking clips',
    ],
    pdfManualId: 'man-dtc-hardware',
    chapters: [
      {
        id: 'ch-d1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Dry-Fit & Tap Dovetail Interlocks',
        caption:
          'Align the angled French dovetail pins with the front and back faces, add a light bead of wood glue, and seat cleanly with a rubber mallet.',
        tip: 'Wipe away any excess glue squeeze-out immediately with a damp microfiber cloth.',
        frame: VANSTRO_IMAGES.drawerBaseDovetail,
      },
      {
        id: 'ch-d2',
        timestamp: '01:55',
        seconds: 115,
        title: 'Mount Undermount Tracks & Rear Brackets',
        caption:
          'Fasten the brushed steel DTC glides into the factory pilot holes on the cabinet interior walls, keeping the front edge recessed 1/8" behind the face frame.',
        tip: 'Use the slotted middle hole first so you can micro-shift depth if needed.',
        frame: VANSTRO_IMAGES.videoDovetailDrawer,
      },
      {
        id: 'ch-d3',
        timestamp: '03:18',
        seconds: 198,
        title: 'Snap-In Release Clips & Vertical Reveal Tuning',
        caption:
          'Set the drawer onto the extended steel runners and push firmly until both locking clips click. Use the thumb wheel beneath the clip to raise or lower the front ±2mm.',
        tip: 'Squeeze both underside orange triggers simultaneously whenever you need to lift the drawer out for cleaning.',
        frame: VANSTRO_IMAGES.b15InteriorJoinery,
      },
    ],
  },
  {
    id: 'dtc-6-way-hinge-alignment',
    code: 'VG-03',
    category: 'hardware',
    categoryLabel: 'Drawers & Hardware',
    title: 'DTC 6-Way Soft-Close Hinge Calibration & Door Reveal Tuning',
    summary:
      'Eliminate crooked door gaps in under three minutes. Exact screw-by-screw reference for side-to-side, height, and depth alignment across all Shaker doors.',
    durationLabel: '03:54',
    durationSeconds: 234,
    buildTime: '5 min tune',
    difficulty: 'Beginner',
    applicableSkus: 'All VanStro Kitchen & Vanity Doors',
    thumbnail: VANSTRO_IMAGES.videoHingeCalibration,
    linkedProductName: 'DTC Soft-Close Hardware (Standard on All Cabinets)',
    linkedProductPrice: 'Included Free',
    toolsNeeded: ['#2 Phillips hand screwdriver (avoid impact drivers)'],
    includedInBox: [
      'Factory-bored 35mm hinge cups & European soft-close arms',
      'Pre-mounted cam-adjust cruciform mounting plates',
    ],
    pdfManualId: 'man-dtc-hardware',
    chapters: [
      {
        id: 'ch-h1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Front Screw: Left / Right Overlay Alignment',
        caption:
          'Turn the screw closest to the cabinet door clockwise to pull the door away from the hinge side, or counter-clockwise to close center gaps on double doors.',
        tip: 'Always use a manual #2 Phillips screwdriver — power drills can over-rotate the cam eccentric.',
        frame: VANSTRO_IMAGES.videoHingeCalibration,
      },
      {
        id: 'ch-h2',
        timestamp: '01:30',
        seconds: 90,
        title: 'Rear Screw: In / Out Depth Adjustment',
        caption:
          'Rotate the rear eccentric screw to move the door tighter against the cabinet bumpers or forward to sit flush with adjacent drawer fronts.',
        tip: 'Leave 1.5mm clearance for silicone door bumpers so the soft-close piston engages smoothly.',
        frame: VANSTRO_IMAGES.b15WhiteFront,
      },
      {
        id: 'ch-h3',
        timestamp: '02:45',
        seconds: 165,
        title: 'Plate Screws: Vertical Up / Down Height Leveling',
        caption:
          'Loosen the top and bottom mounting plate screws half a turn, slide the door up or down to match neighboring top edges, and re-snug firmly.',
        tip: 'Adjust vertical alignment only after cabinets are leveled and screwed together on the wall.',
        frame: VANSTRO_IMAGES.b15GreyFront,
      },
    ],
  },
  {
    id: 'wall-cabinet-assembly-mounting',
    code: 'VG-04',
    category: 'wall',
    categoryLabel: 'Wall & Corner',
    title: 'Wall Cabinet Assembly & Ledger-Board Mounting (W12–W36)',
    summary:
      'How to assemble upper ¾" birch plywood wall boxes and hang a dead-level upper run solo using a temporary 1×3 ledger board and 3" structural cabinet screws.',
    durationLabel: '07:15',
    durationSeconds: 435,
    buildTime: '18 min build',
    difficulty: 'Intermediate',
    applicableSkus: 'W1230–W3630, W3036, W3618, WDC2430',
    thumbnail: VANSTRO_IMAGES.videoWallMounting,
    linkedProductName: 'Wall Cabinet W3030 (30" × 30" × 12")',
    linkedProductPrice: '$274.50 CAD',
    toolsNeeded: [
      'Stud finder & 4-ft spirit level',
      'Temporary straight 1×3 wood ledger board',
      'Cordless drill + 3" washer-head cabinet screws',
      'Two face-frame bar clamps',
    ],
    includedInBox: [
      '¾" birch plywood top, bottom, sides, and full structural back panel',
      '2 adjustable ¾" plywood shelves + metal locking pins',
      'DTC 6-way soft-close hinges & Shaker doors',
    ],
    pdfManualId: 'man-wall-series',
    chapters: [
      {
        id: 'ch-w1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Assemble Upper Carcass & Check Full ¾" Back',
        caption:
          'Unlike thin 1/8" hardboard backs, VanStro wall cabinets lock into a full ¾" birch plywood frame that holds washer-head screws anywhere along the wall studs.',
        tip: 'Leave doors off the hinges until all wall cabinets are anchored to studs — it cuts lifting weight by 35%.',
        frame: VANSTRO_IMAGES.wallCabinetShaker,
      },
      {
        id: 'ch-w2',
        timestamp: '02:35',
        seconds: 155,
        title: 'Mark 54" Datum Line & Anchor Ledger Rail',
        caption:
          'Measure 54" up from the highest point of your kitchen floor (34½" base + 1½" counter + 18" backsplash) and screw a level 1×3 ledger rail into wall studs.',
        tip: 'Resting cabinets on the ledger rail frees both hands for clamping stiles and driving mounting screws.',
        frame: VANSTRO_IMAGES.videoWallMounting,
      },
      {
        id: 'ch-w3',
        timestamp: '05:00',
        seconds: 300,
        title: 'Clamp Adjacent Face Frames & Anchor to Studs',
        caption:
          'Clamp adjacent cabinet stiles flush, pre-drill behind the hinge plates with a 3/32" bit, join boxes with 2½" trim screws, then drive four 3" cabinet screws into studs.',
        tip: 'Remove the ledger board and patch the small pilot holes before installing your tile backsplash.',
        frame: VANSTRO_IMAGES.heroKitchen,
      },
    ],
  },
  {
    id: 'lazy-susan-corner-cabinet',
    code: 'VG-05',
    category: 'wall',
    categoryLabel: 'Wall & Corner',
    title: 'Lazy Susan Corner Base (LS36) & Bi-Fold Hinge Setup',
    summary:
      'Master the L-shaped corner box build, revolving tray shelf height indexing, and 165° + bi-fold door hinge pairing so corner doors clear adjacent handles cleanly.',
    durationLabel: '08:20',
    durationSeconds: 500,
    buildTime: '25 min build',
    difficulty: 'Intermediate',
    applicableSkus: 'LS36, BBC36, WDC2430, WDC2436',
    thumbnail: VANSTRO_IMAGES.cabinetCraftsmanship,
    linkedProductName: 'Corner Lazy Susan Base LS36',
    linkedProductPrice: '$589.00 CAD',
    toolsNeeded: ['Cordless drill', 'Rubber mallet', 'Framing square', '#2 Phillips bit'],
    includedInBox: [
      'L-shaped ¾" birch plywood corner panels & reinforced corner cleats',
      '2 kidney-shaped revolving wood trays & center steel pole',
      '165° wide-opening hinges + bi-fold center leaf hinges',
    ],
    pdfManualId: 'man-corner-series',
    chapters: [
      {
        id: 'ch-c1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Build the L-Notch Corner Box & Toe-Kick',
        caption:
          'Assemble the two full-depth rear panels first to establish a true 90° spine, then lock in the shorter 24" wing panels and recessed toe-kick.',
        tip: 'Always install corner cabinets first in an L- or U-shaped kitchen layout and build outward.',
        frame: VANSTRO_IMAGES.videoCarcassAssembly,
      },
      {
        id: 'ch-c2',
        timestamp: '03:50',
        seconds: 230,
        title: 'Seat Revolving Kidney Trays Before Countertops',
        caption:
          'Drop both solid trays into the box before locking the top rail so you never struggle to angle trays through the finished opening.',
        tip: 'Test full 360° spin clearance before screwing adjacent base cabinets to the LS36.',
        frame: VANSTRO_IMAGES.cabinetCraftsmanship,
      },
      {
        id: 'ch-c3',
        timestamp: '06:10',
        seconds: 370,
        title: 'Install 165° & Bi-Fold Hinges',
        caption:
          'Attach the 165° hinges to the primary cabinet stile and link the secondary door leaf using the zero-protrusion bi-fold hinges.',
        tip: 'Keep a 3mm gap between the folded doors so painted Shaker edges never rub.',
        frame: VANSTRO_IMAGES.videoHingeCalibration,
      },
    ],
  },
  {
    id: 'tall-pantry-cabinet-assembly',
    code: 'VG-06',
    category: 'tall',
    categoryLabel: 'Tall & Pantry',
    title: 'Tall Pantry Cabinet Assembly (84" / 90" / 96") & Roll-Out Trays',
    summary:
      'Two-person workflow for building full-height ¾" birch plywood pantry towers, squaring tall side walls, and spacing optional pull-out storage drawers.',
    durationLabel: '07:48',
    durationSeconds: 468,
    buildTime: '22 min build',
    difficulty: 'Intermediate',
    applicableSkus: 'WP1884, WP2484, WP2490, WP2496, OC3084',
    thumbnail: VANSTRO_IMAGES.tallPantryShaker,
    linkedProductName: 'Tall Pantry Cabinet WP2484 (24" × 84" × 24")',
    linkedProductPrice: '$748.00 CAD',
    toolsNeeded: [
      'Cordless drill & #2 Robertson bit',
      'Rubber mallet',
      '4-ft level & wood shims',
      'Helper for upright tilting',
    ],
    includedInBox: [
      'Full-length ¾" birch plywood vertical panels & fixed center divider',
      '4 adjustable ¾" shelves + locking steel support clips',
      'Upper & lower Shaker doors with 6-way DTC soft-close hinges',
    ],
    pdfManualId: 'man-base-series',
    chapters: [
      {
        id: 'ch-t1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Horizontal Floor Build & Fixed Center Shelf',
        caption:
          'Assemble tall pantries lying flat on padded cardboard. Lock the fixed middle deck first — it acts as the structural spine preventing side-panel bow.',
        tip: 'Check ceiling height clearance before tilting a 96" tall pantry upright (requires ~99" diagonal clearance).',
        frame: VANSTRO_IMAGES.tallPantryShaker,
      },
      {
        id: 'ch-t2',
        timestamp: '04:15',
        seconds: 255,
        title: 'Plumb Shimming & Stud Anchoring',
        caption:
          'Shim beneath the recessed toe-kick until front stiles read dead-plumb vertically, then anchor top and mid rails securely into wall studs.',
        tip: 'Align the upper pantry door bottom edge with your adjacent wall cabinets for a clean architectural line.',
        frame: VANSTRO_IMAGES.videoWallMounting,
      },
    ],
  },
  {
    id: 'bathroom-vanity-assembly-plumbing',
    code: 'VG-07',
    category: 'vanity',
    categoryLabel: 'Bathroom Vanities',
    title: 'Bathroom Vanity Assembly (24"–66") & Plumbing Cutout Prep',
    summary:
      'Step-by-step assembly for single and double-sink VanStro Shaker bathroom vanities, including clean P-trap / supply valve hole sizing and silicone countertop sealing.',
    durationLabel: '05:30',
    durationSeconds: 330,
    buildTime: '15 min build',
    difficulty: 'Beginner',
    applicableSkus: 'V24, V30, V36, V42, V48, V60, V66 (White & Grey)',
    thumbnail: VANSTRO_IMAGES.bathroomVanity,
    linkedProductName: 'Shaker Bathroom Vanity 48" (24"–66" Series)',
    linkedProductPrice: '$615.00 CAD',
    toolsNeeded: [
      'Cordless drill + hole saw kit (1½" & 2½")',
      'Tape measure & pencil',
      '100% clear neutral-cure silicone',
      'Rubber mallet',
    ],
    includedInBox: [
      'Moisture-resistant ¾" birch plywood vanity box & open-back utility rail',
      'Solid wood dovetail side drawers with DTC soft-close undermount glides',
      'Baked-enamel MDF Shaker doors (humidity warp resistant)',
    ],
    pdfManualId: 'man-vanity-series',
    chapters: [
      {
        id: 'ch-v1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Assemble Vanity Carcass & Drawers',
        caption:
          'Build the 21"-deep vanity carcass identically to our kitchen bases. Install the side drawer banks before positioning against the plumbing wall.',
        tip: 'All VanStro vanities use moisture-sealed birch plywood boxes and high-density MDF Shaker fronts built for humid bathrooms.',
        frame: VANSTRO_IMAGES.bathroomVanity,
      },
      {
        id: 'ch-v2',
        timestamp: '02:45',
        seconds: 165,
        title: 'Transfer Plumbing Centerlines & Dry-Fit',
        caption:
          'Measure hot/cold stub-outs and drain center from the floor and side wall, drill neat oversize holes if needed, level the vanity, and run a thin bead of silicone before setting your stone top.',
        tip: 'Verify drawer clearance around P-trap piping before tightening wall mounting screws.',
        frame: VANSTRO_IMAGES.b15InteriorJoinery,
      },
    ],
  },
  {
    id: 'crown-moulding-toekick-trim',
    code: 'VG-08',
    category: 'install',
    categoryLabel: 'Measure & Install',
    title: 'Crown Moulding, Toe-Kick & Filler Strip Finishing',
    summary:
      'Give your RTA kitchen a seamless custom-millwork look: scribing wall fillers, pinning matching toe-kick strips, and cutting clean 45° Shaker crown corners.',
    durationLabel: '06:10',
    durationSeconds: 370,
    buildTime: 'Pro Finish',
    difficulty: 'Intermediate',
    applicableSkus: 'CM8, TK8, BF3, WF3, SCRIBE8, PNL-END',
    thumbnail: VANSTRO_IMAGES.shakerMouldingsTrim,
    linkedProductName: 'Shaker Crown Moulding, Fillers & Toe-Kick Trim',
    linkedProductPrice: 'From $34.00 CAD',
    toolsNeeded: [
      'Compound miter saw (80-tooth finish blade)',
      '18-gauge brad nailer or trim hammer',
      'Color-matched touch-up wax stick',
    ],
    includedInBox: [
      'Factory colour-matched 96" Pure White or Light Grey Shaker trim profiles',
      'Pre-finished smooth baked-enamel surfaces ready to cut & pin',
    ],
    pdfManualId: 'man-wall-series',
    chapters: [
      {
        id: 'ch-m1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Scribe Wall Fillers for Uneven Drywall',
        caption:
          'Place a 3" filler strip flush with the cabinet face frame whenever a door or drawer sits next to a wall — this guarantees handles never strike baseboards or trim.',
        tip: 'Always leave at least 1½" filler clearance beside refrigerators and corner walls.',
        frame: VANSTRO_IMAGES.shakerMouldingsTrim,
      },
      {
        id: 'ch-m2',
        timestamp: '03:15',
        seconds: 195,
        title: 'Pin Toe-Kick & Miter Shaker Crown Moulding',
        caption:
          'Attach a 1×2 nailer strip flush along the top of your upper cabinets, then pin pre-mitered crown moulding into the nailer for an effortless gap-free ceiling finish.',
        tip: 'Pre-glue outside 45° miter corners on your workbench with CA glue before lifting the crown run.',
        frame: VANSTRO_IMAGES.cabinetHardwarePulls,
      },
    ],
  },
  {
    id: 'measure-kitchen-for-3d-layout',
    code: 'VG-09',
    category: 'install',
    categoryLabel: 'Measure & Install',
    title: 'How to Measure Your Kitchen Walls for a Free 3D Layout',
    summary:
      'Five quick measurements in 10 minutes — wall lengths, ceiling height, window casings, and appliance centerlines — everything VanStro needs to prepare your 3D design & itemized quote.',
    durationLabel: '04:50',
    durationSeconds: 290,
    buildTime: '10 min prep',
    difficulty: 'Beginner',
    applicableSkus: 'Whole Kitchen Projects · Free 3D Layout & Quote',
    thumbnail: VANSTRO_IMAGES.dealerMeasuring,
    linkedProductName: 'Free 3D Kitchen Layout & Itemized Cabinet Quote',
    linkedProductPrice: 'Free · 24h Turnaround',
    toolsNeeded: ['25-ft tape measure', 'Graph paper or smartphone sketch', 'Pen'],
    includedInBox: [
      'Submit rough wall dimensions directly to VanStro for a full 3D rendering',
      'Receive exact SKU list, flat-pack carton count, and national CAD pricing',
    ],
    pdfManualId: 'man-measuring-guide',
    chapters: [
      {
        id: 'ch-k1',
        timestamp: '00:00',
        seconds: 0,
        title: 'Sketch Walls & Record Overall Corner-to-Corner Widths',
        caption:
          'Draw a simple top-down outline of your walls, measuring total wall width at countertop height (36" off floor) in inches.',
        tip: 'Measure in inches only (e.g. 124" instead of 10 ft 4 in) to match standard cabinet widths cleanly.',
        frame: VANSTRO_IMAGES.dealerMeasuring,
      },
      {
        id: 'ch-k2',
        timestamp: '02:15',
        seconds: 135,
        title: 'Mark Windows, Plumbing Center & Appliance Widths',
        caption:
          'Measure from the nearest corner to the center of your sink drain, stove centerline (typically 30"), and fridge opening (typically 36"). Note ceiling height in three spots.',
        tip: 'Include window trim casing in your window width so upper cabinets never overlap trim.',
        frame: VANSTRO_IMAGES.heroKitchen,
      },
    ],
  },
];

export const ASSEMBLY_STAGES: AssemblyStage[] = [
  {
    stepNumber: '01',
    title: 'Unbox & Lay Out on Flat-Pack Mat',
    timeRange: '2 min',
    description:
      'Open the corrugated VanStro box flat to create a scratch-free workbench. All ¾" birch plywood panels are pre-machined with CNC dado grooves and cam-lock bushings.',
    proTip: 'Every cabinet ships with its exact DTC hardware bag labeled inside the carton — no sorting across multiple boxes.',
    image: VANSTRO_IMAGES.b15FlatpackBox,
  },
  {
    stepNumber: '02',
    title: 'Lock ¾" Birch Plywood Carcass',
    timeRange: '5 min',
    description:
      'Slot the side walls, bottom deck, and full ¾" structural back frame together, then secure cam-locks and corner brackets with a #2 Phillips or Robertson bit.',
    proTip: 'Adding a light bead of PVA wood glue in the dado channels creates a permanent commercial-grade bond.',
    image: VANSTRO_IMAGES.videoCarcassAssembly,
  },
  {
    stepNumber: '03',
    title: 'Assemble Solid Wood Dovetail Drawer',
    timeRange: '4 min',
    description:
      'Interlock the ⅝" solid wood French dovetail sides with a rubber mallet, slide in the plywood bottom, and click the drawer onto the concealed DTC soft-close runners.',
    proTip: 'Check for the dual audible click at the front locking clips to confirm full undermount engagement.',
    image: VANSTRO_IMAGES.videoDovetailDrawer,
  },
  {
    stepNumber: '04',
    title: 'Snap Door & Calibrate 6-Way Hinges',
    timeRange: '4 min',
    description:
      'Clip the baked-enamel Shaker door onto the factory-mounted DTC hinge plates and make micro quarter-turns for uniform 1/8" reveals.',
    proTip: 'Hold off on final door calibration until adjacent cabinets are leveled and clamped together in place.',
    image: VANSTRO_IMAGES.videoHingeCalibration,
  },
];

export const ASSEMBLY_TOOLKIT: ToolkitItem[] = [
  {
    id: 'tool-drill',
    name: 'Cordless Drill (#2 Phillips / Robertson Bit)',
    spec: 'Clutch set to 4–6',
    purpose: 'Secures cam-locks, corner brackets, and wall mounting screws cleanly.',
    required: true,
  },
  {
    id: 'tool-mallet',
    name: 'Soft-Face Rubber Mallet',
    spec: '16 oz white/rubber head',
    purpose: 'Taps dado joints and French dovetail corners flush without marring enamel.',
    required: true,
  },
  {
    id: 'tool-screwdriver',
    name: 'Manual #2 Phillips Screwdriver',
    spec: 'Hand-turn precision',
    purpose: 'Fine-tunes DTC 6-way concealed hinges without over-torquing cam eccentrics.',
    required: true,
  },
  {
    id: 'tool-glue',
    name: 'PVA Wood Glue (Carpenter’s Glue)',
    spec: 'Optional · Recommended',
    purpose: 'Adds permanent shear strength along dado grooves and dovetail corners.',
    required: false,
  },
  {
    id: 'tool-level',
    name: '4-ft Spirit Level & Face-Frame Clamps',
    spec: 'For installation phase',
    purpose: 'Keeps wall and base cabinet runs level across uneven floors and studs.',
    required: false,
  },
];

export const INCLUDED_IN_EVERY_BOX = [
  'Pre-drilled ¾" (18mm) solid furniture-grade birch plywood panels',
  'Full ¾" plywood back frame (no flimsy ¼" hardboard)',
  'DTC concealed 6-way soft-close hinges (100,000-cycle rated)',
  'Full-extension concealed undermount soft-close drawer glides',
  'Cam-locks, steel corner L-brackets, shelf pins & bumpers',
];

export const COMPANION_PDF_MANUALS: PdfAssemblyManual[] = [
  {
    id: 'man-base-series',
    docCode: 'VS-MAN-BASE-2026',
    title: 'Base & Tall Cabinet Assembly Manual (B09–B36, SB36, WP Series)',
    appliesTo: 'All Standard Base, Sink Base & Pantry Cabinets',
    pages: '14 pages',
    fileSize: '2.4 MB PDF',
    updated: 'Rev 2026.2',
    sections: [
      '01. Flat-Pack Parts & Hardware Inventory Table',
      '02. Dado Carcass & Cam-Lock Tightening Sequence',
      '03. Toe-Kick Recessed Frame & Leveling Shims',
      '04. Solid Wood French Dovetail Drawer Build',
      '05. B15 Single-Door Reversible Swing & Hinge Tuning',
    ],
    keySpecs: [
      { label: 'Carcass Thickness', value: '¾" (18mm) Birch Plywood' },
      { label: 'Average Build Time', value: '12–15 minutes / unit' },
      { label: 'Recommended Torque', value: 'Drill Clutch 4–6 (Low Speed)' },
      { label: 'Support Desk', value: '1-855-826-7876 (Winnipeg)' },
    ],
  },
  {
    id: 'man-dtc-hardware',
    docCode: 'VS-MAN-DTC-2026',
    title: 'DTC 6-Way Soft-Close Hinge & Undermount Glide Adjustment Sheet',
    appliesTo: 'All VanStro Kitchen Cabinets & Bathroom Vanities',
    pages: '6 pages',
    fileSize: '1.1 MB PDF',
    updated: 'Rev 2026.1',
    sections: [
      '01. Lateral Overlay Screw (±2.5mm Left / Right)',
      '02. Eccentric Depth Screw (+3mm / -1mm In / Out)',
      '03. Vertical Mounting Plate Slotted Height Adjustment',
      '04. Undermount Drawer Clip Release & Front Tilt Dial',
    ],
    keySpecs: [
      { label: 'Hinge Rating', value: '100,000+ Open/Close Cycles' },
      { label: 'Glide Load Rating', value: '75 lb Dynamic Full-Extension' },
      { label: 'Required Tool', value: 'Manual #2 Phillips Only' },
      { label: 'Warranty Coverage', value: '12-Month Local Replacement' },
    ],
  },
  {
    id: 'man-wall-series',
    docCode: 'VS-MAN-WALL-2026',
    title: 'Wall Cabinet Assembly, Ledger Mounting & Crown Moulding Guide',
    appliesTo: 'W1230–W3642 Upper Cabinets & Shaker Trim Profiles',
    pages: '12 pages',
    fileSize: '2.1 MB PDF',
    updated: 'Rev 2026.2',
    sections: [
      '01. Finding High Floor Spot & Setting 54" Datum Line',
      '02. Temporary 1×3 Ledger Rail Installation',
      '03. Clamping Adjacent Face Frames & Stud Screw Placement',
      '04. Crown Moulding Nailer Strip & 45° Miter Reference',
    ],
    keySpecs: [
      { label: 'Recommended Screw', value: '3" #10 Washer-Head Cabinet Screw' },
      { label: 'Standard Upper Height', value: '54" from finished floor to bottom' },
      { label: 'Back Panel Support', value: 'Full ¾" Birch Plywood Frame' },
      { label: 'Shelf Load Rating', value: '200 lb Static (¾" Plywood)' },
    ],
  },
  {
    id: 'man-corner-series',
    docCode: 'VS-MAN-CRN-2026',
    title: 'Corner Lazy Susan (LS36) & Blind Base (BBC36) Assembly Guide',
    appliesTo: 'LS36, BBC36, WDC2430, WDC2436 Corner Units',
    pages: '10 pages',
    fileSize: '1.8 MB PDF',
    updated: 'Rev 2026.1',
    sections: [
      '01. 90° Rear Spine Squaring & Corner Brace Installation',
      '02. Kidney Shelf Pole Height Setting Before Top Rail Lock',
      '03. 165° Wide-Throw & Bi-Fold Center Hinge Pairing',
      '04. Blind Base Pull-Distance & Filler Clearance Chart',
    ],
    keySpecs: [
      { label: 'Wall Footprint (LS36)', value: '36" × 36" Corner Span' },
      { label: 'Door Hardware', value: '165° + Bi-Fold Included' },
      { label: 'Build Time', value: '25 minutes' },
      { label: 'Minimum Filler (BBC)', value: '3" Stile Clearance' },
    ],
  },
  {
    id: 'man-vanity-series',
    docCode: 'VS-MAN-VAN-2026',
    title: 'Bathroom Vanity Assembly & Plumbing Cutout Specification (24"–66")',
    appliesTo: 'All Pure White & Light Grey Shaker Bathroom Vanities',
    pages: '8 pages',
    fileSize: '1.5 MB PDF',
    updated: 'Rev 2026.2',
    sections: [
      '01. 21"-Deep Moisture-Resistant Plywood Box Build',
      '02. Standard Drain & Supply Valve Centerline Reference',
      '03. Double-Sink 60" & 66" Multi-Box Joining Diagram',
      '04. Silicone Countertop Bedding & Mirror Clearance',
    ],
    keySpecs: [
      { label: 'Vanity Depth / Height', value: '21" Depth × 34½" Height' },
      { label: 'Available Widths', value: '24", 30", 36", 42", 48", 60", 66"' },
      { label: 'Humidity Protection', value: 'High-Density MDF Baked Enamel' },
      { label: 'Pickup Ready', value: 'Same/Next Day at 856 Century St' },
    ],
  },
  {
    id: 'man-measuring-guide',
    docCode: 'VS-MAN-MEAS-2026',
    title: 'Homeowner Kitchen Measuring Worksheet for Free 3D Design',
    appliesTo: 'L-Shape, U-Shape, Galley & Island Remodel Projects',
    pages: '4 pages',
    fileSize: '890 KB PDF',
    updated: 'Rev 2026.2',
    sections: [
      '01. Printable Inch-Grid Floor Plan Sketch Sheet',
      '02. Measuring Wall Widths, Ceiling Heights & Floor Slope',
      '03. Plumbing, Electrical & Vent Centerline Checklist',
      '04. Appliance Cutout Width Reference (Fridge, Range, Dishwasher)',
    ],
    keySpecs: [
      { label: 'Measurement Unit', value: 'Inches Only (Nearest 1/8")' },
      { label: '3D Design Fee', value: 'Free with VanStro Quote' },
      { label: 'Turnaround', value: 'Within 1 Business Day' },
      { label: 'Submit To', value: 'support@vanstro.ca' },
    ],
  },
];

export const VIDEO_GUIDE_FAQS: VideoFaqItem[] = [
  {
    question: 'Do I need professional carpentry experience to assemble VanStro RTA cabinets?',
    answer:
      'No. Every VanStro cabinet panel is CNC-machined at the factory with pre-drilled cam-lock holes, dado grooves, and pre-bored 35mm hinge cups. Most homeowners assemble their first base cabinet (such as the B15) in 15–20 minutes and subsequent cabinets in 10–12 minutes using only a cordless drill and rubber mallet.',
  },
  {
    question: 'Should I use wood glue in addition to the cam-locks and screws?',
    answer:
      'Cam-locks and steel corner brackets provide full structural lock on their own, and applying a thin bead of standard PVA carpenter’s wood glue along the dado grooves and French dovetail pins adds permanent commercial rigidity. Wipe away any squeeze-out immediately with a damp cloth.',
  },
  {
    question: 'What if a hinge, glide, or panel is damaged during transport or assembly?',
    answer:
      'Every VanStro cabinet is backed by our 12-Month Local Winnipeg Warranty. Call our Winnipeg support desk at 1-855-826-7876 or visit 856 Century Street (Mon–Fri 9 a.m.–5 p.m.) with your SKU code — we stock replacement DTC soft-close hinges, undermount glides, doors, and ¾" birch plywood panels locally for rapid swap.',
  },
  {
    question: 'Can I still request professional delivery or installation if I prefer not to DIY?',
    answer:
      'Yes. While VanStro sells national-priced RTA flat-pack cabinets direct for fast warehouse pickup, you can request a Free 3D Kitchen Layout & Quote and check the option to connect with a local authorized dealer in Winnipeg or your city for delivery and turnkey installation.',
  },
];
