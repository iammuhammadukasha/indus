export type FAQItem = {
  question: string;
  answer: string;
  category: string;
};

export const faqItems: FAQItem[] = [
  {
    category: "General",
    question: "Is this website affiliated with SBI Card?",
    answer:
      "No. Indus Card Help is an independent information portal. For official services, always use sbicard.com or the official SBI Card mobile app.",
  },
  {
    category: "General",
    question: "What is the SBI Card customer care number?",
    answer:
      "Call 1860 180 1290 (toll-free) or 39 02 02 02. BSNL/MTNL users can also dial 1860 180 1290.",
  },
  {
    category: "EMI",
    question: "What is Flexipay?",
    answer:
      "Flexipay lets you convert eligible transactions above ₹2,500 from the last 30 days into EMIs with tenures of 3 to 24 months (36 months for amounts ≥ ₹30,000).",
  },
  {
    category: "EMI",
    question: "What processing fee applies to Flexipay?",
    answer:
      "A one-time processing fee of 2% of the booking amount applies, with a minimum of ₹249 and maximum of ₹1,500.",
  },
  {
    category: "Rewards",
    question: "How long are reward points valid?",
    answer:
      "Most SBI Card reward points expire 24 months from the date they were earned. Check your card-specific terms for exact validity.",
  },
  {
    category: "Rewards",
    question: "Can I convert reward points to cash?",
    answer:
      "Yes. Many SBI cards allow converting points to statement credit. The cash value per point varies by card type, often around ₹0.25 per point.",
  },
  {
    category: "Security",
    question: "Will SBI Card ask for my CVV or OTP?",
    answer:
      "SBI Card will never ask for your full card number, CVV, or OTP via email, SMS, or unsolicited phone calls. Only enter these on official SBI channels.",
  },
  {
    category: "Security",
    question: "How do I block my card immediately?",
    answer:
      "Use the SBI Card app or website to block your card instantly, or call 1860 180 1290 from your registered mobile number.",
  },
  {
    category: "Applications",
    question: "How do I track my card application?",
    answer:
      "Visit sbicard.com, select Track My Application, and enter your application or reference number.",
  },
  {
    category: "Applications",
    question: "What documents are needed for a new card?",
    answer:
      "Typically PAN, Aadhaar, income proof (salary slips or ITR), and address proof. Requirements may vary by card type.",
  },
];
