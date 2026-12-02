'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  VIDEO_CATEGORIES,
  VIDEO_GUIDES,
  ASSEMBLY_STAGES,
  ASSEMBLY_TOOLKIT,
  INCLUDED_IN_EVERY_BOX,
  COMPANION_PDF_MANUALS,
  VIDEO_GUIDE_FAQS,
  type VideoGuide,
  type VideoGuideCategory,
  type PdfAssemblyManual,
} from './video-guides-data';
import {
  Phone,
  Play,
  Pause,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
  FileText,
  Download,
  Eye,
  X,
  ArrowRight,
  Clock,
  Wrench,
  Package,
  MapPin,
  Mail,
  Subtitles,
  SkipForward,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

interface VideoGuidesPageProps {
  onOpenQuoteModal?: (productName?: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToB15?: () => void;
  onNavigateToDealer?: () => void;
  isMobileMockup?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function VideoGuidesPage({
  onOpenQuoteModal,
  onNavigateToHome,
  onNavigateToB15,
  onNavigateToDealer,
  isMobileMockup = false,
}: VideoGuidesPageProps) {
  const playerSectionRef = useRef<HTMLElement | null>(null);

  // Active video & interactive chapter player state
  const [activeVideoId, setActiveVideoId] = useState<string>(VIDEO_GUIDES[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5>(1);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);

  // Catalog filter & search state
  const [selectedCategory, setSelectedCategory] = useState<VideoGuideCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive 4-stage build sequence & toolkit checklist
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({
    'tool-drill': true,
    'tool-screwdriver': true,
  });

  // Drawers, modals, and FAQ
  const [detailDrawerVideo, setDetailDrawerVideo] = useState<VideoGuide | null>(null);
  const [previewManual, setPreviewManual] = useState<PdfAssemblyManual | null>(null);
  const [downloadedManualId, setDownloadedManualId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeVideo = useMemo(
    () => VIDEO_GUIDES.find((v) => v.id === activeVideoId) || VIDEO_GUIDES[0],
    [activeVideoId]
  );

  // Determine current chapter based on currentTime
  const activeChapterIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < activeVideo.chapters.length; i++) {
      if (currentTime >= activeVideo.chapters[i].seconds) {
        idx = i;
      }
    }
    return idx;
  }, [activeVideo, currentTime]);

  const activeChapter = activeVideo.chapters[activeChapterIndex] || activeVideo.chapters[0];

  // Smooth interactive playback timer (strictly primitive dependencies)
  const activeVideoDuration = activeVideo.durationSeconds;
  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = Math.round(1000 / playbackSpeed);
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= activeVideoDuration) {
          setIsPlaying(false);
          return activeVideoDuration;
        }
        return prev + 1;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed, activeVideoDuration, activeVideoId]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VIDEO_GUIDES.filter((video) => {
      if (selectedCategory !== 'all' && video.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const haystack =
          `${video.title} ${video.code} ${video.applicableSkus} ${video.categoryLabel} ${video.summary}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VIDEO_GUIDES.length };
    for (const v of VIDEO_GUIDES) {
      counts[v.category] = (counts[v.category] || 0) + 1;
    }
    return counts;
  }, []);

  const readyToolCount = Object.values(checkedTools).filter(Boolean).length;

  const handleSelectVideo = (video: VideoGuide, autoPlay = true, scrollToPlayer = true) => {
    setActiveVideoId(video.id);
    setCurrentTime(0);
    setIsPlaying(autoPlay);
    if (scrollToPlayer && playerSectionRef.current) {
      playerSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToChapter = (seconds: number, autoPlay = true) => {
    setCurrentTime(seconds);
    if (autoPlay) setIsPlaying(true);
  };

  const handleNextChapter = () => {
    const nextIdx = (activeChapterIndex + 1) % activeVideo.chapters.length;
    setCurrentTime(activeVideo.chapters[nextIdx].seconds);
  };

  const handleCycleSpeed = () => {
    setPlaybackSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
  };

  const handleToggleTool = (toolId: string) => {
    setCheckedTools((prev) => ({ ...prev, [toolId]: !prev[toolId] }));
  };

  const handleDownloadManual = (manual: PdfAssemblyManual) => {
    const content = [
      `VANSTRO BUILDING MATERIALS — OFFICIAL ASSEMBLY SPECIFICATION`,
      `Document Code: ${manual.docCode} (${manual.updated})`,
      `Title: ${manual.title}`,
      `Applies To: ${manual.appliesTo}`,
      ``,
      `KEY ENGINEERING SPECIFICATIONS`,
      ...manual.keySpecs.map((s) => `- ${s.label}: ${s.value}`),
      ``,
      `INCLUDED CHAPTERS`,
      ...manual.sections.map((sec) => `  ${sec}`),
      ``,
      `WINNIPEG TECHNICAL SUPPORT & WARRANTY DESK`,
      `VanStro Building Materials — 856 Century Street, Winnipeg, MB R3H 0M5`,
      `Phone: 1-855-826-7876 | Email: support@vanstro.ca | Mon–Fri 9:00 a.m. – 5:00 p.m.`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${manual.docCode}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedManualId(manual.id);
    window.setTimeout(() => {
      setDownloadedManualId((cur) => (cur === manual.id ? null : cur));
    }, 2400);
  };

  const openLinkedManual = (manualId: string) => {
    const found = COMPANION_PDF_MANUALS.find((m) => m.id === manualId);
    if (found) setPreviewManual(found);
  };

  const progressPct = Math.min(100, (currentTime / activeVideo.durationSeconds) * 100);
  const currentStage = ASSEMBLY_STAGES[activeStageIdx] || ASSEMBLY_STAGES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full min-h-screen bg-[#faf9f6] font-sans text-stone-900">
        {/* Top Brand Direct Pickup & Technical Support Bar */}
        <aside
          aria-label="VanStro Winnipeg pickup and technical support notice"
          className="bg-[#002a2a] text-stone-200 border-b border-teal-900/80 text-xs py-2 px-4"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold text-[#f28a0b] whitespace-nowrap">
                VanStro Assembly Support:
              </span>
              <span className="truncate">856 Century Street, Winnipeg</span>
              {!isMobileMockup && (
                <>
                  <span className="hidden md:inline text-stone-500">·</span>
                  <span className="hidden md:inline text-stone-300 whitespace-nowrap">
                    Replacement DTC hardware &amp; ¾&quot; panels stocked locally
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-4 text-xs font-medium shrink-0">
              {!isMobileMockup && (
                <span className="text-stone-300 hidden lg:inline whitespace-nowrap">
                  Mon–Fri, 9:00 a.m. – 5:00 p.m.
                </span>
              )}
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

        {/* Strict 3-Zone Top Bar Navigation (Brand — 5 Concise Links — 1 Primary Action) */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
            {/* Zone 1: Single-element Brand wordmark */}
            <button
              type="button"
              onClick={() => onNavigateToHome?.()}
              className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#003f3f] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-md bg-[#003f3f] text-white flex items-center justify-center font-serif text-base font-bold">
                V
              </span>
              <span>VanStro</span>
            </button>

            {/* Zone 2: 5 concise single-line nav links */}
            {!isMobileMockup && (
              <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-stone-600">
                <button
                  type="button"
                  onClick={() => onNavigateToHome?.()}
                  className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Kitchen Cabinets
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToB15?.()}
                  className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Base Cabinet B15
                </button>
                <a
                  href="#video-library"
                  className="text-[#003f3f] border-b-2 border-[#f28a0b] pb-0.5 whitespace-nowrap shrink-0"
                >
                  Video Guides
                </a>
                <a
                  href="#pdf-manuals"
                  className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
                >
                  PDF Manuals
                </a>
                <a
                  href="#support-desk"
                  className="hover:text-[#003f3f] transition-colors whitespace-nowrap shrink-0"
                >
                  Winnipeg Support
                </a>
              </nav>
            )}

            {/* Zone 3: 1 Primary Brand Storefront Action */}
            <div className="flex items-center shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenQuoteModal?.('Free 3D Kitchen Layout & Quote')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#003f3f] hover:bg-[#002e2e] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request 3D Quote</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#f28a0b]" />
              </motion.button>
            </div>
          </div>
        </header>

        {/* SECTION 1: EDITORIAL WORKSHOP HERO & INTERACTIVE CHAPTERED PLAYER STAGE */}
        <section
          ref={playerSectionRef}
          id="featured-player"
          className="bg-white border-b border-stone-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {/* Breadcrumb & unboxed metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-6">
              <button
                type="button"
                onClick={() => onNavigateToHome?.()}
                className="hover:text-[#003f3f] transition-colors cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#003f3f] font-semibold">Video Guides &amp; Assembly Hub</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{VIDEO_GUIDES.length} Step-by-Step Tutorials</span>
            </div>

            <div
              className={`grid gap-8 items-stretch ${
                isMobileMockup ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-10'
              }`}
            >
              {/* Left Column (5 Cols): Workshop Proposition, Proof Metrics & Actions */}
              <div
                className={`${
                  isMobileMockup ? '' : 'lg:col-span-5'
                } flex flex-col justify-between gap-6`}
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#003f3f]">
                    <span>VanStro Official Library</span>
                    <span className="text-stone-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-stone-600">CNC Pre-Drilled RTA System</span>
                  </div>

                  <h1
                    className={`font-serif font-bold tracking-tight text-stone-900 leading-[1.12] [text-wrap:balance] ${
                      isMobileMockup ? 'text-3xl' : 'text-3xl sm:text-4xl lg:text-[2.6rem]'
                    }`}
                  >
                    Assemble ¾&quot; Birch Plywood Cabinets in 15 Minutes.
                  </h1>

                  <p className="text-[15px] leading-relaxed text-stone-600 max-w-xl">
                    Every VanStro kitchen cabinet and bathroom vanity ships flat-packed with factory
                    dado grooves, pre-installed cam-locks, and DTC 6-way soft-close hardware. Follow
                    our chaptered video tutorials from unboxing to final door reveal calibration.
                  </p>

                  {/* Primary & Secondary CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#f28a0b] hover:bg-[#d97706] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>Pause Guide</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>{currentTime > 0 ? 'Resume Guide' : 'Play Featured Guide'}</span>
                        </>
                      )}
                    </motion.button>

                    <a
                      href="#pdf-manuals"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-stone-300 bg-white hover:border-[#003f3f] text-stone-800 hover:text-[#003f3f] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-4 h-4 text-[#003f3f]" />
                      <span>Download PDF Sheets</span>
                    </a>
                  </div>
                </div>

                {/* Tabular Proof Ledger (Unboxed hairline separation, zero card-in-card) */}
                <div className="pt-6 border-t border-stone-200 grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-lg sm:text-xl font-bold text-[#003f3f] tabular-nums">
                      12–15 min
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">Avg. Box Assembly</div>
                  </div>
                  <div className="border-l border-stone-200 pl-4">
                    <div className="text-lg sm:text-xl font-bold text-[#003f3f] tabular-nums">
                      2 Tools
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">Drill &amp; Rubber Mallet</div>
                  </div>
                  <div className="border-l border-stone-200 pl-4">
                    <div className="text-lg sm:text-xl font-bold text-[#003f3f] tabular-nums">
                      100% CNC
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">Pre-Drilled Joinery</div>
                  </div>
                </div>
              </div>

              {/* Right Column (7 Cols): Interactive Chaptered Video Player Stage */}
              <div className={`${isMobileMockup ? '' : 'lg:col-span-7'} flex flex-col`}>
                <div className="rounded-xl border border-stone-200 bg-stone-950 overflow-hidden shadow-sm flex flex-col h-full">
                  {/* Top Metadata Header inside Player */}
                  <div className="px-4 py-2.5 bg-stone-900 border-b border-stone-800 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-bold text-[#f28a0b] shrink-0">
                        {activeVideo.code}
                      </span>
                      <span className="text-stone-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-stone-100 font-semibold truncate">
                        {activeVideo.title}
                      </span>
                    </div>
                    <span className="font-mono text-stone-400 tabular-nums shrink-0">
                      {formatSeconds(currentTime)} / {activeVideo.durationLabel}
                    </span>
                  </div>

                  {/* 16:9 Cinema Frame with Live Chapter Visual & Measured Contrast Scrim */}
                  <div className="relative aspect-video w-full bg-stone-950 overflow-hidden group">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeVideo.id}-${activeChapter.id}`}
                        initial={{ opacity: 0.25 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeChapter.frame}
                          alt={`${activeVideo.title} — ${activeChapter.title}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 800px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                          priority
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Measured Scrim for guaranteed >= 4.5:1 caption contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 pointer-events-none" />

                    {/* Center Play / Pause Hit Target */}
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Pause assembly video' : 'Play assembly video'}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                          isPlaying
                            ? 'bg-black/45 text-white opacity-0 group-hover:opacity-100'
                            : 'bg-[#f28a0b] text-white shadow-lg scale-100 hover:scale-105'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-6 h-6" />
                        ) : (
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        )}
                      </span>
                    </button>

                    {/* On-Screen Step Instruction Overlay (Toggleable Captions) */}
                    {showCaptions && (
                      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 pointer-events-none">
                        <div className="bg-stone-950/85 backdrop-blur-sm border border-white/10 rounded-lg px-3.5 py-2.5 text-white space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-stone-300">
                            <span className="font-mono text-[#f28a0b] tabular-nums">
                              Step {activeChapterIndex + 1} of {activeVideo.chapters.length} ·{' '}
                              {activeChapter.timestamp}
                            </span>
                            <span className="truncate font-semibold text-white">
                              {activeChapter.title}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-stone-200 leading-snug line-clamp-2">
                            {activeChapter.caption}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Interactive Scrubber & Transport Controls */}
                  <div className="bg-stone-900 px-4 py-3 space-y-3">
                    {/* Scrubber Bar */}
                    <div className="space-y-1.5">
                      <input
                        type="range"
                        min={0}
                        max={activeVideo.durationSeconds}
                        value={currentTime}
                        onChange={(e) => setCurrentTime(Number(e.target.value))}
                        aria-label="Seek video timeline"
                        className="w-full h-1.5 accent-[#f28a0b] bg-stone-700 rounded-lg cursor-pointer"
                      />
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-300">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setIsPlaying((p) => !p)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-white font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>Pause</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Play</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={handleNextChapter}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            title="Skip to next chapter"
                          >
                            <SkipForward className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Next Step</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setCurrentTime(0);
                              setIsPlaying(false);
                            }}
                            className="p-1.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
                            title="Restart video"
                            aria-label="Restart video"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowCaptions((c) => !c)}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              showCaptions
                                ? 'bg-[#003f3f] text-white'
                                : 'bg-stone-800 text-stone-400 hover:text-stone-200'
                            }`}
                          >
                            <Subtitles className="w-3.5 h-3.5" />
                            <span>Steps</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleCycleSpeed}
                            className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono tabular-nums text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            title="Change playback speed"
                          >
                            {playbackSpeed}x
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Chapter Jump Buttons */}
                    <div
                      className={`grid gap-1.5 pt-1 border-t border-stone-800 ${
                        isMobileMockup ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {activeVideo.chapters.map((chapter, idx) => {
                        const isCurrent = idx === activeChapterIndex;
                        return (
                          <button
                            key={chapter.id}
                            type="button"
                            onClick={() => handleJumpToChapter(chapter.seconds, true)}
                            className={`text-left px-2.5 py-2 rounded-md border text-xs transition-colors flex items-center gap-2 min-w-0 cursor-pointer ${
                              isCurrent
                                ? 'bg-[#003f3f] border-teal-600/70 text-white'
                                : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700 hover:text-white'
                            }`}
                          >
                            <span
                              className={`font-mono tabular-nums text-[11px] shrink-0 ${
                                isCurrent ? 'text-[#f28a0b] font-bold' : 'text-stone-500'
                              }`}
                            >
                              {chapter.timestamp}
                            </span>
                            <span className="truncate font-medium">{chapter.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Conversion Bar Beneath Stage (Links Video -> Real Product / Guide Sheet) */}
                  <div className="bg-[#faf9f6] border-t border-stone-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] text-stone-500">Featured Cabinet in This Guide</div>
                      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-stone-900">
                        <span className="truncate">{activeVideo.linkedProductName}</span>
                        {activeVideo.linkedProductPrice && (
                          <>
                            <span className="text-stone-300" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#003f3f] tabular-nums whitespace-nowrap">
                              {activeVideo.linkedProductPrice}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDetailDrawerVideo(activeVideo)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-white hover:border-[#003f3f] text-stone-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#003f3f]" />
                        <span>Written Steps</span>
                      </button>

                      {activeVideo.isB15Link && onNavigateToB15 ? (
                        <button
                          type="button"
                          onClick={() => onNavigateToB15()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>View B15 Details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#f28a0b]" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenQuoteModal?.(activeVideo.linkedProductName)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Quote This Cabinet</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#f28a0b]" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Subtle playback progress hairline */}
                  <div className="h-0.5 w-full bg-stone-200">
                    <div
                      className="h-full bg-[#f28a0b] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FILTERABLE VIDEO GUIDE LIBRARY */}
        <section id="video-library" className="py-12 sm:py-16 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            {/* Header & Search Row */}
            <div
              className={`flex gap-5 justify-between ${
                isMobileMockup ? 'flex-col' : 'flex-col md:flex-row md:items-end'
              }`}
            >
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#003f3f]">
                  Complete Assembly &amp; Installation Catalogue
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                  Browse Video Guides by Cabinet Series
                </h2>
              </div>

              {/* Search by SKU or Topic */}
              <div className={`relative ${isMobileMockup ? 'w-full' : 'w-full md:w-80'}`}>
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU or topic (e.g. B15, Hinge, LS36)..."
                  aria-label="Search video guides by cabinet SKU or topic"
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003f3f] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Category Filter Segmented Bar */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-stone-200/70 rounded-xl w-fit max-w-full">
              {VIDEO_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#003f3f] shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="ml-1.5 text-stone-400 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Video Guide Grid (Uniform 16:9 Cards, Zero Pill Sandwiches) */}
            {filteredVideos.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-xl p-10 text-center space-y-3">
                <p className="text-base font-semibold text-stone-900">
                  No video guides matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-sm text-stone-500">
                  Try searching by cabinet series code such as B15, W3030, LS36, Vanity, or DTC
                  Hinge.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#003f3f] text-white text-xs font-bold hover:bg-[#002e2e] transition-colors cursor-pointer"
                >
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  isMobileMockup ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {filteredVideos.map((video) => {
                  const isActive = video.id === activeVideoId;
                  return (
                    <article
                      key={video.id}
                      className={`group bg-white rounded-xl border transition-all duration-200 flex flex-col overflow-hidden ${
                        isActive
                          ? 'border-[#003f3f] ring-1 ring-[#003f3f]/20 shadow-sm'
                          : 'border-stone-200 hover:border-stone-300 hover:-translate-y-0.5 hover:shadow-sm'
                      }`}
                    >
                      {/* 16:9 Media Thumbnail Trigger */}
                      <button
                        type="button"
                        onClick={() => handleSelectVideo(video, true, true)}
                        className="relative aspect-video w-full bg-stone-900 overflow-hidden text-left cursor-pointer focus-visible:outline-none"
                      >
                        <Image
                          src={video.thumbnail}
                          alt={video.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                        {/* Play affordance */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                              isActive
                                ? 'bg-[#f28a0b] text-white'
                                : 'bg-stone-950/75 text-white group-hover:bg-[#f28a0b]'
                            }`}
                          >
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </span>
                        </div>

                        {/* Bottom corner code & duration (clean high-contrast tabular readouts) */}
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white">
                          <span className="font-semibold tracking-tight">
                            {isActive ? 'Now Playing · ' : ''}
                            {video.code}
                          </span>
                          <span className="bg-black/75 px-2 py-0.5 rounded tabular-nums">
                            {video.durationLabel}
                          </span>
                        </div>
                      </button>

                      {/* Card Body — Strict Field Order & Unboxed Metadata */}
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                            <span className="font-semibold text-[#003f3f]">
                              {video.categoryLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{video.buildTime}</span>
                            <span aria-hidden="true">·</span>
                            <span>{video.difficulty}</span>
                          </div>

                          <h3 className="text-base font-bold text-stone-900 leading-snug group-hover:text-[#003f3f] transition-colors">
                            <button
                              type="button"
                              onClick={() => handleSelectVideo(video, true, true)}
                              className="text-left cursor-pointer"
                            >
                              {video.title}
                            </button>
                          </h3>

                          <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">
                            {video.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-stone-100">
                          <div className="text-xs text-stone-500 truncate">
                            <span className="font-semibold text-stone-700">Models: </span>
                            <span className="font-mono">{video.applicableSkus}</span>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleSelectVideo(video, true, true)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003f3f] hover:text-[#f28a0b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>{isActive ? 'Playing Above' : 'Watch Guide'}</span>
                            </button>

                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setDetailDrawerVideo(video)}
                                className="text-xs font-semibold text-stone-600 hover:text-stone-900 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Steps &amp; Tools
                              </button>
                              <button
                                type="button"
                                onClick={() => openLinkedManual(video.pdfManualId)}
                                className="text-xs font-semibold text-stone-600 hover:text-[#003f3f] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>PDF</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: 4-STAGE BUILD SEQUENCE & INTERACTIVE PRE-BUILD TOOLKIT */}
        <section id="build-sequence" className="py-12 sm:py-16 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#003f3f]">
                Standard VanStro RTA Workflow
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight [text-wrap:balance]">
                Four Predictable Stages. Zero Specialty Machinery.
              </h2>
              <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                Every VanStro kitchen and vanity cabinet shares the same factory-machined dado and
                cam-lock architecture—once you build your first unit, the rest of the room moves
                rapidly.
              </p>
            </div>

            <div
              className={`grid gap-8 items-start ${
                isMobileMockup ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-10'
              }`}
            >
              {/* Left (7 Cols): Interactive 4-Stage Visual Sequence */}
              <div className={`${isMobileMockup ? '' : 'lg:col-span-7'} space-y-5`}>
                {/* Stage Selector Tabs */}
                <div
                  className={`grid gap-2 ${
                    isMobileMockup ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {ASSEMBLY_STAGES.map((stage, idx) => {
                    const active = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.stepNumber}
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#003f3f] border-[#003f3f] text-white'
                            : 'bg-[#faf9f6] border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className={active ? 'text-[#f28a0b] font-bold' : 'text-stone-400'}>
                            {stage.stepNumber}
                          </span>
                          <span className={active ? 'text-stone-300' : 'text-stone-500'}>
                            {stage.timeRange}
                          </span>
                        </div>
                        <div className="mt-1.5 text-xs font-bold leading-snug line-clamp-2">
                          {stage.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Showcase Frame */}
                <div className="rounded-xl border border-stone-200 overflow-hidden bg-[#faf9f6]">
                  <div className="relative aspect-video w-full bg-stone-900">
                    <Image
                      src={currentStage.image}
                      alt={currentStage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 720px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                      <span className="font-mono font-bold text-[#003f3f]">
                        Stage {currentStage.stepNumber} of 04
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#f28a0b]" />
                        <span>Estimated time: {currentStage.timeRange}</span>
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900">{currentStage.title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {currentStage.description}
                    </p>
                    <div className="pt-3 border-t border-stone-200 text-xs text-stone-700 leading-relaxed">
                      <span className="font-bold text-[#003f3f]">Workshop Tip: </span>
                      {currentStage.proTip}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right (5 Cols): Interactive Pre-Build Toolkit Checklist + Box Contents */}
              <div
                className={`${
                  isMobileMockup ? '' : 'lg:col-span-5'
                } rounded-xl border border-stone-200 bg-[#faf9f6] p-5 sm:p-6 space-y-6`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-[#003f3f]" />
                      <h3 className="text-base font-bold text-stone-900">
                        Pre-Build Tool Checklist
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#003f3f] tabular-nums">
                      {readyToolCount} / {ASSEMBLY_TOOLKIT.length} Ready
                    </span>
                  </div>

                  {/* Clean tabular readiness bar */}
                  <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#003f3f] transition-all duration-200"
                      style={{
                        width: `${(readyToolCount / ASSEMBLY_TOOLKIT.length) * 100}%`,
                      }}
                    />
                  </div>

                  <p className="text-xs text-stone-500">
                    Check off what you already have on hand before picking up your cartons at 856
                    Century St.
                  </p>
                </div>

                {/* Checkable Tool Rows */}
                <div className="divide-y divide-stone-200 border-y border-stone-200">
                  {ASSEMBLY_TOOLKIT.map((tool) => {
                    const checked = Boolean(checkedTools[tool.id]);
                    return (
                      <label
                        key={tool.id}
                        className="flex items-start gap-3 py-3 cursor-pointer select-none"
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => handleToggleTool(tool.id)}
                          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            checked
                              ? 'bg-[#003f3f] border-[#003f3f] text-white'
                              : 'bg-white border-stone-300 hover:border-[#003f3f]'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <div
                          onClick={() => handleToggleTool(tool.id)}
                          className="min-w-0 flex-1 space-y-0.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-sm font-semibold ${
                                checked ? 'text-stone-500 line-through' : 'text-stone-900'
                              }`}
                            >
                              {tool.name}
                            </span>
                            <span className="text-[11px] text-stone-500 whitespace-nowrap">
                              {tool.spec}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 leading-snug">{tool.purpose}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {/* Included Hardware Summary */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#003f3f]">
                    <Package className="w-4 h-4 text-[#f28a0b]" />
                    <span>Included Free Inside Every VanStro Carton</span>
                  </div>
                  <ul className="space-y-1.5">
                    {INCLUDED_IN_EVERY_BOX.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#003f3f] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: COMPANION PDF ASSEMBLY MANUALS LEDGER */}
        <section id="pdf-manuals" className="py-12 sm:py-16 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-semibold text-[#003f3f]">
                  Printable Companion Documentation
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                  PDF Assembly Manuals &amp; Hardware Sheets
                </h2>
                <p className="text-sm text-stone-600">
                  Prefer a printed checklist on your workbench? Preview specs in-browser or download
                  any companion assembly sheet matched to our video chapters.
                </p>
              </div>
              <span className="text-xs font-mono text-stone-500 tabular-nums">
                {COMPANION_PDF_MANUALS.length} Documents · Updated 2026
              </span>
            </div>

            {/* Clean Architectural Ledger (No Nested Boxes) */}
            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-200 overflow-hidden">
              {COMPANION_PDF_MANUALS.map((manual) => {
                const isDownloaded = downloadedManualId === manual.id;
                return (
                  <div
                    key={manual.id}
                    className={`p-4 sm:p-5 flex gap-4 justify-between transition-colors hover:bg-stone-50/80 ${
                      isMobileMockup ? 'flex-col' : 'flex-col md:flex-row md:items-center'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-bold text-[#003f3f]">{manual.docCode}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{manual.pages}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{manual.fileSize}</span>
                        <span aria-hidden="true">·</span>
                        <span>{manual.updated}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-stone-900">
                        {manual.title}
                      </h3>
                      <p className="text-xs text-stone-500">{manual.appliesTo}</p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewManual(manual)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-white hover:border-[#003f3f] text-stone-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#003f3f]" />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadManual(manual)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isDownloaded
                            ? 'bg-emerald-700 text-white'
                            : 'bg-[#003f3f] hover:bg-[#002e2e] text-white'
                        }`}
                      >
                        {isDownloaded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Downloaded</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5 text-[#f28a0b]" />
                            <span>Download</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: CONVERSION BRIDGE — SHOP DIRECT OR REQUEST FREE 3D LAYOUT + WINNIPEG TECH DESK */}
        <section id="support-desk" className="bg-[#003f3f] text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div
              className={`grid gap-8 items-stretch ${
                isMobileMockup ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-10'
              }`}
            >
              {/* Left (7 Cols): Ready to Build or Plan Your Kitchen? */}
              <div
                className={`${
                  isMobileMockup ? '' : 'lg:col-span-7'
                } flex flex-col justify-between gap-6`}
              >
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#f28a0b] tracking-wide">
                    VanStro Brand Storefront &amp; Design Support
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
                    Confident in the Build? Start Your Cabinet Order or Get a Free 3D Layout.
                  </h2>
                  <p className="text-sm sm:text-[15px] text-teal-100/90 leading-relaxed max-w-xl">
                    Every VanStro kitchen cabinet and bathroom vanity carries consistent national
                    CAD pricing with same-day or next-day flat-pack pickup at our Winnipeg
                    warehouse. Prefer delivery or installation? Request a free 3D design and we can
                    also connect you with a local authorized dealer.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal?.('Whole Kitchen 3D Design & Quote')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#f28a0b] hover:bg-[#d97706] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Free 3D Kitchen Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateToHome?.()}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Shop In-Stock Catalog</span>
                  </button>

                  {onNavigateToB15 && (
                    <button
                      type="button"
                      onClick={() => onNavigateToB15()}
                      className="inline-flex items-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-semibold text-teal-100 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Base Cabinet B15 ($308.21)</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right (5 Cols): Winnipeg Technical & Warranty Desk */}
              <div
                className={`${
                  isMobileMockup ? '' : 'lg:col-span-5'
                } rounded-xl bg-[#002d2d] border border-teal-800/80 p-6 flex flex-col justify-between gap-5`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f28a0b]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>12-Month Local Winnipeg Warranty &amp; Tech Support</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Stuck Mid-Assembly? Talk to Our Winnipeg Warehouse Desk.
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-100/80 leading-relaxed">
                    Need a missing cam-lock, hinge calibration tip, or rapid replacement panel? Call
                    or drop by our Century Street warehouse.
                  </p>
                </div>

                <div className="space-y-2.5 text-sm border-t border-teal-800/80 pt-4">
                  <a
                    href="tel:18558267876"
                    className="flex items-center gap-2.5 text-white hover:text-[#f28a0b] font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#f28a0b] shrink-0" />
                    <span className="tabular-nums">1-855-826-7876 (Toll-Free Canada)</span>
                  </a>
                  <a
                    href="mailto:support@vanstro.ca"
                    className="flex items-center gap-2.5 text-teal-100 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#f28a0b] shrink-0" />
                    <span>support@vanstro.ca</span>
                  </a>
                  <div className="flex items-start gap-2.5 text-teal-100/85 text-xs">
                    <MapPin className="w-4 h-4 text-[#f28a0b] shrink-0 mt-0.5" />
                    <span>
                      856 Century Street, Winnipeg, MB R3H 0M5 · Mon–Fri 9:00 a.m. – 5:00 p.m.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: ASSEMBLY FAQ ACCORDION */}
        <section id="assembly-faq" className="py-12 sm:py-16 bg-[#faf9f6] border-b border-stone-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#003f3f]">
                Common RTA Assembly Questions
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                Assembly &amp; Hardware FAQ
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-200 overflow-hidden">
              {VIDEO_GUIDE_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-stone-50/70 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-stone-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#003f3f]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="px-5 pb-5 text-sm text-stone-600 leading-relaxed"
                        >
                          {item.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BRAND MAIN SITE FOOTER */}
        <footer className="bg-stone-950 text-stone-400 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <span className="w-6 h-6 rounded bg-[#003f3f] text-white flex items-center justify-center font-serif text-xs">
                  V
                </span>
                <span>VanStro Building Materials</span>
              </div>
              <p className="text-xs text-stone-400">
                856 Century Street, Winnipeg, MB R3H 0M5 · 1-855-826-7876 · support@vanstro.ca
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
              <button
                type="button"
                onClick={() => onNavigateToHome?.()}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Brand Homepage
              </button>
              <button
                type="button"
                onClick={() => onNavigateToB15?.()}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Base Cabinet B15
              </button>
              <a href="#pdf-manuals" className="hover:text-white transition-colors">
                PDF Manuals
              </a>
              {onNavigateToDealer && (
                <button
                  type="button"
                  onClick={() => onNavigateToDealer()}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Local Dealer Installation
                </button>
              )}
            </div>
          </div>
        </footer>

        {/* SLIDE-OVER DRAWER: WRITTEN STEP-BY-STEP GUIDE & PARTS LIST */}
        <AnimatePresence>
          {detailDrawerVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
              onClick={() => setDetailDrawerVideo(null)}
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
              >
                <div className="sticky top-0 z-10 bg-white border-b border-stone-200 px-5 py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-mono font-bold text-[#003f3f]">
                      {detailDrawerVideo.code} · {detailDrawerVideo.durationLabel} ·{' '}
                      {detailDrawerVideo.buildTime}
                    </div>
                    <h3 className="text-base font-bold text-stone-900 truncate">
                      {detailDrawerVideo.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailDrawerVideo(null)}
                    aria-label="Close guide drawer"
                    className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-6 flex-1">
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {detailDrawerVideo.summary}
                  </p>

                  {/* Clickable Chapters */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-[#003f3f]">
                      Step-by-Step Video Chapters
                    </h4>
                    <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden">
                      {detailDrawerVideo.chapters.map((ch, idx) => (
                        <div key={ch.id} className="p-4 bg-white space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-mono font-bold text-[#f28a0b] tabular-nums">
                              {String(idx + 1).padStart(2, '0')} · {ch.timestamp}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveVideoId(detailDrawerVideo.id);
                                handleJumpToChapter(ch.seconds, true);
                                setDetailDrawerVideo(null);
                                playerSectionRef.current?.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'start',
                                });
                              }}
                              className="text-xs font-semibold text-[#003f3f] hover:text-[#f28a0b] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              <span>Play Step</span>
                            </button>
                          </div>
                          <div className="text-sm font-bold text-stone-900">{ch.title}</div>
                          <p className="text-xs text-stone-600 leading-relaxed">{ch.caption}</p>
                          <p className="text-xs text-stone-500 pt-1">
                            <span className="font-semibold text-[#003f3f]">Pro Tip: </span>
                            {ch.tip}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools & Included Hardware */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-stone-900">Tools Required</h4>
                      <ul className="space-y-1.5 text-xs text-stone-600">
                        {detailDrawerVideo.toolsNeeded.map((t) => (
                          <li key={t} className="flex items-start gap-2">
                            <Wrench className="w-3.5 h-3.5 text-[#003f3f] shrink-0 mt-0.5" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-stone-900">Included in Carton</h4>
                      <ul className="space-y-1.5 text-xs text-stone-600">
                        {detailDrawerVideo.includedInBox.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#003f3f] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Drawer Footer Actions */}
                <div className="sticky bottom-0 bg-[#faf9f6] border-t border-stone-200 p-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const manualId = detailDrawerVideo.pdfManualId;
                      setDetailDrawerVideo(null);
                      openLinkedManual(manualId);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white hover:border-[#003f3f] text-xs font-semibold text-stone-800 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#003f3f]" />
                    <span>Companion PDF</span>
                  </button>

                  {detailDrawerVideo.isB15Link && onNavigateToB15 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setDetailDrawerVideo(null);
                        onNavigateToB15();
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#f28a0b] hover:bg-[#d97706] text-white text-xs font-bold cursor-pointer"
                    >
                      <span>View Base Cabinet B15</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const prodName = detailDrawerVideo.linkedProductName;
                        setDetailDrawerVideo(null);
                        onOpenQuoteModal?.(prodName);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#f28a0b] hover:bg-[#d97706] text-white text-xs font-bold cursor-pointer"
                    >
                      <span>Request Quote for This Cabinet</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MODAL: COMPANION PDF MANUAL PREVIEW */}
        <AnimatePresence>
          {previewManual && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setPreviewManual(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl bg-white rounded-xl border border-stone-200 shadow-2xl overflow-hidden"
              >
                <div className="bg-[#003f3f] text-white px-5 py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#f28a0b]">
                      {previewManual.docCode} · {previewManual.pages} · {previewManual.updated}
                    </div>
                    <h3 className="text-base font-bold leading-snug">{previewManual.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewManual(null)}
                    aria-label="Close manual preview"
                    className="p-1.5 rounded-lg text-teal-100 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
                  <div className="text-xs text-stone-500">
                    <span className="font-semibold text-stone-700">Applicable Models: </span>
                    {previewManual.appliesTo}
                  </div>

                  {/* Key Engineering Specs */}
                  <div className="grid grid-cols-2 gap-3 bg-[#faf9f6] p-4 rounded-lg border border-stone-200">
                    {previewManual.keySpecs.map((spec) => (
                      <div key={spec.label}>
                        <div className="text-[11px] text-stone-500">{spec.label}</div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 tabular-nums">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Document Table of Contents */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#003f3f]">
                      Manual Chapters Included
                    </div>
                    <ul className="divide-y divide-stone-100 border border-stone-200 rounded-lg overflow-hidden">
                      {previewManual.sections.map((sec) => (
                        <li key={sec} className="px-3.5 py-2.5 text-xs sm:text-sm text-stone-700">
                          {sec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-xs text-stone-500 flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span>VanStro Winnipeg Technical Desk: 1-855-826-7876</span>
                    <span>856 Century St, Winnipeg</span>
                  </div>
                </div>

                <div className="bg-[#faf9f6] border-t border-stone-200 px-5 py-3.5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewManual(null)}
                    className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:text-stone-900 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadManual(previewManual)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#003f3f] hover:bg-[#002e2e] text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#f28a0b]" />
                    <span>Download Specification Sheet</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
