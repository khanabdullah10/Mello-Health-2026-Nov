"use client";

import React, {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  FlaskConical,
  MoreHorizontal,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  mostBookedTestsData,
  TEST_CATEGORIES,
  type MostBookedTest,
  type TestCategory,
} from "@/data/mostBookedTestsData";
import {
  EXCEL_CATEGORY_COUNTS,
  EXCEL_DIRECTORY_FILTERS,
  excelLabCatalog,
  type ExcelDirectoryFilter,
  type LabCatalogTest,
} from "@/data/excelLabCatalog";
import { BookModal } from "../layout/BookModal";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const MOST_BOOKED_PAGE_SIZE = 6;
const CATALOG_PAGE_SIZE = 12;

type PaginationToken = number | "ellipsis-start" | "ellipsis-end";

function getPaginationItems(currentPage: number, totalPages: number): PaginationToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }
  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis-end", totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis-start", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [
    1,
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    totalPages,
  ];
}

const QUICK_SEARCH_CHIPS = [
  "CBC",
  "HbA1c",
  "Thyroid",
  "Lipid",
  "Vitamin",
  "Kidney",
  "Liver",
  "Culture",
  "Biopsy",
  "26490",
] as const;

type ViewMode = "mostBooked" | "fullCatalog";
type PriceSort = "default" | "priceAsc" | "priceDesc";

interface DisplayTestCard {
  key: string;
  source: "curated" | "catalog";
  category: string;
  code: string;
  name: string;
  subtitle: string;
  sample: string;
  fasting: string;
  reportTime: string;
  mrp: number | null;
  sr?: number;
  score: number;
}

const CURATED_CATEGORY_COUNTS: Record<TestCategory, number> = (() => {
  const counts = {
    "All Tests": mostBookedTestsData.length,
    "Hematology & Routine": 0,
    "Diabetes & Cardiac": 0,
    "Organ Profiles": 0,
    "Vitamins & Minerals": 0,
    "Hormones & Fertility": 0,
    "Markers & Immunity": 0,
  } satisfies Record<TestCategory, number>;

  for (const test of mostBookedTestsData) {
    counts[test.category] += 1;
  }
  return counts;
})();

function toCuratedCard(test: MostBookedTest, score = 0): DisplayTestCard {
  return {
    key: `curated-${test.id}`,
    source: "curated",
    category: test.category,
    code: test.code,
    name: test.name,
    subtitle: test.note || test.catalogName,
    sample: test.sample,
    fasting: test.fasting,
    reportTime: test.reportTime,
    mrp: test.mrp,
    score,
  };
}

function toCatalogCard(item: LabCatalogTest, score = 0): DisplayTestCard {
  return {
    key: `sr-${item.sr}`,
    source: "catalog",
    category: item.category,
    code: item.code,
    name: item.name,
    subtitle: `Certified Lab Catalog • SR #${item.sr}`,
    sample: item.sample,
    fasting: item.fasting,
    reportTime: item.reportTime,
    mrp: item.mrp,
    sr: item.sr,
    score,
  };
}

function scoreMatch(
  tokens: string[],
  rawQuery: string,
  nameLower: string,
  codeLower: string,
  haystack: string
): number | null {
  if (!tokens.every((tok) => haystack.includes(tok))) return null;
  if (codeLower === rawQuery) return 0;
  if (codeLower.startsWith(rawQuery)) return 1;
  if (nameLower.startsWith(rawQuery)) return 2;
  if (nameLower.includes(rawQuery)) return 3;
  return 4;
}

function formatPriceText(mrp: number | null): string {
  return mrp !== null ? `₹${mrp.toLocaleString("en-IN")}` : "Quote on Request";
}

function sortCards(cards: DisplayTestCard[], sortMode: PriceSort, hasQuery: boolean): DisplayTestCard[] {
  if (sortMode === "default") {
    if (!hasQuery) return cards;
    return [...cards].sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      if (a.source !== b.source) return a.source === "curated" ? -1 : 1;
      return (a.sr ?? 0) - (b.sr ?? 0);
    });
  }

  return [...cards].sort((a, b) => {
    const ap = a.mrp ?? Number.MAX_SAFE_INTEGER;
    const bp = b.mrp ?? Number.MAX_SAFE_INTEGER;
    if (sortMode === "priceAsc") return ap - bp;
    return bp - ap;
  });
}

/**
 * Most Booked Tests & Complete 2,686-Test Lab Directory section.
 * Features unified instant search, non-clipping wrapped filter pills, test Essentials,
 * paginated rendering, and smooth viewport anchoring on collapse.
 */
