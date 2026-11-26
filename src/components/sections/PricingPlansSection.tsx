"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  FlaskConical,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Tag,
  User,
  UserCheck,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react";
import { BookModal } from "@/components/layout/BookModal";
import { SlideUpButton } from "@/components/ui/SlideUpButton";
import { useModalBehavior } from "@/hooks/useModalBehavior";

const SINE_IN_OUT = [0.445, 0.05, 0.55, 0.95] as const;

interface ProSelfPackage {
  id: string;
  row: 1 | 2;
  title: string;
  originalPrice: string;
  price: string;
  promoText: string;
  description: string;
  parameterCount: string;
  Icon: LucideIcon;
  popular?: boolean;
  features: string[];
  essentials: string[];
  detailedHighlights: string[];
  buttonAriaLabel: string;
}

const PROSELF_PACKAGES: ProSelfPackage[] = [
  {
    id: "copper",
    row: 1,
    title: "ProSelf Copper",
    originalPrice: "₹2,999",
    price: "₹999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Essential tests for general health monitoring with comprehensive anemia, diabetes, and organ function assessment.",
    parameterCount: "67 Test Parameters",
    Icon: ShieldCheck,
    popular: true,
    features: [
      "Complete Blood Count (CBC)",
      "Diabetes Panel (FBS)",
      "Heart Health (Lipid Profile)",
      "Liver Function (SGPT)",
    ],
    essentials: ["100% Home Visit", "8–10 hrs fasting", "Digital report within 6 hrs"],
    detailedHighlights: [
      "Complete Blood Count (CBC) & Anemia Markers (24 parameters)",
      "Diabetes Screening (Fasting Blood Sugar & Mean Glucose)",
      "Lipid Profile — Total Cholesterol, HDL, LDL, Triglycerides",
      "Liver Function Panel (SGOT, SGPT, Bilirubin, Alkaline Phosphatase)",
      "Kidney Profile (Creatinine, Urea, Uric Acid & Electrolytes) + Urine Routine",
    ],
    buttonAriaLabel: "Book ProSelf Copper 67 parameters package for ₹999",
  },
  {
    id: "bronze",
    row: 1,
    title: "ProSelf Bronze",
    originalPrice: "₹3,999",
    price: "₹1,999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Enhanced health assessment with additional diabetes and liver monitoring parameters.",
    parameterCount: "73 Test Parameters",
    Icon: Heart,
    features: [
      "All Copper Package Tests",
      "Enhanced Diabetes Panel",
      "Advanced Liver Function",
      "Comprehensive Kidney Tests",
    ],
    essentials: ["100% Home Visit", "8–10 hrs fasting", "Digital report within 6 hrs"],
    detailedHighlights: [
      "All 67 parameters from ProSelf Copper included",
      "Enhanced Diabetes Care (HbA1c + Fasting Glucose average control)",
      "Expanded Liver Function (Albumin, Globulin, Total Protein, A/G Ratio)",
      "Comprehensive Kidney Profile (eGFR, BUN, Creatinine Ratio, Uric Acid)",
      "Routine Urine & Electrolyte Balance Screening",
    ],
    buttonAriaLabel: "Book ProSelf Bronze 73 parameters package for ₹1,999",
  },
  {
    id: "silver",
    row: 1,
    title: "ProSelf Silver",
    originalPrice: "₹6,999",
    price: "₹3,999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Comprehensive health package with thyroid, vitamin analysis and advanced screening.",
    parameterCount: "87 Test Parameters",
    Icon: UserPlus,
    features: [
      "All Bronze Package Tests",
      "Thyroid Function Tests",
      "Vitamin Profile",
      "Advanced Heart Markers",
    ],
    essentials: ["100% Home Visit", "8–10 hrs fasting", "Digital report within 6 hrs"],
    detailedHighlights: [
      "All 73 parameters from ProSelf Bronze included",
      "Complete Thyroid Profile (Free T3, Free T4 & TSH)",
      "Vitamin Profile (Vitamin D3 & Vitamin B12 deficiency check)",
      "Advanced Cardiac Risk Markers (Hs-CRP, Apo Ratios & Lipid panel)",
      "Iron & Mineral Wellness Check + Liver/Renal Panels",
    ],
    buttonAriaLabel: "Book ProSelf Silver 87 parameters package for ₹3,999",
  },
  {
    id: "gold-him",
    row: 2,
    title: "ProSelf Gold 40s (For Him)",
    originalPrice: "₹9,999",
    price: "₹4,999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Specialized health package designed for men over 40 with comprehensive hormone and cardiac assessments.",
    parameterCount: "92 Test Parameters",
    Icon: User,
    features: [
      "Complete Male Health Profile",
      "Advanced Heart Assessment",
      "Comprehensive Diabetes Panel",
      "Specialized Male Hormones",
    ],
    essentials: ["100% Home Visit", "Morning fasting (8–10 hrs)", "Same-day digital report"],
    detailedHighlights: [
      "92 Preventive Parameters curated specifically for Men 40+",
      "PSA (Prostate Specific Antigen) + Total Testosterone screening",
      "Advanced Cardiac & Inflammation Panel (Lipid, Hs-CRP, Homocysteine)",
      "HbA1c, Fasting Glucose, Liver, Kidney & Complete Thyroid Function",
      "Vitamin D3, Vitamin B12 & Iron Deficiency Evaluation",
    ],
    buttonAriaLabel: "Book ProSelf Gold 40s For Him 92 parameters package for ₹4,999",
  },
  {
    id: "gold-her",
    row: 2,
    title: "ProSelf Gold 40s (For Her)",
    originalPrice: "₹9,999",
    price: "₹4,999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Comprehensive health package tailored for women over 40 with specialized female health markers.",
    parameterCount: "98 Test Parameters",
    Icon: UserCheck,
    features: [
      "Complete Female Health Profile",
      "Hormone Assessment",
      "Bone Health Analysis",
      "Comprehensive Wellness Panel",
    ],
    essentials: ["100% Home Visit", "Morning fasting (8–10 hrs)", "Same-day digital report"],
    detailedHighlights: [
      "98 Preventive Parameters curated specifically for Women 40+",
      "Female Reproductive & Thyroid Balance (FSH, LH, Free Thyroid)",
      "Bone & Joint Wellness (Calcium, Phosphorus, Vitamin D3 & ALP)",
      "Anemia & Vitality Profile (CBC, Ferritin/Iron, Vitamin B12, Folate)",
      "Full Metabolic, Cardiac Risk, Liver & Renal Profiles",
    ],
    buttonAriaLabel: "Book ProSelf Gold 40s For Her 98 parameters package for ₹4,999",
  },
  {
    id: "couple",
    row: 2,
    title: "ProSelf Couple",
    originalPrice: "₹22,000",
    price: "₹10,999",
    promoText: "Additional 10% discount (Use: Melo10)",
    description:
      "Comprehensive health package designed for couples with extensive testing for both partners.",
    parameterCount: "204 Test Parameters",
    Icon: HeartHandshake,
    features: [
      "Complete Health Assessment for Both",
      "Comprehensive Hormone Panel",
      "Advanced Cardiac & Metabolic Tests",
      "Specialized Couple Wellness",
    ],
    essentials: ["100% Home Visit for Both", "8–10 hrs fasting", "Separate partner reports"],
    detailedHighlights: [
      "Full 204 Combined Diagnostic Parameters for Two Partners",
      "Individual Comprehensive CBC, HbA1c, Lipid, Thyroid, Liver & Kidney panels",
      "Dual Vitamin D3, Vitamin B12 & Iron Deficiency screening",
      "Partner-Specific Hormone & Wellness Risk Markers included",
      "Single convenient morning home phlebotomy appointment",
    ],
    buttonAriaLabel: "Book ProSelf Couple 204 parameters package for ₹10,999",
  },
];

