export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  slug: string;
  image: string;
  bio?: string;
  experience?: string;
  education?: string[];
  specialties?: string[];
}

export const doctorsData: DoctorItem[] = [
  {
    id: "1",
    name: "Dr. Rahim Sultan",
    role: "General Neurologist",
    slug: "dr-rahim-sultan",
    image: "/images/doctor-1.webp",
    bio: "Dr. Rahim Sultan brings over 15 years of neurological clinical practice, specializing in headache disorders, neuro-rehabilitation, and peripheral neuropathies with a compassionate patient-centered focus.",
    experience: "15+ Years Clinical Neurology",
    education: [
      "MD - Johns Hopkins University School of Medicine",
      "Neurology Residency - Massachusetts General Hospital",
      "Fellowship in Clinical Neurophysiology - Stanford Medicine"
    ],
    specialties: ["Migraine & Headache Disorders", "Stroke Prevention", "Cognitive Health", "Neuro-electrophysiology"]
  },
  {
    id: "2",
    name: "Dr. Priya Roy",
    role: "Psychologist",
    slug: "priya-roy",
    image: "/images/doctor-2.webp",
    bio: "Dr. Priya Roy is a licensed clinical psychologist dedicated to cognitive behavioral therapy, anxiety reduction, stress management, and emotional wellness for teens and adults.",
    experience: "11+ Years Psychotherapy",
    education: [
      "Ph.D. in Clinical Psychology - Columbia University",
      "Postdoctoral Fellowship - Harvard Medical School",
      "Certified Cognitive Behavioral Therapist (CBT)"
    ],
    specialties: ["Anxiety & Stress Disorders", "Depression & Mood Therapy", "Mindfulness-Based Stress Reduction", "Family Counseling"]
  },
  {
    id: "3",
    name: "Dr. James Lee",
    role: "Senior Diagnostic Pathologist",
    slug: "dr-james-lee",
    image: "/images/doctor-3.webp",
    bio: "Dr. James Lee leads preventative clinical pathology and precision blood diagnostics, ensuring accurate biomarker analysis, hematology workflows, and rapid diagnostic reporting.",
    experience: "12+ Years Clinical Pathology",
    education: [
      "MD Pathology - University of California, San Francisco (UCSF)",
      "Fellowship in Clinical Diagnostics & Hematology",
      "Certified Laboratory Quality & Biomarker Lead"
    ],
    specialties: ["Preventative Health Screening", "Hematology & Iron Studies", "Metabolic Biomarkers", "Automated Lab Diagnostics"]
  },
  {
    id: "4",
    name: "Dr. Wanda Maximoff",
    role: "General Psychologist",
    slug: "dr-wanda-maximoff",
    image: "/images/doctor-4.webp",
    bio: "Dr. Wanda Maximoff is renowned for her evidence-based therapeutic methods in trauma recovery, interpersonal relationship healing, and holistic mental wellness.",
    experience: "9+ Years Mental Healthcare",
    education: [
      "Psy.D. in Clinical Psychology - Oxford University",
      "Specialization in Trauma Recovery & EMDR"
    ],
    specialties: ["Trauma Therapy", "Relationship Dynamics", "Behavioral Activation", "Sleep Hygiene & Mental Health"]
  },
  {
    id: "5",
    name: "Dr. Prodip Roy",
    role: "Assistant Psychologist",
    slug: "dr-prodip-roy",
    image: "/images/doctor-5.webp",
    bio: "Dr. Prodip Roy works closely with youth and university students managing lifestyle adjustments, exam stress, and emotional regulation strategies.",
    experience: "6+ Years Counseling",
    education: [
      "Master of Science in Psychological Counseling - Melbourne University",
      "Board Certified Associate Counselor"
    ],
    specialties: ["Youth & Adolescent Counseling", "Stress Management", "Career & Academic Adjustment"]
  },
  {
    id: "6",
    name: "Dr. Sinthiya",
    role: "Assistant Neurologist",
    slug: "dr-sinthiya",
    image: "/images/doctor-6.webp",
    bio: "Dr. Sinthiya conducts diagnostic brain wave imaging (EEG), spinal evaluations, and neurological checkups to ensure early detection of complex disorders.",
    experience: "7+ Years Diagnostic Neurology",
    education: [
      "MD - University of Toronto",
      "Neurology Clinical Fellowship - Toronto General Hospital"
    ],
    specialties: ["EEG Analysis", "Nerve Conduction Studies", "Vertigo & Balance Disorders"]
  }
];
