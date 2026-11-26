export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: "1",
    question: "What services do you provide?",
    answer: "We offer a wide range of diagnostic tests, preventive health check-ups, and personalized healthcare support, all delivered with care and accuracy."
  },
  {
    id: "2",
    question: "How do I book a test?",
    answer: "You can book a test online through our website, WhatsApp or call our support team to schedule an appointment."
  },
  {
    id: "3",
    question: "Do you offer home sample collection?",
    answer: "Yes, we provide safe and hygienic home sample collection at your convenience."
  },
  {
    id: "4",
    question: "How soon will I get my reports?",
    answer: "Most test reports are available within 24–48 hours, and you can access them securely online or receive them via email/WhatsApp."
  },
  {
    id: "5",
    question: "Are my health records secure?",
    answer: "Absolutely. Your data is encrypted and stored securely. We value your privacy and confidentiality above all else."
  },
  {
    id: "6",
    question: "What are the payment options?",
    answer: "We accept all major payment methods including UPI, debit/credit cards, net banking, and cash at the time of service."
  },
  {
    id: "7",
    question: "Do you offer affordable packages?",
    answer: "Yes, we have transparent pricing and cost-effective health packages designed to meet different healthcare needs."
  },
  {
    id: "8",
    question: "Can I consult a doctor after my test?",
    answer: "Yes, we can connect you with qualified doctors to discuss your reports and guide you with the next steps."
  },
  {
    id: "9",
    question: "Are your labs certified?",
    answer: "Yes, all our partner labs are NABL/ISO certified to ensure accuracy and quality in every test."
  },
  {
    id: "10",
    question: "How do I contact you for support?",
    answer: "You can reach our customer care team via phone, email, or live chat for any queries or assistance."
  }
];