function PricingGlowLayer({ visible, uid }: { visible: boolean; uid: string }) {
  return (
    <div
      data-glow-id={uid}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[350ms] ease-in-out"
      style={{
        opacity: visible ? 1 : 0,
        backgroundImage: [
          "radial-gradient(ellipse 64% 58% at 14% 12%, rgba(156, 224, 105, 0.34) 0%, rgba(156, 224, 105, 0.08) 44%, transparent 74%)",
          "radial-gradient(ellipse 72% 62% at 62% 72%, rgba(255, 255, 255, 0.22) 0%, rgba(10, 107, 101, 0.36) 46%, transparent 78%)",
          "linear-gradient(155deg, #075954 0%, #044340 48%, #022927 100%)",
        ].join(", "),
      }}
    />
  );
}

interface PricingCardProps {
  pkg: ProSelfPackage;
  isActive: boolean;
  hasActiveInRow: boolean;
  isDesktop: boolean;
  onActivate: () => void;
  onBookClick: () => void;
  onReadMoreClick: () => void;
}

const cardListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: SINE_IN_OUT },
  },
};

function PricingCard({
  pkg,
  isActive,
  hasActiveInRow,
  isDesktop,
  onActivate,
  onBookClick,
  onReadMoreClick,
}: PricingCardProps) {
  const { Icon } = pkg;

  // Desktop replicates smooth horizontal expansion on active/hovered card inside its 3-card row
  const desktopFlexStyle = isDesktop
    ? {
        flexGrow: isActive ? 1.24 : hasActiveInRow ? 0.88 : 1,
        flexBasis: 0,
      }
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: SINE_IN_OUT }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      style={{
        ...desktopFlexStyle,
        transitionProperty: "flex-grow, background-color, border-color, color",
        transitionDuration: "350ms",
        transitionTimingFunction: "cubic-bezier(0.445, 0.05, 0.55, 0.95)",
      }}
      className={`relative z-[1] flex flex-col justify-between overflow-hidden rounded-[1.5rem] p-6 sm:p-7 min-w-0 w-full ${
        isActive
          ? "bg-primary text-white border border-white/30 shadow-[0_20px_48px_rgba(2,41,39,0.45)]"
          : "bg-[#eef7ef] text-[#040404] border border-[#c8ded2]"
      }`}
    >
      {/* Active volumetric emerald/lime glow layer */}
      <PricingGlowLayer visible={isActive} uid={pkg.id} />

      <motion.div
        variants={cardListVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="relative z-10 flex flex-col flex-1"
      >
        {/* Top Row: Icon Badge + Most Popular Flag */}
        <motion.div
          variants={cardItemVariants}
          className="flex items-start justify-between gap-3"
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-[350ms] ease-in-out ${
              isActive
                ? "bg-primary-dark/75 text-secondary border border-secondary/45 shadow-sm backdrop-blur-sm"
                : "bg-primary text-secondary border border-primary/15"
            }`}
          >
            <Icon className="w-7 h-7" />
          </div>

          {pkg.popular && (
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] font-poppins shadow-xs transition-colors duration-[350ms] ${
                isActive
                  ? "bg-secondary text-primary-dark"
                  : "bg-primary text-secondary"
              }`}
            >
              MOST POPULAR
            </span>
          )}
        </motion.div>

        {/* Package Title */}
        <motion.div variants={cardItemVariants} className="mt-5">
          <h3
            className={`font-bricolage font-medium text-[1.45rem] sm:text-[1.6rem] leading-[1.2] tracking-tight transition-colors duration-[350ms] ease-in-out ${
              isActive ? "text-white" : "text-primary"
            }`}
          >
            {pkg.title}
          </h3>
        </motion.div>

        {/* Strikethrough MRP + Offer Price + Promo Chip */}
        <motion.div variants={cardItemVariants} className="mt-4 space-y-2.5">
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <span
              className={`font-poppins text-sm sm:text-base line-through transition-colors duration-[350ms] ${
                isActive ? "text-white/55" : "text-paragraph/60"
              }`}
            >
              {pkg.originalPrice}
            </span>
            <span
              className={`font-bricolage font-bold text-[2.1rem] sm:text-[2.35rem] leading-none tracking-[-0.03em] transition-colors duration-[350ms] ease-in-out ${
                isActive ? "text-white" : "text-[#040404]"
              }`}
            >
              {pkg.price}
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] sm:text-xs font-medium font-poppins transition-colors duration-[350ms] ${
              isActive
                ? "bg-secondary/20 text-secondary border border-secondary/30"
                : "bg-primary/[0.07] text-primary border border-primary/15"
            }`}
          >
            <Tag className="w-3 h-3 shrink-0" />
            <span>{pkg.promoText}</span>
          </div>
        </motion.div>

        {/* Package Summary Description */}
        <motion.p
          variants={cardItemVariants}
          className={`mt-4 font-poppins text-xs sm:text-[13.5px] leading-relaxed min-h-[3.75rem] transition-colors duration-[350ms] ease-in-out ${
            isActive ? "text-white/85" : "text-paragraph"
          }`}
        >
          {pkg.description}
        </motion.p>

        {/* Parameters Pill */}
        <motion.div variants={cardItemVariants} className="mt-4">
          <div
            className={`w-full rounded-full py-2 px-4 text-center font-poppins text-xs sm:text-[13px] font-semibold tracking-wide transition-colors duration-[350ms] ease-in-out ${
              isActive
                ? "bg-secondary text-primary-dark"
                : "bg-primary text-secondary"
            }`}
          >
            {pkg.parameterCount}
          </div>
        </motion.div>

        {/* Included Highlights List with Signature Check Circles */}
        <ul className="mt-5 flex flex-col gap-3">
          {pkg.features.map((feature) => (
            <motion.li
              key={feature}
              variants={cardItemVariants}
              className="flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-[350ms] ease-in-out ${
                  isActive ? "bg-[#dff4d0]" : "bg-[#d5efc4]"
                }`}
              >
                <svg
                  viewBox="0 0 16 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5"
                >
                  <path
                    fill="#044340"
                    d="M5.99998 11.0436L3.21998 8.26357L2.27332 9.20357L5.99998 12.9302L14 4.93023L13.06 3.99023L5.99998 11.0436Z"
                  />
                </svg>
              </span>
              <span
                className={`font-poppins text-xs sm:text-[13.5px] leading-snug transition-colors duration-[350ms] ease-in-out ${
                  isActive ? "text-white/95" : "text-[#1f2927]"
                }`}
              >
                {feature}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* Read More + Bottom Book Now CTA */}
        <motion.div
          variants={cardItemVariants}
          className="mt-auto pt-6 space-y-3"
        >
          <button
            type="button"
            onClick={onReadMoreClick}
            className={`text-xs sm:text-[13px] font-semibold font-poppins underline underline-offset-4 transition-colors cursor-pointer ${
              isActive
                ? "text-secondary hover:text-white"
                : "text-primary hover:text-accentGreen"
            }`}
          >
            Read More
          </button>

          <SlideUpButton
            variant={isActive ? "primary-dark" : "primary"}
            fullWidth
            onClick={onBookClick}
            ariaLabel={pkg.buttonAriaLabel}
          >
            Book Now
          </SlideUpButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Dark emerald ProSelf preventive package section combining volumetric glow hover-swap cards
 * with Copper, Bronze, Silver, Gold 40s (For Him / For Her), and Couple packages.
 */
