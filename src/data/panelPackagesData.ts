export interface PanelSignificanceItem {
  test: string;
  significance: string;
}

export interface DiagnosticPanelPackage {
  id: string;
  imageSrc: string;
  title: string;
  badge: string;
  summary: string;
  mrp: number;
  offerPrice: number;
  tests: PanelSignificanceItem[];
  clinicalNote: string;
  pdfFileName: string;
}

/**
 * 10 Specialized Panel Packages pairing panel posters 1.png–10.png with exact test
 * lists, clinical significance, and MRP / Offer prices extracted from each package PDF.
 */
export const PANEL_PACKAGES_DATA: DiagnosticPanelPackage[] = [
  {
    id: "allergy-panel",
    imageSrc: "/images/panels/1.png",
    title: "Allergy Panel",
    badge: "216 Parameters",
    summary:
      "A comprehensive allergy assessment across food, environmental, medicine and other allergen groups (215 allergen-specific tests + Total IgE).",
    mrp: 11000,
    offerPrice: 7200,
    pdfFileName: "Allergy_Panel_216_Parameters.pdf",
    tests: [
      {
        test: "Food Allergens",
        significance:
          "Vegetables, fruits, dairy, grains, seeds, nuts, legumes, non-vegetarian foods and eggs.",
      },
      {
        test: "Medicines & Drugs",
        significance:
          "Selected antibiotics, pain relievers, local anaesthetics and other medicines.",
      },
      {
        test: "Environmental Allergens",
        significance:
          "Dust mites, insects, grasses, weeds, trees, moulds and fungi.",
      },
      {
        test: "Animals & Birds",
        significance:
          "Animal dander, epithelium, feathers and droppings.",
      },
      {
        test: "Other Allergen Groups",
        significance:
          "Spices, parasites and occupational allergens.",
      },
      {
        test: "Total IgE",
        significance:
          "Measures overall Immunoglobulin E sensitisation levels alongside 215 allergen-specific items.",
      },
    ],
    clinicalNote:
      "This panel measures allergen-specific IgE and total IgE. A positive result indicates sensitisation and does not always mean that an allergen causes symptoms. Results should be interpreted with clinical history by a qualified healthcare professional.",
  },
  {
    id: "fever-panel",
    imageSrc: "/images/panels/2.png",
    title: "Fever Panel",
    badge: "9 Tests Included",
    summary:
      "A focused panel of tests that can help investigate common causes of fever.",
    mrp: 3000,
    offerPrice: 1350,
    pdfFileName: "Fever_Panel_Price_and_Test_Significance.pdf",
    tests: [
      {
        test: "Dengue NS1 Antigen",
        significance:
          "Helps detect dengue infection, especially during the early phase of illness.",
      },
      {
        test: "Malaria Parasite by Smear Examination",
        significance: "Looks for malaria parasites in a blood smear.",
      },
      {
        test: "CBC (Complete Blood Count)",
        significance:
          "Measures blood cells, including white cells, haemoglobin and platelets.",
      },
      {
        test: "ESR (Erythrocyte Sedimentation Rate)",
        significance:
          "A non-specific marker that may indicate inflammation in the body.",
      },
      {
        test: "Widal Profile",
        significance:
          "Measures antibodies that may support assessment for enteric (typhoid) fever; results need clinical correlation.",
      },
      {
        test: "Typhi Dot IgM",
        significance:
          "Detects IgM antibodies to Salmonella Typhi and may support assessment for typhoid.",
      },
      {
        test: "Liver Function Test (LFT)",
        significance:
          "Checks liver enzymes and other markers of liver function, which may be affected during infections.",
      },
      {
        test: "Urine Routine",
        significance:
          "Screens urine for abnormalities that may suggest a urinary infection or another urinary condition.",
      },
      {
        test: "C-Reactive Protein (CRP)",
        significance:
          "A non-specific marker that rises with inflammation, including many infections.",
      },
    ],
    clinicalNote:
      "These tests help investigate possible causes of fever but do not diagnose every infection on their own. Widal and Typhi Dot results have limitations and should be interpreted with symptoms, illness duration and a clinician's assessment.",
  },
  {
    id: "arthritis-panel",
    imageSrc: "/images/panels/3.png",
    title: "Arthritis Panel",
    badge: "7 Tests Included",
    summary:
      "A focused blood-test package to help assess markers associated with joint inflammation and related conditions.",
    mrp: 7000,
    offerPrice: 1949,
    pdfFileName: "Arthritis_Panel_Package.pdf",
    tests: [
      {
        test: "Rheumatoid Factor (RF) / RA Test",
        significance:
          "Measures rheumatoid factor antibodies that may be present in rheumatoid arthritis and some other conditions.",
      },
      {
        test: "Complete Blood Count (CBC)",
        significance:
          "Checks blood-cell levels and may help identify anaemia or changes associated with inflammation.",
      },
      {
        test: "Erythrocyte Sedimentation Rate (ESR)",
        significance:
          "A non-specific marker that can indicate inflammation in the body.",
      },
      {
        test: "Anti-CCP Antibody",
        significance:
          "Detects antibodies that can support the assessment of rheumatoid arthritis.",
      },
      {
        test: "ANA by IFA (Antinuclear Antibody)",
        significance:
          "Screens for antinuclear antibodies that may be associated with certain autoimmune disorders.",
      },
      {
        test: "Vitamin D3 (25-OH Vitamin D)",
        significance:
          "Measures vitamin D status, which is important for bone and muscle health.",
      },
      {
        test: "Uric Acid",
        significance:
          "Measures uric acid levels; elevated levels can be associated with gout.",
      },
    ],
    clinicalNote:
      "These tests support clinical assessment but do not diagnose arthritis or autoimmune disease on their own. Results should be interpreted alongside symptoms, examination and medical history by a qualified clinician.",
  },
  {
    id: "male-hormone-panel",
    imageSrc: "/images/panels/4.png",
    title: "Male Hormone Panel",
    badge: "7 Tests Included",
    summary:
      "A focused blood-test package to assess selected reproductive and thyroid hormone levels, along with blood counts and inflammation.",
    mrp: 5500,
    offerPrice: 1390,
    pdfFileName: "Male_Hormone_Panel_Package.pdf",
    tests: [
      {
        test: "Complete Blood Count (CBC)",
        significance:
          "Checks red cells, white cells and platelets; may help identify anaemia or other blood-count changes.",
      },
      {
        test: "Erythrocyte Sedimentation Rate (ESR)",
        significance:
          "A non-specific marker that may indicate inflammation in the body.",
      },
      {
        test: "Follicle-Stimulating Hormone (FSH)",
        significance:
          "Helps assess pituitary signalling involved in sperm production.",
      },
      {
        test: "Luteinizing Hormone (LH)",
        significance:
          "Helps assess pituitary signalling that stimulates testosterone production.",
      },
      {
        test: "Prolactin",
        significance:
          "Measures a hormone that, when elevated, can affect sexual and reproductive function.",
      },
      {
        test: "Total Testosterone",
        significance:
          "Measures the main male sex hormone, important for libido, muscle and reproductive function.",
      },
      {
        test: "T3, T4 & TSH (Thyroid Profile)",
        significance:
          "Assesses thyroid function, which can influence energy, metabolism and general wellbeing.",
      },
    ],
    clinicalNote:
      "Hormone levels vary with time of day, age, medication and health status. Testosterone and other hormone results should be interpreted by a qualified clinician in the context of symptoms; a single result may not establish a hormone disorder.",
  },
  {
    id: "female-hormone-panel",
    imageSrc: "/images/panels/5.png",
    title: "Female Hormone Panel",
    badge: "7 Tests Included",
    summary:
      "A focused hormone blood-test package to help assess reproductive and thyroid hormone levels.",
    mrp: 6000,
    offerPrice: 1599,
    pdfFileName: "Female_Hormone_Panel_Package.pdf",
    tests: [
      {
        test: "Follicle-Stimulating Hormone (FSH)",
        significance:
          "Helps assess ovarian function and the hormonal signals involved in egg development.",
      },
      {
        test: "Luteinizing Hormone (LH)",
        significance:
          "Helps assess ovulation-related hormonal signalling and ovarian function.",
      },
      {
        test: "Prolactin",
        significance:
          "Elevated levels may affect menstrual cycles and ovulation.",
      },
      {
        test: "Total Testosterone",
        significance:
          "Assesses androgen levels, which can be relevant when evaluating acne, excess hair growth or irregular periods.",
      },
      {
        test: "Progesterone",
        significance:
          "Helps assess whether ovulation has occurred; interpretation depends on the menstrual-cycle timing.",
      },
      {
        test: "T3, T4 & TSH (Thyroid Profile)",
        significance:
          "Assesses thyroid function, which can influence periods, fertility, energy and metabolism.",
      },
      {
        test: "DHEA-S",
        significance:
          "Measures an adrenal androgen that may be assessed in cases of acne, excess hair growth or irregular cycles.",
      },
    ],
    clinicalNote:
      "Hormone levels can vary during the menstrual cycle, with time of day, age and medication. Progesterone and other reproductive hormone results should be interpreted with cycle timing and symptoms by a qualified clinician.",
  },
  {
    id: "heart-health-panel",
    imageSrc: "/images/panels/6.png",
    title: "Heart Health Panel",
    badge: "9 Tests Included",
    summary:
      "Comprehensive cardiovascular risk assessment covering advanced lipids, inflammation markers, and cardiac enzymes.",
    mrp: 6700,
    offerPrice: 1949,
    pdfFileName: "Heart_Health_Panel_Package.pdf",
    tests: [
      {
        test: "hs-CRP (High-Sensitivity C-Reactive Protein)",
        significance:
          "Measures low levels of inflammation and can help refine cardiovascular risk assessment.",
      },
      {
        test: "Lipid Profile",
        significance:
          "Measures cholesterol and triglycerides to assess lipid-related cardiovascular risk.",
      },
      {
        test: "Homocysteine",
        significance:
          "Measures homocysteine, an amino acid associated with cardiovascular risk when elevated.",
      },
      {
        test: "Apolipoprotein A1 (Apo A1)",
        significance:
          "Measures a major protein in HDL particles, often called 'good' cholesterol.",
      },
      {
        test: "Apolipoprotein B (Apo B)",
        significance:
          "Estimates the number of atherogenic lipoprotein particles that can contribute to plaque formation.",
      },
      {
        test: "Apo A1 / Apo B Ratio",
        significance:
          "Shows the balance between Apo A1 and Apo B and may help assess lipid-related risk.",
      },
      {
        test: "Lipoprotein(a) [Lp(a)]",
        significance:
          "Measures an inherited lipoprotein associated with increased cardiovascular risk.",
      },
      {
        test: "CPK Total (Creatine Phosphokinase)",
        significance:
          "Measures an enzyme found in muscle, including heart muscle; it is not specific for heart damage.",
      },
      {
        test: "High-Sensitivity Troponin I, Quantitative",
        significance:
          "Detects cardiac muscle injury and is used in evaluating suspected acute heart conditions.",
      },
    ],
    clinicalNote:
      "This package is for risk assessment and clinical evaluation; it is not a stand-alone diagnosis. High-sensitivity troponin is generally used when acute cardiac injury is suspected and must be interpreted with symptoms, ECG and clinical assessment.",
  },
  {
    id: "female-cancer-panel",
    imageSrc: "/images/panels/7.png",
    title: "Female Cancer Panel",
    badge: "5 Markers",
    summary:
      "A panel of selected tumour-marker blood tests for use as part of a clinician-led evaluation.",
    mrp: 7200,
    offerPrice: 1599,
    pdfFileName: "Female_Cancer_Panel_Package.pdf",
    tests: [
      {
        test: "CA-125",
        significance:
          "May be used to support evaluation and monitoring of certain ovarian conditions, including ovarian cancer; it is not a stand-alone screening test.",
      },
      {
        test: "CA 15-3",
        significance:
          "Primarily used to help monitor some people with breast cancer; it is not recommended as a general screening test.",
      },
      {
        test: "CEA (Carcinoembryonic Antigen)",
        significance:
          "May help monitor certain cancers, especially colorectal cancer, when interpreted with other clinical findings.",
      },
      {
        test: "CA 19-9",
        significance:
          "May support assessment and monitoring of some pancreatic and biliary tract cancers; it cannot diagnose cancer alone.",
      },
      {
        test: "AFP (Alpha-Fetoprotein)",
        significance:
          "May be used in evaluation and monitoring of liver cancer and certain germ-cell tumours.",
      },
    ],
    clinicalNote:
      "Tumour markers are not reliable stand-alone cancer screening tests in people without symptoms. Levels can rise for non-cancerous reasons, and normal results do not rule out cancer. These tests should be ordered and interpreted by a qualified clinician.",
  },
  {
    id: "male-cancer-panel",
    imageSrc: "/images/panels/8.png",
    title: "Male Cancer Panel",
    badge: "6 Markers",
    summary:
      "A set of selected tumour-marker and prostate-related blood tests for clinical assessment.",
    mrp: 5990,
    offerPrice: 1490,
    pdfFileName: "Male_Cancer_Panel_Package.pdf",
    tests: [
      {
        test: "CEA (Carcinoembryonic Antigen)",
        significance:
          "A tumour marker that may be used to help monitor certain cancers, particularly colorectal cancer, when clinically indicated.",
      },
      {
        test: "CA 19-9 (Carbohydrate Antigen 19-9)",
        significance:
          "May support assessment and monitoring of certain pancreatic and biliary conditions; it is not suitable as a stand-alone screening test.",
      },
      {
        test: "AFP (Alpha-Fetoprotein)",
        significance:
          "May be used in the evaluation and monitoring of certain liver cancers and germ-cell tumours, alongside clinical findings and imaging.",
      },
      {
        test: "PSA – Total (Prostate-Specific Antigen)",
        significance:
          "Measures total PSA in blood and may help assess prostate conditions, including benign enlargement, inflammation and prostate cancer.",
      },
      {
        test: "PSA – Free (Free Prostate-Specific Antigen)",
        significance:
          "Measures the unbound fraction of PSA; interpreted together with total PSA to help refine prostate risk assessment in selected situations.",
      },
      {
        test: "Free / Total PSA Ratio",
        significance:
          "The proportion of free PSA relative to total PSA; may help clinicians interpret an elevated PSA result in context.",
      },
    ],
    clinicalNote:
      "CEA, CA 19-9 and AFP are tumour markers and are not recommended as general-population cancer screening tests on their own. Please consult a qualified doctor for test selection and interpretation.",
  },
  {
    id: "diabetic-panel",
    imageSrc: "/images/panels/9.png",
    title: "Diabetic Panel",
    badge: "8 Tests Included",
    summary:
      "A set of blood and urine tests to support diabetes assessment and monitoring.",
    mrp: 5950,
    offerPrice: 1899,
    pdfFileName: "Diabetic_Panel_Package.pdf",
    tests: [
      {
        test: "Fasting Blood Sugar (FBS)",
        significance:
          "Measures blood glucose after an overnight fast; helps assess fasting glucose levels.",
      },
      {
        test: "Postprandial Blood Sugar (PPBS)",
        significance:
          "Measures blood glucose after a meal, commonly at 2 hours; helps assess the body's response to food.",
      },
      {
        test: "C-Peptide – Fasting",
        significance:
          "Reflects insulin produced by the pancreas and may help assess the body's own insulin production.",
      },
      {
        test: "Insulin – Fasting",
        significance:
          "Measures circulating insulin after fasting; may help clinicians assess insulin secretion and insulin resistance in context.",
      },
      {
        test: "HbA1c",
        significance:
          "Estimates average blood glucose over approximately the previous 2–3 months and is used in diabetes diagnosis and monitoring.",
      },
      {
        test: "CBC (Complete Blood Count)",
        significance:
          "Evaluates red blood cells, white blood cells and platelets; may help identify anaemia or other blood-count abnormalities.",
      },
      {
        test: "ESR (Erythrocyte Sedimentation Rate)",
        significance:
          "A non-specific marker that may be raised with inflammation; it does not identify the cause.",
      },
      {
        test: "Urine Routine & Microscopy",
        significance:
          "Assesses urine appearance and chemical and microscopic findings; may detect glucose, protein, ketones, blood or signs of urinary infection.",
      },
    ],
    clinicalNote:
      "This panel can support diabetes assessment and monitoring, but diagnosis should be based on appropriate laboratory criteria and interpreted by a qualified healthcare professional.",
  },
  {
    id: "hair-care-panel",
    imageSrc: "/images/panels/10.png",
    title: "Hair Care Panel",
    badge: "14 Tests · Men & Women",
    summary:
      "A selected panel of nutritional, hormonal and iron-related tests suitable for both men & women.",
    mrp: 7850,
    offerPrice: 2099,
    pdfFileName: "Hair_Care_Panel_Package.pdf",
    tests: [
      {
        test: "Vitamin D3 & Vitamin B12",
        significance:
          "Assesses Vitamin D and B12 status; deficiencies can affect blood-cell health and contribute to hair shedding.",
      },
      {
        test: "Zinc",
        significance:
          "Assesses zinc status; low zinc can contribute to hair shedding, though results need clinical context.",
      },
      {
        test: "Estradiol (E2)",
        significance:
          "Measures an oestrogen hormone; interpretation depends on sex, age and (where relevant) menstrual-cycle stage.",
      },
      {
        test: "FSH & LH",
        significance:
          "Reproductive hormones involved in gonadal function; interpreted alongside age, sex and other findings.",
      },
      {
        test: "Prolactin & Total Testosterone",
        significance:
          "Assesses hormone balance and androgen causes relevant in hair-loss evaluations.",
      },
      {
        test: "T3, T4 & TSH (Thyroid Profile)",
        significance:
          "Key thyroid measurements; thyroid disorders can be associated with hair changes.",
      },
      {
        test: "Iron Profile / Iron Studies & Ferritin",
        significance:
          "Assesses circulating iron and iron stores (ferritin); low ferritin may be associated with hair shedding.",
      },
      {
        test: "CRP (C-Reactive Protein)",
        significance:
          "A non-specific marker of inflammation; it does not identify the cause of inflammation.",
      },
    ],
    clinicalNote:
      "Hair loss has many possible causes, and this panel does not identify every cause. Not every test is necessary for every person. Hormone results must be interpreted according to sex, age, symptoms and clinical context.",
  },
];
