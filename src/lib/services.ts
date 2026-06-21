import {
  CreditCard,
  Shield,
  Gift,
  FileText,
  Settings,
  PlusCircle,
  TrendingUp,
  LogIn,
  type LucideIcon,
} from "lucide-react";

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  cta: string;
};

export function getServiceById(id: string): ServiceItem | undefined {
  return serviceTiles.find((s) => s.id === id);
}

export function getAllServiceIds(): string[] {
  return serviceTiles.map((s) => s.id);
}

export type ServiceSection = {
  id: string;
  title: string;
  description: string;
  items: ServiceItem[];
};

export const serviceTiles: ServiceItem[] = [
  {
    id: "card-activation",
    title: "Card Activation",
    description: "Activate a new or reissued card securely through official channels.",
    icon: CreditCard,
    href: "/services/card-activation",
    cta: "View steps",
  },
  {
    id: "card-deactivate",
    title: "Block / Deactivate",
    description: "Instantly block lost, stolen, or compromised cards.",
    icon: Shield,
    href: "/services/card-deactivate",
    cta: "Learn how",
  },
  {
    id: "reward-redeem",
    title: "Reward Redemption",
    description: "Redeem points for vouchers, products, or statement credit.",
    icon: Gift,
    href: "/services/reward-redeem",
    cta: "Redeem guide",
  },
  {
    id: "card-protection",
    title: "Card Protection",
    description: "Manage fraud alerts, transaction limits, and security settings.",
    icon: Shield,
    href: "/services/card-protection",
    cta: "Protect card",
  },
  {
    id: "merge-split",
    title: "Merge / Split Cards",
    description: "Understand add-on cards, limits, and account consolidation.",
    icon: Settings,
    href: "/services/merge-split",
    cta: "Read guide",
  },
  {
    id: "apply-new",
    title: "Apply New Card",
    description: "Compare cards, check eligibility, and track applications.",
    icon: PlusCircle,
    href: "/services/apply-new",
    cta: "Apply guide",
  },
  {
    id: "increase-limit",
    title: "Increase Limit",
    description: "Request a credit limit increase with the right documentation.",
    icon: TrendingUp,
    href: "/services/increase-limit",
    cta: "Request steps",
  },
  {
    id: "login",
    title: "Account Login",
    description: "Access statements, payments, and card controls online.",
    icon: LogIn,
    href: "/services/login",
    cta: "Login help",
  },
];

export const dashboardSections: ServiceSection[] = [
  {
    id: "security",
    title: "Card Protection & Security",
    description:
      "Block unauthorized transactions, set spending controls, and manage domestic or international usage.",
    items: [
      {
        id: "activate",
        title: "Activate Card",
        description: "Complete activation for new or reissued cards.",
        icon: CreditCard,
        href: "/services/card-activation",
        cta: "Activate",
      },
      {
        id: "deactivate",
        title: "Block Card",
        description: "Report lost or stolen cards immediately.",
        icon: Shield,
        href: "/services/card-deactivate",
        cta: "Block now",
      },
    ],
  },
  {
    id: "rewards",
    title: "Reward Points & Offers",
    description:
      "Track earned points, estimate redemption value, and browse partner offers.",
    items: [
      {
        id: "redeem",
        title: "Redeem Points",
        description: "Convert points to vouchers or statement credit.",
        icon: Gift,
        href: "/services/reward-redeem",
        cta: "Calculate value",
      },
    ],
  },
  {
    id: "account",
    title: "Account & Transactions",
    description:
      "View statements, monitor spends, and manage bill payments from one place.",
    items: [
      {
        id: "statements",
        title: "Statements & History",
        description: "Download e-statements and review transaction history.",
        icon: FileText,
        href: "/services/login",
        cta: "Login help",
      },
    ],
  },
  {
    id: "management",
    title: "Card Management",
    description:
      "Apply for new cards, request limit increases, and manage add-on cards.",
    items: [
      {
        id: "apply",
        title: "Apply New Card",
        description: "Explore card variants and eligibility criteria.",
        icon: PlusCircle,
        href: "/services/apply-new",
        cta: "Apply",
      },
      {
        id: "limit",
        title: "Increase Limit",
        description: "Submit a limit enhancement request online.",
        icon: TrendingUp,
        href: "/services/increase-limit",
        cta: "Increase",
      },
      {
        id: "merge",
        title: "Merge / Split",
        description: "Manage add-on cards and account structure.",
        icon: Settings,
        href: "/services/merge-split",
        cta: "Manage",
      },
    ],
  },
];

export const promoSlides = [
  {
    id: 1,
    title: "Convert purchases to easy EMIs",
    subtitle: "Use Flexipay for transactions above ₹2,500 from the last 30 days.",
    href: "/tools/emi-calculator",
    gradient: "from-sbi-blue-dark via-sbi-blue to-blue-600",
  },
  {
    id: 2,
    title: "Maximize your reward points",
    subtitle: "Estimate redemption value before you redeem on sbicard.com.",
    href: "/tools/rewards-calculator",
    gradient: "from-blue-900 via-sbi-blue to-indigo-700",
  },
  {
    id: 3,
    title: "Stay protected against fraud",
    subtitle: "Set transaction controls and block cards instantly when needed.",
    href: "/services/card-protection",
    gradient: "from-slate-900 via-sbi-blue-dark to-blue-800",
  },
  {
    id: 4,
    title: "Track your application status",
    subtitle: "Follow new card applications with reference number tracking.",
    href: "/services/apply-new",
    gradient: "from-indigo-950 via-sbi-blue to-blue-700",
  },
];