export function PricingPlansSection() {
  const [activePlanId, setActivePlanId] = useState<string>("copper");
  const [isDesktop, setIsDesktop] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedBookingNote, setSelectedBookingNote] = useState("");
  const [detailPkg, setDetailPkg] = useState<ProSelfPackage | null>(null);

  useModalBehavior(
    Boolean(detailPkg),
    () => setDetailPkg(null),
    isBookModalOpen
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const row1Packages = PROSELF_PACKAGES.filter((p) => p.row === 1);
  const row2Packages = PROSELF_PACKAGES.filter((p) => p.row === 2);

  const handleBookPackage = (pkg: ProSelfPackage) => {
    setSelectedBookingNote(
      `Health Package: ${pkg.title} (${pkg.parameterCount}) | Offer Price: ${pkg.price} (MRP ${pkg.originalPrice}) | Coupon: Melo10`
    );
    setDetailPkg(null);
    setIsBookModalOpen(true);
  };

  return (
    <>
      <section
        id="pricing-plans"
        className="w-full scroll-mt-24 bg-primary-dark py-20 sm:py-24 lg:py-[6.5rem] text-white overflow-x-clip"
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-10 lg:gap-14">
            {/* Section Header + Starts From ₹999/- Pill */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
            >
              <div className="max-w-[39rem]">
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: SINE_IN_OUT },
                    },
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary/15 border border-secondary/35 px-4 py-1.5 text-xs sm:text-[13px] font-semibold font-poppins text-secondary mb-4"
                >
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  <span>Starts from &#8377;999/- Only &bull; Use Code Melo10</span>
                </motion.div>

                <motion.h2
                  variants={{
                    hidden: { opacity: 0, y: 32 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: SINE_IN_OUT },
                    },
                  }}
                  className="font-bricolage font-medium text-white text-[2rem] sm:text-[2.5rem] lg:text-[3rem] leading-[1.2] tracking-[-0.04em]"
                >
                  Flexible Plans for Every Stage of Your Care
                </motion.h2>
              </div>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: SINE_IN_OUT },
                  },
                }}
                className="max-w-[26rem] font-poppins text-sm sm:text-base text-white/85 leading-relaxed"
              >
                Comprehensive ProSelf preventive checkup packages with 100% home
                sample collection and transparent pricing.
              </motion.p>
            </motion.div>

            {/* Interactive Packages Layout: Symmetrical 2-col on tablet, expanding 2x3 rows on desktop */}
            <div
              className="flex flex-col gap-6"
              onMouseLeave={() => setActivePlanId("copper")}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
                {PROSELF_PACKAGES.map((pkg) => (
                  <PricingCard
                    key={pkg.id}
                    pkg={pkg}
                    isActive={activePlanId === pkg.id}
                    hasActiveInRow={false}
                    isDesktop={false}
                    onActivate={() => setActivePlanId(pkg.id)}
                    onBookClick={() => handleBookPackage(pkg)}
                    onReadMoreClick={() => setDetailPkg(pkg)}
                  />
                ))}
              </div>

              <div className="hidden lg:flex lg:flex-col gap-6">
                {[row1Packages, row2Packages].map((rowPackages, rowIdx) => {
                  const hasActiveInRow = rowPackages.some((p) => p.id === activePlanId);
                  return (
                    <div
                      key={`row-${rowIdx + 1}`}
                      className="flex flex-row items-stretch gap-6"
                    >
                      {rowPackages.map((pkg) => (
                        <PricingCard
                          key={pkg.id}
                          pkg={pkg}
                          isActive={activePlanId === pkg.id}
                          hasActiveInRow={hasActiveInRow}
                          isDesktop={isDesktop}
                          onActivate={() => setActivePlanId(pkg.id)}
                          onBookClick={() => handleBookPackage(pkg)}
                          onReadMoreClick={() => setDetailPkg(pkg)}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Read More Package Breakdown Modal */}
      {detailPkg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pkg-detail-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={() => setDetailPkg(null)}
            className="fixed inset-0 bg-[#021e1c]/65 animate-modal-scrim"
          />
          <div
            className="relative z-10 w-full max-w-lg max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl bg-white text-darkBlack border border-stroke/60 p-6 sm:p-8 shadow-2xl space-y-5 animate-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailPkg(null)}
              aria-label="Close package details"
              className="absolute top-5 right-5 rounded-full p-1.5 text-paragraph hover:text-primary hover:bg-containerBg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pr-8">
              <span className="inline-block rounded-full bg-primary text-secondary px-3 py-1 text-[11px] font-semibold font-poppins">
                {detailPkg.parameterCount}
              </span>
              <h3
                id="pkg-detail-title"
                className="text-2xl font-semibold font-bricolage text-primary"
              >
                {detailPkg.title}
              </h3>
              <p className="text-xs sm:text-sm font-poppins text-paragraph">
                {detailPkg.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-containerBg border border-stroke/50 p-3.5 text-xs font-poppins text-primary">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <FlaskConical className="w-3.5 h-3.5 text-accentGreen" />
                {detailPkg.essentials[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Tag className="w-3.5 h-3.5 text-accentGreen" />
                {detailPkg.essentials[1]}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-accentGreen" />
                {detailPkg.essentials[2]}
              </span>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-primary/75 font-poppins mb-2.5">
                What&apos;s Included in This Package
              </h4>
              <ul className="space-y-2">
                {detailPkg.detailedHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-poppins text-paragraph"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accentGreen shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-stroke/40 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-poppins text-paragraph/60 line-through mr-2">
                  {detailPkg.originalPrice}
                </span>
                <span className="text-2xl font-bold font-bricolage text-primary">
                  {detailPkg.price}
                </span>
                <span className="block text-[11px] font-medium font-poppins text-accentGreen">
                  {detailPkg.promoText}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleBookPackage(detailPkg)}
                className="rounded-full bg-primary text-secondary hover:bg-accentGreen hover:text-white px-6 py-2.5 text-sm font-semibold font-poppins transition-colors shadow-xs shrink-0 cursor-pointer"
              >
                Book Package
              </button>
            </div>
          </div>
        </div>
      )}

      <BookModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        defaultNotes={selectedBookingNote}
      />
    </>
  );
}