export function MostBookedTestsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [viewMode, setViewMode] = useState<ViewMode>("mostBooked");
  const [selectedCuratedCat, setSelectedCuratedCat] = useState<TestCategory>("All Tests");
  const [selectedCatalogCat, setSelectedCatalogCat] =
    useState<ExcelDirectoryFilter>("All Catalog Tests");
  const [priceSort, setPriceSort] = useState<PriceSort>("default");

  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  const [currentPage, setCurrentPage] = useState(1);

  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [selectedBookingNote, setSelectedBookingNote] = useState("");

  const [scrollAnchorNonce, setScrollAnchorNonce] = useState(0);

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  useEffect(() => {
    if (scrollAnchorNonce === 0) return;

    let raf1 = 0;
    let raf2 = 0;
    let animFrame = 0;

    // Wait two frames so React commits and lays out the collapsed height before scrolling
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;

        const targetTop = Math.max(
          0,
          Math.round(window.scrollY + el.getBoundingClientRect().top - 96)
        );
        const startY = window.scrollY;
        const delta = targetTop - startY;

        if (Math.abs(delta) < 8) return;

        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced) {
          window.scrollTo({ top: targetTop, behavior: "instant" as ScrollBehavior });
          return;
        }

        const duration = 340;
        const startTime = performance.now();

        const step = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          window.scrollTo({
            top: startY + delta * eased,
            behavior: "instant" as ScrollBehavior,
          });
          if (t < 1) {
            animFrame = requestAnimationFrame(step);
          }
        };

        animFrame = requestAnimationFrame(step);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      cancelAnimationFrame(animFrame);
    };
  }, [scrollAnchorNonce]);

  const anchorToSectionTop = () => {
    setScrollAnchorNonce((n) => n + 1);
  };

  const results = useMemo(() => {
    if (isSearching) {
      const tokens = trimmedQuery.split(/\s+/).filter(Boolean);
      const curatedMatches: DisplayTestCard[] = [];
      const seenCuratedCodes = new Set<string>();

      for (const test of mostBookedTestsData) {
        const hay = `${test.name} ${test.catalogName} ${test.code} ${test.category} ${test.sample}`.toLowerCase();
        const s = scoreMatch(
          tokens,
          trimmedQuery,
          test.name.toLowerCase(),
          test.code.toLowerCase(),
          hay
        );
        if (s !== null) {
          curatedMatches.push(toCuratedCard(test, s));
          if (test.code !== "Pending") {
            seenCuratedCodes.add(test.code.toLowerCase());
          }
        }
      }

      const catalogMatches: DisplayTestCard[] = [];
      for (const item of excelLabCatalog) {
        const s = scoreMatch(
          tokens,
          trimmedQuery,
          item.name.toLowerCase(),
          item.searchCode,
          item.searchText
        );
        if (s !== null) {
          // Keep exact curated matches un-duplicated unless score differs or user didn't already get that exact name+code
          if (
            seenCuratedCodes.has(item.searchCode) &&
            curatedMatches.some(
              (c) =>
                c.code.toLowerCase() === item.searchCode &&
                c.name.toLowerCase().includes(item.name.toLowerCase())
            )
          ) {
            continue;
          }
          catalogMatches.push(toCatalogCard(item, s));
        }
      }

      return sortCards([...curatedMatches, ...catalogMatches], priceSort, true);
    }

    if (viewMode === "fullCatalog") {
      const filtered =
        selectedCatalogCat === "All Catalog Tests"
          ? excelLabCatalog
          : excelLabCatalog.filter((item) => item.category === selectedCatalogCat);

      const mapped = filtered.map((item) => toCatalogCard(item, 0));
      return sortCards(mapped, priceSort, false);
    }

    const filteredCurated = mostBookedTestsData.filter(
      (test) => selectedCuratedCat === "All Tests" || test.category === selectedCuratedCat
    );

    return sortCards(
      filteredCurated.map((t) => toCuratedCard(t, 0)),
      priceSort,
      false
    );
  }, [
    isSearching,
    trimmedQuery,
    viewMode,
    selectedCatalogCat,
    selectedCuratedCat,
    priceSort,
  ]);

  const itemsPerPage = !isSearching && viewMode === "mostBooked" ? MOST_BOOKED_PAGE_SIZE : CATALOG_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(results.length / itemsPerPage));
  const activePage = Math.max(1, Math.min(currentPage, totalPages));
  const pageStart = (activePage - 1) * itemsPerPage;
  const displayedCards = results.slice(pageStart, pageStart + itemsPerPage);
  const rangeStart = results.length === 0 ? 0 : pageStart + 1;
  const rangeEnd = pageStart + displayedCards.length;
  const paginationItems = getPaginationItems(activePage, totalPages);

  const goToPage = (nextPage: number) => {
    const bounded = Math.max(1, Math.min(nextPage, totalPages));
    if (bounded === activePage) return;
    setCurrentPage(bounded);
    anchorToSectionTop();
  };

  const handleBookTest = (card?: DisplayTestCard) => {
    if (card) {
      setSelectedBookingNote(
        `Diagnostic Test: ${card.name} | Code: ${card.code} | MRP: ${formatPriceText(card.mrp)} | Essentials: ${card.sample}, ${card.fasting}, Report ${card.reportTime}`
      );
    } else {
      setSelectedBookingNote("Diagnostic Blood Test Booking (Home Sample Collection)");
    }
    setBookModalOpen(true);
  };

  const handleSwitchMode = (nextMode: ViewMode) => {
    setViewMode(nextMode);
    setCurrentPage(1);
    if (isSearching) {
      setSearchQuery("");
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCuratedCat("All Tests");
    setSelectedCatalogCat("All Catalog Tests");
    setPriceSort("default");
    setCurrentPage(1);
    anchorToSectionTop();
  };

  return (
    <>
      <section
        id="most-booked-tests"
        ref={sectionRef}
        style={{ overflowAnchor: "none" }}
        className="w-full py-20 sm:py-24 bg-containerBg border-t border-stroke/40 scroll-mt-24 overflow-x-hidden"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold font-bricolage text-primary leading-[1.15] tracking-[-0.02em]">
                Most Booked{" "}
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-secondary via-secondary/65 to-transparent text-primary">
                  Tests
                </span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-poppins text-paragraph">
                NABL-accurate results across {excelLabCatalog.length.toLocaleString("en-IN")}+ tests. Transparent MRP pricing, codes, and essentials.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              {/* Directory Mode Segmented Switcher */}
              <div
                role="tablist"
                aria-label="Diagnostic directory view"
                className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full bg-white p-1 border border-stroke/70 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isSearching && viewMode === "mostBooked"}
                  onClick={() => handleSwitchMode("mostBooked")}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold font-poppins transition-all cursor-pointer ${
                    !isSearching && viewMode === "mostBooked"
                      ? "bg-primary text-secondary shadow-xs"
                      : "text-paragraph hover:text-primary"
                  }`}
                >
                  Most Booked ({mostBookedTestsData.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isSearching && viewMode === "fullCatalog"}
                  onClick={() => handleSwitchMode("fullCatalog")}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-semibold font-poppins transition-all cursor-pointer ${
                    !isSearching && viewMode === "fullCatalog"
                      ? "bg-primary text-secondary shadow-xs"
                      : "text-paragraph hover:text-primary"
                  }`}
                >
                  All Lab Tests ({excelLabCatalog.length.toLocaleString("en-IN")})
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleBookTest()}
                className="inline-flex items-center gap-1.5 shrink-0 text-sm font-semibold font-poppins text-primary hover:text-accentGreen transition-colors group cursor-pointer px-2 py-1"
              >
                <span>Book any test</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Optimized Unified Search & Controls Surface */}
          <div className="rounded-2xl bg-white border border-stroke/65 p-4 sm:p-5 shadow-[0_4px_18px_rgba(4,67,64,0.04)] mb-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              {/* Instant Deferred Search Bar */}
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-primary/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && searchQuery) {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }
                  }}
                  placeholder={`Search all ${excelLabCatalog.length.toLocaleString("en-IN")} tests by name, test code (e.g. 28575), sample, or specialty...`}
                  aria-label="Search diagnostic tests by name, code, or specialty"
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-containerBg/65 border border-stroke/70 text-sm font-poppins text-darkBlack placeholder:text-paragraph/60 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-paragraph/70 hover:text-primary hover:bg-stroke/30 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Price Sort Selector */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium font-poppins text-paragraph pl-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-primary/70" />
                  Sort:
                </span>
                <select
                  aria-label="Sort tests by price or relevance"
                  value={priceSort}
                  onChange={(e) => {
                    setPriceSort(e.target.value as PriceSort);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl bg-containerBg/65 border border-stroke/70 px-3.5 py-2.5 text-xs sm:text-sm font-medium font-poppins text-primary focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="default">
                    {isSearching ? "Best Match" : "Recommended Order"}
                  </option>
                  <option value="priceAsc">MRP: Low to High</option>
                  <option value="priceDesc">MRP: High to Low</option>
                </select>
              </div>
            </div>

            {/* Quick Search Chips & Live Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stroke/35">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-paragraph/75 font-poppins mr-1">
                  <Sparkles className="w-3 h-3 text-accentGreen" />
                  Quick Search:
                </span>
                {QUICK_SEARCH_CHIPS.map((chip) => {
                  const activeChip = searchQuery.trim().toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setSearchQuery(activeChip ? "" : chip);
                        setCurrentPage(1);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium font-poppins transition-all border cursor-pointer ${
                        activeChip
                          ? "bg-primary text-secondary border-primary"
                          : "bg-containerBg/75 text-paragraph border-stroke/55 hover:border-primary/45 hover:text-primary"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium font-poppins text-primary">
                {results.length === 0
                  ? "0 tests matched"
                  : isSearching
                  ? `Showing ${rangeStart.toLocaleString("en-IN")}–${rangeEnd.toLocaleString("en-IN")} of ${results.length.toLocaleString("en-IN")} matches`
                  : viewMode === "fullCatalog"
                  ? `Showing ${rangeStart.toLocaleString("en-IN")}–${rangeEnd.toLocaleString("en-IN")} of ${results.length.toLocaleString("en-IN")} lab tests`
                  : `Showing ${rangeStart.toLocaleString("en-IN")}–${rangeEnd.toLocaleString("en-IN")} of ${mostBookedTestsData.length} most booked tests`}
              </span>
            </div>
          </div>

          {/* Complete Unclipped Wrapping Category Pills (Hidden only when global search is active) */}
          {!isSearching && viewMode === "mostBooked" && (
            <div className="relative mb-8">
              <div
                className="flex items-center gap-2 overflow-x-auto pb-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
              {TEST_CATEGORIES.map((category) => {
                const isActive = selectedCuratedCat === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCuratedCat(category);
                      setCurrentPage(1);
                    }}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium font-poppins transition-all border cursor-pointer ${
                      isActive
                        ? "bg-primary text-secondary border-primary shadow-xs"
                        : "bg-white text-paragraph border-stroke/65 hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {category} ({CURATED_CATEGORY_COUNTS[category]})
                  </button>
                );
              })}
              </div>
            </div>
          )}

          {!isSearching && viewMode === "fullCatalog" && (
            <div className="relative mb-8">
              <div
                className="flex items-center gap-2 overflow-x-auto pb-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
              {EXCEL_DIRECTORY_FILTERS.map((category) => {
                const isActive = selectedCatalogCat === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCatalogCat(category);
                      setCurrentPage(1);
                    }}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium font-poppins transition-all border cursor-pointer ${
                      isActive
                        ? "bg-primary text-secondary border-primary shadow-xs"
                        : "bg-white text-paragraph border-stroke/65 hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {category} ({EXCEL_CATEGORY_COUNTS[category].toLocaleString("en-IN")})
                  </button>
                );
              })}
              </div>
            </div>
          )}

          {/* Aligned 3-Column Card Grid with Essentials, Code, and MRP Price */}
          {displayedCards.length === 0 ? (
            <div className="rounded-2xl bg-white border border-stroke/60 p-10 text-center space-y-3">
              <p className="text-base font-medium font-bricolage text-primary">
                No diagnostic tests matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs sm:text-sm font-poppins text-paragraph">
                Try searching by a shorter keyword (e.g., &ldquo;Thyroid&rdquo;, &ldquo;Culture&rdquo;, &ldquo;Biopsy&rdquo;) or exact test code.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-5 py-2 text-xs font-semibold font-poppins hover:bg-secondary hover:text-primary-dark transition-colors cursor-pointer"
              >
                Reset filters &amp; browse tests
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedCards.map((card) => (
                <div
                  key={card.key}
                  className="group flex flex-col justify-between h-full rounded-2xl bg-white border border-stroke/65 p-6 shadow-[0_2px_12px_rgba(4,67,64,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_12px_28px_rgba(4,67,64,0.10)]"
                >
                  <div>
                    {/* Top Row: Category + Code Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-accentGreen font-poppins truncate">
                        {card.category}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold font-mono tracking-wide ${
                          card.mrp !== null
                            ? "bg-primary text-secondary"
                            : "bg-[#f2f5f3] text-paragraph border border-stroke/60"
                        }`}
                      >
                        CODE: {card.code}
                      </span>
                    </div>

                    {/* Test Title */}
                    <h3
                      title={card.name}
                      className="text-lg sm:text-[1.12rem] font-semibold font-bricolage text-primary leading-snug line-clamp-2 min-h-[2.85rem]"
                    >
                      {card.name}
                    </h3>

                    {/* CSV / Excel Reference Subtitle */}
                    <p
                      title={card.subtitle}
                      className="mt-1 text-xs font-poppins text-paragraph/80 truncate"
                    >
                      {card.subtitle}
                    </p>

                    {/* Structured Test Essentials (Sample, Prep/Fasting, Turnaround) */}
                    <div className="mt-4 rounded-xl bg-containerBg/70 border border-stroke/45 px-3.5 py-2.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary/70 font-poppins">
                        <span>Test Essentials</span>
                        <span>{card.source === "curated" ? "Most Booked" : `SR #${card.sr}`}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-poppins text-paragraph">
                        <span className="inline-flex items-center gap-1.5">
                          <FlaskConical className="w-3.5 h-3.5 text-accentGreen shrink-0" />
                          <span>{card.sample}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                          <span>{card.fasting}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                          <span>{card.reportTime}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Divider + MRP Price + Book CTA */}
                  <div className="mt-5 pt-4 border-t border-stroke/40 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-paragraph/75 font-poppins">
                        {card.mrp !== null ? "MRP PRICE" : "PRICE"}
                      </span>
                      {card.mrp !== null ? (
                        <div className="mt-0.5 text-2xl font-bold font-bricolage text-primary leading-none">
                          &#8377;{card.mrp.toLocaleString("en-IN")}
                        </div>
                      ) : (
                        <div className="mt-1 text-sm font-semibold font-bricolage text-primary">
                          On Request
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookTest(card)}
                      className="rounded-full bg-primary text-white hover:bg-secondary hover:text-primary-dark px-5 py-2 text-sm font-medium font-poppins transition-all duration-200 shadow-xs shrink-0 cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Professional Numbered Pagination Bar with Smooth Section Top Anchoring */}
          {totalPages > 1 && (
            <nav
              aria-label="Diagnostic tests pagination"
              className="mt-10 rounded-2xl bg-white border border-stroke/65 px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_4px_16px_rgba(4,67,64,0.04)] flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <p className="text-xs sm:text-sm font-poppins text-paragraph text-center sm:text-left">
                Page <span className="font-semibold text-primary">{activePage}</span> of{" "}
                <span className="font-semibold text-primary">
                  {totalPages.toLocaleString("en-IN")}
                </span>{" "}
                <span className="text-paragraph/50 mx-1">&bull;</span> Showing{" "}
                <span className="font-semibold text-primary">
                  {rangeStart.toLocaleString("en-IN")}&ndash;{rangeEnd.toLocaleString("en-IN")}
                </span>{" "}
                of {results.length.toLocaleString("en-IN")} tests
              </p>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(activePage - 1)}
                  disabled={activePage <= 1}
                  aria-label="Previous page"
                  className={`inline-flex items-center gap-1 rounded-full border h-9 px-3 sm:px-3.5 text-xs sm:text-[13px] font-semibold font-poppins transition-all ${
                    activePage <= 1
                      ? "bg-containerBg/40 text-paragraph/40 border-stroke/50 cursor-not-allowed"
                      : "bg-containerBg/65 text-primary border-stroke/70 hover:border-primary hover:bg-primary hover:text-white cursor-pointer"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                {paginationItems.map((item) => {
                  if (item === "ellipsis-start" || item === "ellipsis-end") {
                    return (
                      <span
                        key={item}
                        aria-hidden="true"
                        className="w-7 h-9 inline-flex items-center justify-center text-paragraph/60 select-none"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </span>
                    );
                  }

                  const isCurrent = item === activePage;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => goToPage(item)}
                      aria-label={`Page ${item}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`min-w-[2.25rem] h-9 px-2.5 rounded-full border text-xs sm:text-[13px] font-poppins transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-primary text-secondary border-primary font-semibold shadow-xs"
                          : "bg-white text-primary border-stroke/70 hover:border-primary hover:bg-containerBg font-medium"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => goToPage(activePage + 1)}
                  disabled={activePage >= totalPages}
                  aria-label="Next page"
                  className={`inline-flex items-center gap-1 rounded-full border h-9 px-3 sm:px-3.5 text-xs sm:text-[13px] font-semibold font-poppins transition-all ${
                    activePage >= totalPages
                      ? "bg-containerBg/40 text-paragraph/40 border-stroke/50 cursor-not-allowed"
                      : "bg-containerBg/65 text-primary border-stroke/70 hover:border-primary hover:bg-primary hover:text-white cursor-pointer"
                  }`}
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          )}
        </div>
      </section>

      <BookModal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        defaultNotes={selectedBookingNote}
      />
    </>
  );
}
