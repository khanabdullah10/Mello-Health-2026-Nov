export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  features?: string[];
  fullDescription?: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "1",
    number: "01",
    title: "General Clinic Services",
    slug: "general-clinic-services",
    description: "Quick, accurate prescription fulfillment and expert advice to help you manage your medications safely.",
    image: "/images/service-1.webp",
    features: [
      "Routine Health Checkups & Physicals",
      "Chronic Condition Management (Hypertension, Diabetes)",
      "Pediatric & Geriatric Family Medicine",
      "Immediate Non-Emergency Acute Care"
    ],
    fullDescription: "Our primary clinic provides comprehensive general healthcare for individuals and families at every stage of life. From regular physical exams to preventative screenings, our board-certified physicians ensure compassionate, evidence-based medical treatment."
  },
  {
    id: "2",
    number: "02",
    title: "Pharmacy & Medication",
    slug: "pharmacy-medication",
    description: "Fast, accurate prescriptions and expert guidance to manage your medications with confidence.",
    image: "/images/service-2.webp",
    features: [
      "Digital Prescription Refills",
      "Medication Synchronization & Counseling",
      "Specialty Compound Medications",
      "On-site Diagnostic Vaccines & Flu Shots"
    ],
    fullDescription: "Mello Health Pharmacy works hand-in-hand with our healthcare team to deliver quick, reliable medication services. We provide thorough patient consultations to help you understand side effects, drug interactions, and safe dosage schedules."
  },
  {
    id: "3",
    number: "03",
    title: "Diagnostic Test",
    slug: "diagnostic-test",
    description: "Accurate blood tests, preventive health panels, and home sample collection with fast digital reports.",
    image: "/images/diagnostic-test.jpg",
    features: [
      "Complete Blood Count & Organ Function Panels",
      "100% Hygienic Home Sample Collection",
      "NABL & CAP Accredited Laboratory Processing",
      "Digital Reports Delivered Within Hours"
    ],
    fullDescription: "Our diagnostic testing services bring advanced pathology and preventive health screening right to your doorstep. From routine blood panels and metabolic checkups to specialized biomarkers, Mello Health partners with NABL-certified laboratories to deliver fast, accurate digital results you and your doctor can trust."
  },
  {
    id: "4",
    number: "04",
    title: "Telehealth Consultation",
    slug: "telehealth-consultation",
    description: "Connect with licensed doctors from the comfort of your home—perfect for follow-ups or minor health concerns.",
    image: "/images/service-4.webp",
    features: [
      "Secure High-Definition Video Calls",
      "Same-Day Virtual Appointments",
      "Digital Lab Requisitions & Results Review",
      "Direct E-Prescriptions Sent to Your Pharmacy"
    ],
    fullDescription: "Access top medical practitioners anytime without traveling. Mello Health Telehealth offers encrypted, HIPAA-compliant virtual consultations for chronic follow-ups, minor illnesses, mental health consultations, and prescription renewals."
  }
];
