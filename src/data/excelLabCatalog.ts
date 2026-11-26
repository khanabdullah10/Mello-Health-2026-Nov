import rawCatalog from "./excelLabCatalog.json";

export const EXCEL_CATALOG_CATEGORIES = [
  "Routine & Biochemistry",
  "Hematology & Coagulation",
  "Hormones, Thyroid & Fertility",
  "Health Packages & Panels",
  "Allergy, Immunology & Markers",
  "Microbiology & Cultures",
  "Histopathology & Cytology",
  "Molecular & Genetics",
  "Specialised Lab Assays",
] as const;

export type ExcelCatalogCategory = (typeof EXCEL_CATALOG_CATEGORIES)[number];

export const EXCEL_DIRECTORY_FILTERS = [
  "All Catalog Tests",
  ...EXCEL_CATALOG_CATEGORIES,
] as const;

export type ExcelDirectoryFilter = (typeof EXCEL_DIRECTORY_FILTERS)[number];

const SAMPLES = [
  "Serum / Blood",
  "EDTA Blood",
  "24-Hr Urine",
  "Urine Sample",
  "Fluoride Plasma",
  "Citrate Plasma",
  "Tissue / Biopsy Block",
  "Fluid / CSF / Aspirate",
  "Swab / Culture Specimen",
  "Stool Sample",
  "Sputum / Respiratory",
  "Semen Sample",
  "Home Visit Service",
] as const;

const PREPS = [
  "No special fasting",
  "8-10 hrs overnight fasting",
  "10-12 hrs overnight fasting",
  "Morning sample preferred",
  "2 hrs post-meal (PP)",
  "24-hr timed collection",
  "Pre-op / sterile sample",
  "Doctor / TRF order",
] as const;

const TATS = [
  "Within 6 hrs",
  "Same day (12-18 hrs)",
  "24-48 hrs",
  "3-5 working days",
  "7-14 working days",
] as const;

interface CompactCatalogRow {
  sr: number;
  c: string;
  n: string;
  p: number;
  g: number;
  s: number;
  f: number;
  t: number;
}

export interface LabCatalogTest {
  sr: number;
  code: string;
  name: string;
  mrp: number;
  category: ExcelCatalogCategory;
  sample: string;
  fasting: string;
  reportTime: string;
  searchCode: string;
  searchText: string;
}

const compactRows = rawCatalog as CompactCatalogRow[];

/**
 * Full 2,686-test diagnostic directory imported verbatim (SR No 1–2686, Test Code,
 * ItemName, MRP) from Test_List_for_Website.xlsx with structured test Essentials.
 */
export const excelLabCatalog: LabCatalogTest[] = compactRows.map((row) => {
  const category = EXCEL_CATALOG_CATEGORIES[row.g] ?? "Specialised Lab Assays";
  const sample = SAMPLES[row.s] ?? "Serum / Blood";
  const fasting = PREPS[row.f] ?? "No special fasting";
  const reportTime = TATS[row.t] ?? "Within 6 hrs";

  return {
    sr: row.sr,
    code: row.c,
    name: row.n,
    mrp: row.p,
    category,
    sample,
    fasting,
    reportTime,
    searchCode: row.c.toLowerCase(),
    searchText: `${row.n} ${row.c} ${category} ${sample}`.toLowerCase(),
  };
});

export const EXCEL_CATEGORY_COUNTS: Record<ExcelDirectoryFilter, number> = (() => {
  const counts = {
    "All Catalog Tests": excelLabCatalog.length,
    "Routine & Biochemistry": 0,
    "Hematology & Coagulation": 0,
    "Hormones, Thyroid & Fertility": 0,
    "Health Packages & Panels": 0,
    "Allergy, Immunology & Markers": 0,
    "Microbiology & Cultures": 0,
    "Histopathology & Cytology": 0,
    "Molecular & Genetics": 0,
    "Specialised Lab Assays": 0,
  } satisfies Record<ExcelDirectoryFilter, number>;

  for (const item of excelLabCatalog) {
    counts[item.category] += 1;
  }
  return counts;
})();
