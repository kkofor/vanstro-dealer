'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  CABINET_PRODUCTS,
  DEALER_HUBS,
  VANITY_PRESETS,
  HOME_TESTIMONIALS,
  FAQS,
  CabinetProduct
} from './catalog-data';
import CabinetHotspots from './cabinet-hotspots';
import WarehouseMap from './warehouse-map';
import QuoteModal from './quote-modal';
import { VANSTRO_IMAGES } from './vanstro-images';
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  ShieldCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Box,
  ShoppingCart,
  Trash2,
  Search,
  X,
  Plus,
  Minus,
  Navigation,
  Star,
  ArrowUpRight,
  Package
} from 'lucide-react';

interface LandingPageProps {
  onOpenQuoteModal?: (productName?: string) => void;
  onNavigateToB15?: () => void;
  onNavigateToDealer?: () => void;
  isMobileMockup?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function LandingPage({
  onOpenQuoteModal,
  onNavigateToB15,
  onNavigateToDealer,
}: LandingPageProps) {
  // Quote modal fallback state
  const [internalQuoteOpen, setInternalQuoteOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string | null>(null);

  // Catalog filter & search state
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'base' | 'wall' | 'tall' | 'vanity' | 'moulding_hardware'
  >('all');
  const [selectedFinishFilter, setSelectedFinishFilter] = useState<'all' | 'white' | 'grey'>('all');
  const [catalogSearch, setCatalogSearch] = useState('');

  // Interactive Vanity Preset Selector (24" to 66")
  const [activeVanitySize, setActiveVanitySize] = useState<string>('48"');
  const activeVanity = VANITY_PRESETS.find((v) => v.size === activeVanitySize) || VANITY_PRESETS[4];

  // Interactive Cart / Order Bag Drawer state (Brand Main Site e-commerce flow)
  const [cartItems, setCartItems] = useState<{ product: CabinetProduct; finish: string; qty: number }[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [pickupHubId, setPickupHubId] = useState<string>('winnipeg');
  const [drawerFulfillment, setDrawerFulfillment] = useState<'pickup' | 'dealer_delivery'>('pickup');
  const [drawerName, setDrawerName] = useState('');
  const [drawerPhone, setDrawerPhone] = useState('');
  const [drawerSubmitted, setDrawerSubmitted] = useState(false);

  const selectedPickupHub = DEALER_HUBS.find((d) => d.id === pickupHubId) || DEALER_HUBS[0];

  // Inline Whole-Kitchen Quote & Free 3D Design Form state
  const [inlineLayout, setInlineLayout] = useState<'L-Shape' | 'U-Shape' | 'Galley' | 'Island'>('L-Shape');
  const [inlineFinish, setInlineFinish] = useState<'Pure White Shaker' | 'Light Grey Shaker'>('Pure White Shaker');
  const [inlineNeedDealerServices, setInlineNeedDealerServices] = useState(false);
  const [inlineName, setInlineName] = useState('');
  const [inlineContact, setInlineContact] = useState('');
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineError, setInlineError] = useState('');

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const openQuote = (itemTitle?: string) => {
    if (onOpenQuoteModal) {
      onOpenQuoteModal(itemTitle);
    } else {
      setSelectedProductForQuote(itemTitle || null);
      setInternalQuoteOpen(true);
    }
  };

  const activeFinishLabel =
    selectedFinishFilter === 'grey' ? 'Light Grey Shaker' : 'Pure White Shaker';

  const addToCart = (product: CabinetProduct, openDrawer = false) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.finish === activeFinishLabel
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.finish === activeFinishLabel
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { product, finish: activeFinishLabel, qty: 1 }];
    });
    setDrawerSubmitted(false);
    if (openDrawer) {
      setShowCartDrawer(true);
    }
  };

  const getProductQtyInCart = (productId: string) =>
    cartItems
      .filter((i) => i.product.id === productId)
      .reduce((acc, item) => acc + item.qty, 0);

  const removeFromCart = (productId: string, finish: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.finish === finish))
    );
  };

  const updateQuantity = (productId: string, finish: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.product.id === productId && i.finish === finish) {
            const newQty = i.qty + delta;
            return newQty > 0 ? { ...i, qty: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as { product: CabinetProduct; finish: string; qty: number }[]
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotalCad = cartItems.reduce(
    (sum, item) => sum + item.product.priceCad * item.qty,
    0
  );

  const filteredProducts = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return CABINET_PRODUCTS.filter((prod) => {
      if (selectedCategory !== 'all' && prod.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const haystack = `${prod.name} ${prod.sku} ${prod.dimensions} ${prod.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, catalogSearch]);

  const handleInlineQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineName.trim() || !inlineContact.trim()) {
      setInlineError('Please enter your name and phone number or email.');
      return;
    }
    setInlineError('');
    setInlineSubmitted(true);
  };

  const handleDrawerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawerName.trim() || !drawerPhone.trim()) return;
    setDrawerSubmitted(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full min-h-screen bg-[#faf9f6] font-sans text-stone-900 pb-16 md:pb-0">
        {/* Top Brand Direct Pickup & Support Bar */}
        <aside
          aria-label="VanStro Winnipeg pickup notice"
          className="bg-[#002a2a] text-stone-200 border-b border-teal-900/80 text-xs py-2 px-4"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold text-[#f28a0b] whitespace-nowrap">
                VanStro Winnipeg Pickup:
              </span>
              <span className="truncate">856 Century Street, Winnipeg</span>
              <span className="hidden md:inline text-stone-500">·</span>
              <span className="hidden md:inline text-stone-300 whitespace-nowrap">
                In-stock RTA cabinets ready same-day or next-day
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium shrink-0">
              <span className="text-stone-300 hidden lg:inline whitespace-nowrap">
                Mon–Fri, 9:00 a.m. – 5:00 p.m.
              </span>
              <a
                href="tel:18558267876"
                className="text-white hover:text-[#f28a0b] transition-colors font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#f28a0b]" />
                <span className="tabular-nums">1-855-826-7876</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Top Bar Navigation (Strict 3-Zone Brand Header: Brand — 5 Links — 1 Primary Action) */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
            {/* Zone 1: Single element Brand wordmark */}
            <a
              href="#hero"
              className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#003f3f] whitespace-nowrap shrink-0"
            >
              <span className="w-7 h-7 rounded-md bg-[#003f3f] text-white flex items-center justify-center font-serif text-base font-bold">
                V
              </span>
              <span>VanStro</span>
            </a>

            {/* Zone 2: 5 Concise single-line brand navigation links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-stone-600">
              <a
                href="#cabinets"
                className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
              >
                Kitchen Cabinets
              </a>
              <a
                href="#vanities"
                className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
              >
                Bathroom Vanities
              </a>
              <a
                href="#construction"
                className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
              >
                ¾&quot; Plywood Build
              </a>
              <a
                href="#pickup-location"
                className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
              >
                Winnipeg Pickup
              </a>
              <a
                href="#faq"
                className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
              >
                FAQ
              </a>
            </nav>

            {/* Zone 3: 1 Primary Brand Storefront Action */}
            <div className="flex items-center shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCartDrawer(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#003f3f] hover:bg-[#002e2e] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="w-4 h-4 text-[#f28a0b]" />
                <span className="tabular-nums">
                  Order Bag ({cartCount})
                  {cartTotalCad > 0 ? ` · $${cartTotalCad.toFixed(0)}` : ''}
                </span>
              </motion.button>
            </div>
          </div>
        </header>

        {/* HERO SECTION: VanStro Brand Main Site — Product-First 12-Col Split */}
        <section id="hero" className="relative bg-stone-100/80 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column (6 cols): Brand Proposition + Direct Category Links + Primary/Secondary CTAs */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {/* Unboxed brand metadata line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#003f3f]">
                    <span>VanStro Building Materials</span>
                    <span aria-hidden="true">·</span>
                    <span>Consistent National Pricing</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#f28a0b]">856 Century St, Winnipeg</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#003f3f] tracking-tight leading-[1.12] text-balance">
                    RTA Kitchen Cabinets &amp; Vanities. Solid ¾&quot; Plywood. Ready Today.
                  </h1>

                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
                    Shop ready-to-assemble kitchen cabinets, bathroom vanities (24&quot;–66&quot;), mouldings, and hardware engineered with{' '}
                    <strong className="text-stone-900">¾&quot; birch plywood boxes</strong>,{' '}
                    <strong className="text-stone-900">White &amp; Light Grey Shaker doors</strong>, and DTC soft-close hinges. Pick up flat-packed same-day or next-day in Winnipeg.
                  </p>

                  {/* Primary & Secondary Brand Conversion CTAs */}
                  <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <motion.a
                      href="#cabinets"
                      whileTap={{ scale: 0.985 }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f28a0b] hover:bg-[#d97706] text-white text-sm font-bold shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0"
                    >
                      <span>Shop In-Stock Cabinets</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </motion.a>
                    <button
                      type="button"
                      onClick={() => openQuote()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-[#003f3f] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="w-4 h-4 text-[#f28a0b]" />
                      <span>Request Kitchen Quote &amp; 3D Design</span>
                    </button>
                  </div>

                  {/* Quick Shop-by-Category Shortcuts (Fast Conversion Routing on Brand Homepage) */}
                  <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-stone-500 font-medium mr-1">Jump to:</span>
                    {[
                      { label: 'Base Cabinets', cat: 'base' as const },
                      { label: 'Wall & Tall', cat: 'wall' as const },
                      { label: 'Vanities 24"–66"', cat: 'vanity' as const },
                      { label: 'Mouldings & Hardware', cat: 'moulding_hardware' as const },
                    ].map((quick) => (
                      <a
                        key={quick.label}
                        href="#cabinets"
                        onClick={() => setSelectedCategory(quick.cat)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-[#003f3f] text-stone-700 hover:text-[#003f3f] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        {quick.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* 4 Brand Product & Supply Proof Points */}
                <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-stone-200">
                  <div className="space-y-0.5">
                    <span className="block text-[11px] text-stone-500">Cabinet Box</span>
                    <span className="text-sm font-bold text-stone-900 tabular-nums">¾&quot; Birch Plywood</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[11px] text-stone-500">Shaker Doors</span>
                    <span className="text-sm font-bold text-stone-900">White &amp; Light Grey</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[11px] text-stone-500">In-Stock Pickup</span>
                    <span className="text-sm font-bold text-[#003f3f]">Same or Next Day</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[11px] text-stone-500">Factory Warranty</span>
                    <span className="text-sm font-bold text-stone-900">12-Month Full</span>
                  </div>
                </div>
              </div>

              {/* Right Column (6 cols): Stretched Focal Kitchen Image + Brand Pricing Anchor */}
              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[340px] lg:h-full rounded-2xl overflow-hidden border border-stone-200/90 shadow-lg bg-stone-900">
                  <Image
                    src={VANSTRO_IMAGES.heroKitchen}
                    alt="VanStro RTA Kitchen Cabinets in Pure White and Light Grey Shaker"
                    fill
                    priority
                    className="object-cover"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/15 to-transparent pointer-events-none" />

                  {/* Bottom Brand Value Benchmark Card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-white/70 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-[#003f3f] text-white flex items-center justify-center shrink-0">
                        <Box className="w-5 h-5 text-[#f28a0b]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono font-semibold text-[#f28a0b] tabular-nums">
                          10×10 Shaker Kitchen Benchmark · $3,450–$4,800 CAD
                        </p>
                        <p className="text-xs font-bold text-stone-900 truncate">
                          Consistent national pricing · Pick up flat-packed at 856 Century St
                        </p>
                      </div>
                    </div>
                    <a
                      href="#3d-design"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <span>Quote My Kitchen</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f28a0b]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: 3-Step RTA Mechanism (Brand Main Site Flow) */}
        <section id="how-it-works" className="py-14 sm:py-16 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                  How VanStro RTA Works
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003f3f] tracking-tight mt-0.5 text-balance">
                  From Online Selection to Assembled Kitchen in 3 Simple Steps
                </h2>
                <p className="text-stone-600 text-sm mt-1.5 leading-relaxed">
                  Buy solid ¾&quot; plywood cabinets at transparent national prices—skip custom showroom markups and 8–12 week backorders.
                </p>
              </div>
              <a
                href="#cabinets"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003f3f] hover:text-[#f28a0b] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Browse All In-Stock Units</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="p-6 rounded-2xl bg-stone-50/80 border border-stone-200/90 hover:border-stone-300 transition-colors flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#003f3f] block">
                    01. Choose Online or Ask for a Quote
                  </span>
                  <h3 className="text-lg font-bold text-stone-900">
                    Order Standard Sizes or Send Your Layout
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Add individual base, wall, tall, and vanity boxes directly to your order bag, or send your kitchen measurements for an itemized quote and free 3D design.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs">
                  <span className="text-stone-500">Consistent CAD pricing</span>
                  <a
                    href="#cabinets"
                    className="font-bold text-[#003f3f] hover:text-[#f28a0b] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <span>Shop Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-6 rounded-2xl bg-stone-50/80 border border-stone-200/90 hover:border-stone-300 transition-colors flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#f28a0b] block">
                    02. Pick Up Flat-Packed Boxes
                  </span>
                  <h3 className="text-lg font-bold text-stone-900">
                    Same-Day or Next-Day at 856 Century St
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    When in stock, orders are staged quickly at our Winnipeg warehouse. Compact flat-pack cartons fit cleanly inside an SUV, minivan, or pickup truck.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">Route 90 · Drive-Up Bay</span>
                  <a
                    href="#pickup-location"
                    className="font-bold text-[#003f3f] hover:text-[#f28a0b] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-6 rounded-2xl bg-stone-50/80 border border-stone-200/90 hover:border-stone-300 transition-colors flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#003f3f] block">
                    03. Assemble at Home in 15 Minutes
                  </span>
                  <h3 className="text-lg font-bold text-stone-900">
                    Pre-Drilled Cam-Lock &amp; Dowel Joinery
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Assemble at home using basic household tools and included DTC soft-close hardware. Need delivery or installation? VanStro arranges it through a participating local dealer.
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs">
                  <span className="text-stone-500">12-Month Factory Warranty</span>
                  {onNavigateToB15 ? (
                    <button
                      type="button"
                      onClick={onNavigateToB15}
                      className="font-bold text-[#003f3f] hover:text-[#f28a0b] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      <span>View B15 Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href="#construction"
                      className="font-bold text-[#003f3f] hover:text-[#f28a0b] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                    >
                      <span>See Build Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: ¾" Plywood Engineering Cutaway + Claim-to-Proof Benchmark */}
        <section id="construction" className="py-14 sm:py-18 bg-stone-100/80 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#003f3f]">
                  VanStro Product Engineering · ¾&quot; Birch Plywood
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5 text-balance">
                  Built Solid for Canadian Homes — Zero Particle Board
                </h2>
                <p className="text-stone-600 text-sm mt-1.5 leading-relaxed">
                  Unlike big-box particle-board cabinets that sag under stone countertops and swell near sinks, every VanStro box is milled from furniture-grade ¾&quot; plywood with baked MDF Shaker doors.
                </p>
              </div>
              {onNavigateToB15 && (
                <button
                  type="button"
                  onClick={onNavigateToB15}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-stone-300 hover:border-[#003f3f] text-xs font-bold text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Inspect B15 CAD &amp; Spec Sheet</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#f28a0b]" />
                </button>
              )}
            </div>

            {/* Interactive Cutaway Hotspot Component */}
            <CabinetHotspots />

            {/* Compact Claim-to-Proof Comparison Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200 border border-stone-200 rounded-2xl overflow-hidden">
              {[
                {
                  metric: 'Box & Back Thickness',
                  vanstro: '¾" Solid Birch Plywood',
                  other: '½" Particle Board + ¼" Back',
                },
                {
                  metric: 'Door & Drawer Hardware',
                  vanstro: 'DTC 6-Way Soft-Close Included',
                  other: 'Basic Rollers / Paid Upgrade',
                },
                {
                  metric: 'Drawer Construction',
                  vanstro: '⅝" Solid Wood French Dovetail',
                  other: 'Stapled Melamine / Particle Box',
                },
                {
                  metric: 'Winnipeg Pickup Speed',
                  vanstro: 'Same-Day / Next-Day In-Stock',
                  other: '6–10 Week Factory Backorder',
                },
              ].map((item) => (
                <div key={item.metric} className="bg-white p-4 sm:p-5 space-y-1.5">
                  <span className="text-[11px] font-mono text-stone-500 block">
                    {item.metric}
                  </span>
                  <p className="text-sm font-extrabold text-[#003f3f]">{item.vanstro}</p>
                  <p className="text-[11px] text-stone-400 line-through">
                    Big-Box: {item.other}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: VanStro Product Catalog (Finish-Reactive Photos, SKU Search & Order Bag) */}
        <section id="cabinets" className="py-14 sm:py-18 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Catalog Header & Finish Selector */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
              <div>
                <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                  VanStro Official Catalog · Consistent National Pricing
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003f3f] tracking-tight mt-0.5">
                  Kitchen Cabinets, Bathroom Vanities, Mouldings &amp; Hardware
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  All stocked SKUs are ready for same-day or next-day pickup at 856 Century Street in Winnipeg, or order pickup through an authorized dealer.
                </p>
              </div>

              {/* Finish Switcher */}
              <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl border border-stone-200 shrink-0 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => setSelectedFinishFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selectedFinishFilter === 'all'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  All Finishes
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedFinishFilter('white')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    selectedFinishFilter === 'white'
                      ? 'bg-white text-[#003f3f] shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white border border-stone-300 shrink-0" />
                  <span>Pure White</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedFinishFilter('grey')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    selectedFinishFilter === 'grey'
                      ? 'bg-white text-[#003f3f] shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300 border border-stone-400 shrink-0" />
                  <span>Light Grey</span>
                </button>
              </div>
            </div>

            {/* Category Tabs + Quick SKU/Width Search + Order Bag Trigger */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-6 border-b border-stone-200">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 md:pb-0">
                {[
                  { id: 'all', label: `All (${CABINET_PRODUCTS.length})` },
                  { id: 'base', label: 'Base Cabinets' },
                  { id: 'wall', label: 'Wall Cabinets' },
                  { id: 'tall', label: 'Tall & Pantries' },
                  { id: 'vanity', label: 'Vanities (24"–66")' },
                  { id: 'moulding_hardware', label: 'Mouldings & Hardware' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      selectedCategory === tab.id
                        ? 'bg-[#003f3f] text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="relative flex-1 md:w-56">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search SKU or size (e.g. B15, 36&quot;)"
                    aria-label="Search cabinets by SKU or width"
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-stone-300 bg-stone-50/70 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowCartDrawer(true)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    cartCount > 0
                      ? 'bg-[#f28a0b] text-white hover:bg-[#d97706]'
                      : 'bg-stone-100 text-[#003f3f] hover:bg-stone-200'
                  }`}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span className="tabular-nums">
                    Bag ({cartCount})
                    {cartTotalCad > 0 ? ` · $${cartTotalCad.toFixed(0)}` : ''}
                  </span>
                </button>
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-12 text-center bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                <p className="text-sm font-bold text-stone-800">
                  No products matched &ldquo;{catalogSearch}&rdquo;
                </p>
                <p className="text-xs text-stone-500">
                  Try searching by width (e.g. 15&quot;, 30&quot;, 36&quot;, 48&quot;) or reset filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogSearch('');
                    setSelectedCategory('all');
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#003f3f] text-white text-xs font-bold"
                >
                  Reset Catalog Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => {
                  const qtyAdded = getProductQtyInCart(prod.id);
                  const displayImage =
                    selectedFinishFilter === 'grey' ? prod.imageGrey : prod.imageWhite;
                  const finishNote =
                    prod.category === 'moulding_hardware' && prod.whiteFinish === prod.greyFinish
                      ? prod.whiteFinish
                      : selectedFinishFilter === 'grey'
                      ? prod.greyFinish
                      : selectedFinishFilter === 'white'
                      ? prod.whiteFinish
                      : 'White & Light Grey Shaker';

                  return (
                    <motion.div
                      key={prod.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className={`bg-white rounded-2xl border transition-colors flex flex-col justify-between overflow-hidden group ${
                        prod.isFlagshipB15
                          ? 'border-[#003f3f]/40'
                          : 'border-stone-200/90 hover:border-stone-300'
                      }`}
                    >
                      <div>
                        {/* 4:3 Product Photography */}
                        <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden border-b border-stone-100">
                          <Image
                            src={displayImage}
                            alt={`${prod.name} in ${finishNote}`}
                            fill
                            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            referrerPolicy="no-referrer"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white">
                            <span className="font-mono font-semibold bg-stone-950/70 backdrop-blur-xs px-2 py-0.5 rounded">
                              {prod.dimensions}
                            </span>
                            <span className="font-medium bg-stone-950/70 backdrop-blur-xs px-2 py-0.5 rounded truncate max-w-[140px]">
                              {finishNote}
                            </span>
                          </div>
                        </div>

                        {/* Card Copy & Specs */}
                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                            <span className="font-mono text-[11px] font-semibold text-stone-600">
                              SKU {prod.sku}
                            </span>
                            <span className="text-[11px] font-semibold text-emerald-700">
                              In Stock · Winnipeg
                            </span>
                          </div>

                          <div>
                            <h3 className="text-base font-bold text-stone-900 group-hover:text-[#003f3f] transition-colors leading-snug">
                              {prod.name}
                            </h3>
                            <p className="text-xs text-stone-600 leading-relaxed mt-1">
                              {prod.description}
                            </p>
                          </div>

                          <div className="pt-2.5 border-t border-stone-100 space-y-1 text-[11px] text-stone-600">
                            <div className="flex items-center gap-1.5 text-stone-800 font-semibold">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#003f3f] shrink-0" />
                              <span className="truncate">{prod.boxMaterial}</span>
                            </div>
                            {prod.features.slice(0, 2).map((feat, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-stone-500">
                                <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                <span className="truncate">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Price & Storefront Conversion Actions */}
                      <div className="px-5 pb-5 pt-3.5 border-t border-stone-100 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] text-stone-500 block">National Price</span>
                          <span className="text-lg font-extrabold text-stone-900 tabular-nums">
                            ${prod.priceCad.toFixed(prod.priceCad % 1 === 0 ? 0 : 2)}{' '}
                            <span className="text-[11px] font-normal text-stone-500">CAD</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {prod.isFlagshipB15 && onNavigateToB15 ? (
                            <button
                              type="button"
                              onClick={onNavigateToB15}
                              className="px-3 py-2 rounded-lg border border-[#003f3f] text-[#003f3f] hover:bg-[#003f3f] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
                            >
                              View Details
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openQuote(`${prod.name} (${activeFinishLabel})`)}
                              className="px-3 py-2 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              Quote
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => addToCart(prod, false)}
                            className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                              qtyAdded > 0
                                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                                : 'bg-[#003f3f] text-white hover:bg-[#002e2e]'
                            }`}
                          >
                            {qtyAdded > 0 ? `✓ Added (${qtyAdded})` : '+ Add to Bag'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Interactive Bathroom Vanities Callout (24"–66" Size Selector with Live Pricing) */}
            <div
              id="vanities"
              className="mt-12 rounded-2xl bg-stone-50 border border-stone-200/90 overflow-hidden p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 relative h-64 sm:h-72 rounded-xl overflow-hidden border border-stone-200">
                  <Image
                    src={VANSTRO_IMAGES.bathroomVanity}
                    alt="VanStro Contemporary Shaker Bathroom Vanity with 3/4 inch moisture-sealed plywood box"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-stone-950/75 backdrop-blur-xs px-3.5 py-2 rounded-lg text-xs text-white flex items-center justify-between">
                    <span className="font-semibold">Selected: {activeVanity.label}</span>
                    <span className="font-mono text-[#f28a0b] font-bold tabular-nums">
                      ${activeVanity.priceCad} CAD
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                      Bathroom Vanity Collections · 24&quot; to 66&quot;
                    </p>
                    <h3 className="text-2xl font-extrabold text-[#003f3f] tracking-tight mt-0.5">
                      Moisture-Sealed ¾&quot; Plywood Bathroom Vanities In Stock
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed mt-1.5">
                      Select a vanity width below to check exact dimensions, sink layout, and consistent national pricing in Pure White or Light Grey Shaker.
                    </p>
                  </div>

                  {/* Interactive Size Selector Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {VANITY_PRESETS.map((preset) => {
                      const active = preset.size === activeVanitySize;
                      return (
                        <button
                          key={preset.size}
                          type="button"
                          onClick={() => setActiveVanitySize(preset.size)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#003f3f] text-white border-[#003f3f]'
                              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Selected Vanity Spec Summary */}
                  <div className="p-4 rounded-xl bg-white border border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-[11px] text-stone-500 block">SKU &amp; Dimensions</span>
                      <span className="font-mono font-bold text-stone-900 tabular-nums">
                        {activeVanity.sku} · {activeVanity.dims}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-stone-500 block">Configuration</span>
                      <span className="font-semibold text-stone-900">{activeVanity.config}</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-stone-500 block">VanStro National Price</span>
                      <span className="text-base font-extrabold text-[#003f3f] tabular-nums">
                        ${activeVanity.priceCad} CAD
                      </span>
                    </div>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const matched = CABINET_PRODUCTS.find(
                          (p) => p.id === activeVanity.productId
                        );
                        if (matched) addToCart(matched, true);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#f28a0b]" />
                      <span>Add {activeVanity.size} Vanity to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(`Bathroom Vanity ${activeVanity.label} (${activeVanity.sku})`)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <span>Request Vanity Spec &amp; Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: VanStro Whole-Kitchen Planning & Inline Quick-Quote Engine */}
        <section id="3d-design" className="py-14 sm:py-18 bg-[#003f3f] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-[#002c2c] border border-teal-800/80 p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left (7 cols): Brand Whole-Kitchen Offer */}
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                    VanStro Whole-Kitchen Planning
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight text-balance">
                    Planning a Whole Kitchen? Send Your Measurements for a Quote &amp; Free 3D Design.
                  </h2>
                  <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
                    Share your wall dimensions or rough sketch with VanStro. Receive an itemized national cabinet quote and a complimentary 3D kitchen layout arranged through a participating local dealer—with optional delivery and installation if you need it.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {[
                      {
                        num: '01.',
                        title: 'Itemized SKU Quote',
                        sub: 'Transparent national CAD pricing',
                      },
                      {
                        num: '02.',
                        title: 'Free 3D Kitchen Render',
                        sub: 'Prepared via participating dealer',
                      },
                      {
                        num: '03.',
                        title: 'Flexible Fulfillment',
                        sub: '856 Century pickup or local delivery',
                      },
                    ].map((perk) => (
                      <div
                        key={perk.num}
                        className="p-3.5 rounded-xl bg-[#003f3f]/90 border border-teal-800/70 space-y-1"
                      >
                        <span className="text-[11px] font-mono font-bold text-[#f28a0b]">
                          {perk.num}
                        </span>
                        <p className="text-xs font-bold text-white">{perk.title}</p>
                        <p className="text-[11px] text-teal-200/80">{perk.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-stone-300">
                    <a
                      href="tel:18558267876"
                      className="inline-flex items-center gap-2 font-bold text-white hover:text-[#f28a0b] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#f28a0b]" />
                      <span>VanStro Direct Line: 1-855-826-7876 (Mon–Fri, 9 a.m.–5 p.m.)</span>
                    </a>
                  </div>
                </div>

                {/* Right (5 cols): Embedded 30-Second Brand Kitchen Quote Form */}
                <div className="lg:col-span-5 bg-white text-stone-900 rounded-2xl p-6 shadow-xl border border-stone-200">
                  {inlineSubmitted ? (
                    <div className="py-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-lg font-extrabold text-[#003f3f]">
                          Kitchen Quote Request Received
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Thank you, <strong>{inlineName}</strong>. VanStro has logged your{' '}
                          <strong>
                            {inlineLayout} ({inlineFinish})
                          </strong>{' '}
                          project. Expect your itemized quote and free 3D design follow-up at{' '}
                          <strong>{inlineContact}</strong> within 1 business day.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setInlineSubmitted(false);
                          setInlineName('');
                          setInlineContact('');
                        }}
                        className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-colors"
                      >
                        Start Another Kitchen Quote
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleInlineQuoteSubmit} className="space-y-4">
                      <div className="pb-3 border-b border-stone-200">
                        <h3 className="text-base font-extrabold text-[#003f3f]">
                          Request a Kitchen Quote &amp; Free 3D Design
                        </h3>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          Submitted directly to VanStro · Response within 1 business day
                        </p>
                      </div>

                      {/* Kitchen Layout Selector */}
                      <div className="space-y-1.5">
                        <span className="text-xs font-bold text-stone-700 block">
                          1. Kitchen Layout
                        </span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {(['L-Shape', 'U-Shape', 'Galley', 'Island'] as const).map((shape) => (
                            <button
                              key={shape}
                              type="button"
                              onClick={() => setInlineLayout(shape)}
                              className={`py-2 px-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                                inlineLayout === shape
                                  ? 'bg-[#003f3f] text-white border-[#003f3f]'
                                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                              }`}
                            >
                              {shape}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Finish Selector */}
                      <div className="space-y-1.5">
                        <span className="text-xs font-bold text-stone-700 block">
                          2. Shaker Door Colour
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {(['Pure White Shaker', 'Light Grey Shaker'] as const).map((fin) => (
                            <button
                              key={fin}
                              type="button"
                              onClick={() => setInlineFinish(fin)}
                              className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors flex items-center gap-2 ${
                                inlineFinish === fin
                                  ? 'border-[#003f3f] bg-teal-50/50 text-[#003f3f]'
                                  : 'border-stone-200 text-stone-700 hover:border-stone-300'
                              }`}
                            >
                              <span
                                className={`w-3 h-3 rounded-full border shrink-0 ${
                                  fin.includes('White')
                                    ? 'bg-white border-stone-300'
                                    : 'bg-stone-300 border-stone-400'
                                }`}
                              />
                              <span className="truncate">{fin.replace(' Shaker', '')}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Name & Phone/Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          value={inlineName}
                          onChange={(e) => setInlineName(e.target.value)}
                          placeholder="Your Name *"
                          aria-label="Your Name"
                          className="text-xs px-3 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                        />
                        <input
                          type="text"
                          required
                          value={inlineContact}
                          onChange={(e) => setInlineContact(e.target.value)}
                          placeholder="Phone or Email *"
                          aria-label="Phone or Email"
                          className="text-xs px-3 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                        />
                      </div>

                      <label className="flex items-start gap-2 text-xs text-stone-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={inlineNeedDealerServices}
                          onChange={(e) => setInlineNeedDealerServices(e.target.checked)}
                          className="mt-0.5 rounded border-stone-300 text-[#003f3f] focus:ring-[#003f3f]"
                        />
                        <span>
                          Optional: Connect me with a local dealer for delivery or installation
                        </span>
                      </label>

                      {inlineError && (
                        <p className="text-xs text-red-600 font-semibold">{inlineError}</p>
                      )}

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.985 }}
                        className="w-full py-3 rounded-xl bg-[#f28a0b] hover:bg-[#d97706] text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Send Kitchen Quote Request</span>
                      </motion.button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: VanStro Winnipeg Warehouse Pickup Hub (856 Century Street) + National Reach */}
        <section id="pickup-location" className="py-14 sm:py-18 bg-stone-100/80 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-mono font-semibold text-[#003f3f]">
                  VanStro Head Office &amp; Winnipeg Warehouse
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5">
                  Fast Local Pickup at 856 Century Street, Winnipeg
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  Centrally located off Route 90 near CF Polo Park and Winnipeg Airport. Monday to Friday, 9:00 a.m. to 5:00 p.m.
                </p>
              </div>
            </div>

            {/* Flagship Winnipeg Warehouse Pickup Map & Hours */}
            <WarehouseMap />

            {/* Understated Brand Distribution & Optional Dealer Support Bar */}
            <div className="bg-white rounded-2xl border border-stone-200/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#003f3f]">
                  <Package className="w-4 h-4 text-[#f28a0b]" />
                  <span>Supplying Canada at Consistent National Pricing</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Flagship pickup in <strong>Winnipeg (856 Century St)</strong>, plus participating regional dealer hubs across{' '}
                  <span className="text-stone-800 font-medium">
                    Brandon · Calgary · Saskatoon · Waterloo · Pointe-Claire · Saanich
                  </span>
                  . Delivery and installation are arranged through local dealers on request.
                </p>
              </div>

              {onNavigateToDealer && (
                <button
                  type="button"
                  onClick={onNavigateToDealer}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-stone-50 hover:border-[#003f3f] hover:bg-white text-xs font-bold text-[#003f3f] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                >
                  <span>Need Delivery &amp; Install? Local Dealer Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#f28a0b]" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 7: Verified Product Reviews + FAQ */}
        <section id="faq" className="py-14 sm:py-18 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
            {/* Attributable VanStro Product Proof Strip */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                    Verified VanStro Buyers
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003f3f] tracking-tight mt-0.5">
                    Trusted by Winnipeg Contractors &amp; Homeowners
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-[#f28a0b] text-[#f28a0b]" />
                    ))}
                  </div>
                  <span className="tabular-nums">5.0 / 5.0</span>
                  <span className="font-normal text-stone-500">· ¾&quot; Plywood RTA Supply</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {HOME_TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200/90 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <span className="text-[11px] font-mono font-semibold text-emerald-700 block">
                        {t.outcome}
                      </span>
                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-3 border-t border-stone-200/80 text-xs">
                      <p className="font-bold text-stone-900">{t.author}</p>
                      <p className="text-[11px] text-stone-500 mt-0.5">{t.role}</p>
                      <p className="text-[11px] font-mono text-[#003f3f] mt-1">{t.project}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Accordion (2-Col Editorial Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-stone-200/80">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-mono font-semibold text-[#f28a0b]">
                  Frequently Asked Questions
                </p>
                <h2 className="text-2xl font-extrabold text-[#003f3f] tracking-tight text-balance">
                  Pickup, Assembly, Finishes &amp; Warranty Answers
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Quick answers on picking up flat-packed cabinets at 856 Century Street, turnaround speed, available Shaker colours, and 12-month factory warranty coverage.
                </p>
                <div className="pt-2 space-y-2.5">
                  <a
                    href="tel:18558267876"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#f28a0b]" />
                    <span>Call 1-855-826-7876</span>
                  </a>
                  <p className="text-[11px] text-stone-500">
                    856 Century St · Mon–Fri, 9:00 a.m. – 5:00 p.m.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="rounded-xl border border-stone-200/90 overflow-hidden bg-stone-50/50"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-stone-900 text-sm sm:text-[15px] hover:text-[#003f3f] transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-stone-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#f28a0b]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-2 text-stone-600 text-xs sm:text-sm leading-relaxed border-t border-stone-200/70 bg-white">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Corporate Brand Footer */}
        <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xl font-bold text-white">
                  <span className="w-6 h-6 rounded bg-[#f28a0b] text-white flex items-center justify-center font-serif text-sm font-bold">
                    V
                  </span>
                  <span>VanStro</span>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Canadian building-materials supplier of ready-to-assemble (RTA) kitchen cabinets, bathroom vanities, baseboards, mouldings, and hardware. Solid ¾&quot; plywood boxes with 12-month warranty.
                </p>
                <p className="text-[11px] text-stone-500">www.vanstro.ca · All Rights Reserved</p>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-bold text-white text-xs">Winnipeg Warehouse &amp; Pickup</p>
                <div className="flex items-start gap-2 text-stone-300">
                  <MapPin className="w-4 h-4 text-[#f28a0b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white">856 Century Street</p>
                    <p>Winnipeg, MB R3H 0M5</p>
                    <p className="text-stone-400 mt-0.5">Off Route 90 (Near Polo Park &amp; Airport)</p>
                  </div>
                </div>
                <div className="pt-1">
                  <a
                    href="https://maps.google.com/?q=856+Century+St,+Winnipeg,+MB+R3H+0M5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f28a0b] hover:underline inline-flex items-center gap-1 font-semibold"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions in Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-bold text-white text-xs">Hours &amp; Direct Line</p>
                <div className="flex items-start gap-2 text-stone-300">
                  <Clock className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Monday to Friday</p>
                    <p>9:00 a.m. to 5:00 p.m.</p>
                  </div>
                </div>
                <div className="pt-1 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#f28a0b] shrink-0" />
                  <a href="tel:18558267876" className="font-bold text-white hover:text-[#f28a0b] tabular-nums">
                    1-855-826-7876
                  </a>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-bold text-white text-xs">Product Catalog &amp; Links</p>
                <ul className="space-y-1.5 text-stone-400">
                  <li>
                    <a href="#cabinets" className="hover:text-white transition-colors">
                      Base, Wall &amp; Tall Cabinets
                    </a>
                  </li>
                  <li>
                    <a href="#vanities" className="hover:text-white transition-colors">
                      Bathroom Vanities (24&quot;–66&quot;)
                    </a>
                  </li>
                  <li>
                    <a href="#construction" className="hover:text-white transition-colors">
                      ¾&quot; Plywood Specifications
                    </a>
                  </li>
                  <li>
                    <a href="#pickup-location" className="hover:text-white transition-colors">
                      Winnipeg Pickup Facility
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openQuote()}
                      className="text-[#f28a0b] hover:underline font-bold text-left"
                    >
                      Request Whole-Kitchen Quote →
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-800 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>© 2026 VanStro Global Supply Inc. · 856 Century Street, Winnipeg, MB R3H 0M5.</p>
              <div className="flex items-center gap-3 text-stone-400">
                <span>Pure White Shaker</span>
                <span>·</span>
                <span>Light Grey Shaker</span>
                <span>·</span>
                <span>12-Month Warranty</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Compact Mobile Sticky Conversion Bar (<= 56px, well within 15% cap) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-2 shadow-lg flex items-center justify-between gap-2">
          <a
            href="tel:18558267876"
            className="px-3 py-2.5 rounded-xl border border-stone-300 text-stone-900 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#003f3f]" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => (cartCount > 0 ? setShowCartDrawer(true) : openQuote())}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#f28a0b] text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            {cartCount > 0 ? (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>View Order Bag ({cartCount}) · ${cartTotalCad.toFixed(0)}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Request Kitchen Quote &amp; 3D Design</span>
              </>
            )}
          </button>
        </div>

        {/* Slide-Over Brand Order Bag & Pickup Reservation Drawer */}
        <AnimatePresence>
          {showCartDrawer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setShowCartDrawer(false)}
              className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
              >
                <div className="px-6 py-4 bg-[#003f3f] text-white flex items-center justify-between shrink-0">
                  <div>
                    <h3 className="text-base font-bold">
                      VanStro Order Bag ({cartCount})
                    </h3>
                    <p className="text-[11px] text-teal-200 truncate max-w-[270px]">
                      Consistent national pricing · Flat-packed RTA boxes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCartDrawer(false)}
                    aria-label="Close order bag"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-stone-200 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {drawerSubmitted ? (
                    <div className="text-center py-10 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold text-[#003f3f]">
                        Order Reserved, {drawerName}!
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        Your {cartCount}-unit VanStro order totaling{' '}
                        <strong>${cartTotalCad.toFixed(2)} CAD</strong> has been logged for{' '}
                        <strong>
                          {drawerFulfillment === 'pickup'
                            ? `Pickup at ${selectedPickupHub.address}`
                            : `Local Delivery & Install Coordination (${selectedPickupHub.city})`}
                        </strong>
                        . Stock confirmation will be sent to <strong>{drawerPhone}</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setCartItems([]);
                          setDrawerSubmitted(false);
                          setShowCartDrawer(false);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-[#003f3f] text-white text-xs font-bold"
                      >
                        Done
                      </button>
                    </div>
                  ) : cartItems.length === 0 ? (
                    <div className="text-center py-12 space-y-3">
                      <ShoppingCart className="w-10 h-10 text-stone-300 mx-auto" />
                      <p className="text-sm font-bold text-stone-800">
                        Your order bag is currently empty.
                      </p>
                      <p className="text-xs text-stone-500 max-w-xs mx-auto">
                        Click &ldquo;+ Add to Bag&rdquo; on any kitchen cabinet, bathroom vanity, or hardware pack to build your order or reserve same-day Winnipeg pickup.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCartDrawer(false)}
                        className="px-4 py-2 rounded-lg bg-[#003f3f] text-white text-xs font-bold"
                      >
                        Browse In-Stock Catalog
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="divide-y divide-stone-200">
                        {cartItems.map((item) => (
                          <div
                            key={`${item.product.id}-${item.finish}`}
                            className="py-3.5 flex gap-3"
                          >
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                              <Image
                                src={
                                  item.finish.includes('Grey')
                                    ? item.product.imageGrey
                                    : item.product.imageWhite
                                }
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                referrerPolicy="no-referrer"
                                sizes="56px"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-stone-900 truncate">
                                {item.product.name}
                              </p>
                              <p className="text-[11px] text-stone-500 truncate">
                                {item.product.sku} · {item.finish}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item.product.id, item.finish, -1)
                                    }
                                    aria-label="Decrease quantity"
                                    className="w-6 h-6 rounded border border-stone-300 flex items-center justify-center hover:bg-stone-100"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs font-bold tabular-nums w-5 text-center">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item.product.id, item.finish, 1)
                                    }
                                    aria-label="Increase quantity"
                                    className="w-6 h-6 rounded border border-stone-300 flex items-center justify-center hover:bg-stone-100"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeFromCart(item.product.id, item.finish)
                                    }
                                    aria-label="Remove item"
                                    className="ml-1 text-stone-400 hover:text-red-600"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <span className="text-xs font-extrabold text-stone-900 tabular-nums">
                                  ${(item.product.priceCad * item.qty).toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Checkout Pickup / Fulfillment Choice (At Checkout Only, Not Dealer Branding) */}
                      <div className="space-y-2.5 pt-3 border-t border-stone-200">
                        <label htmlFor="pickup-hub-select" className="text-xs font-bold text-stone-700 block">
                          Pickup / Fulfillment City
                        </label>
                        <select
                          id="pickup-hub-select"
                          value={pickupHubId}
                          onChange={(e) => setPickupHubId(e.target.value)}
                          className="w-full text-xs px-3 py-2.5 border border-stone-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                        >
                          {DEALER_HUBS.map((hub) => (
                            <option key={hub.id} value={hub.id}>
                              {hub.city}, {hub.province} — {hub.isWinnipegHub ? '856 Century St (Warehouse)' : hub.partnerName}
                            </option>
                          ))}
                        </select>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setDrawerFulfillment('pickup')}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-colors ${
                              drawerFulfillment === 'pickup'
                                ? 'border-[#003f3f] bg-teal-50/50 font-bold text-[#003f3f]'
                                : 'border-stone-200 text-stone-600'
                            }`}
                          >
                            Warehouse Pickup
                            <span className="block text-[10px] font-normal text-emerald-700 mt-0.5">
                              {selectedPickupHub.isWinnipegHub ? 'Same / Next Day' : 'Local Hub'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDrawerFulfillment('dealer_delivery')}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-colors ${
                              drawerFulfillment === 'dealer_delivery'
                                ? 'border-[#003f3f] bg-teal-50/50 font-bold text-[#003f3f]'
                                : 'border-stone-200 text-stone-600'
                            }`}
                          >
                            Delivery / Install
                            <span className="block text-[10px] font-normal text-stone-500 mt-0.5">
                              Via local dealer
                            </span>
                          </button>
                        </div>
                      </div>

                      <form
                        id="homepage-order-form"
                        onSubmit={handleDrawerSubmit}
                        className="space-y-2.5 pt-3 border-t border-stone-200"
                      >
                        <span className="text-xs font-bold text-stone-700 block">
                          Contact for Order &amp; Stock Confirmation
                        </span>
                        <input
                          type="text"
                          required
                          value={drawerName}
                          onChange={(e) => setDrawerName(e.target.value)}
                          placeholder="Full Name *"
                          className="w-full text-xs px-3 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                        />
                        <input
                          type="tel"
                          required
                          value={drawerPhone}
                          onChange={(e) => setDrawerPhone(e.target.value)}
                          placeholder="Phone Number (e.g. 204-555-0192) *"
                          className="w-full text-xs px-3 py-2.5 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#003f3f]"
                        />
                      </form>
                    </>
                  )}
                </div>

                {cartItems.length > 0 && !drawerSubmitted && (
                  <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-3 shrink-0">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-stone-600">Subtotal (CAD)</span>
                      <span className="text-xl font-extrabold text-[#003f3f] tabular-nums">
                        ${cartTotalCad.toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="submit"
                      form="homepage-order-form"
                      className="w-full py-3 rounded-xl bg-[#f28a0b] hover:bg-[#d97706] text-white font-bold text-sm transition-colors"
                    >
                      {drawerFulfillment === 'pickup'
                        ? `Reserve Pickup (${selectedPickupHub.city})`
                        : 'Submit Order & Request Delivery Quote'}
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Internal Quote Modal fallback */}
        {!onOpenQuoteModal && (
          <QuoteModal
            isOpen={internalQuoteOpen}
            onClose={() => setInternalQuoteOpen(false)}
            preselectedProduct={selectedProductForQuote}
          />
        )}
      </div>
    </MotionConfig>
  );
}
