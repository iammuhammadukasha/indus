export type GuideStep = {
  title: string;
  body: string;
};

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  steps: GuideStep[];
  officialUrl: string;
  helpline: string;
  tips?: string[];
};

export const guides: Record<string, Guide> = {
  "card-activation": {
    slug: "card-activation",
    title: "Activate Your SBI Credit Card",
    summary:
      "New and reissued cards must be activated before first use. Always use official SBI Card channels.",
    steps: [
      {
        title: "Via SBI Card website",
        body: "Visit sbicard.com, log in with your credentials, and navigate to Card Activation under Services.",
      },
      {
        title: "Via SBI Card mobile app",
        body: "Open the official SBI Card app, sign in, and select Activate Card from the dashboard.",
      },
      {
        title: "Via customer care",
        body: "Call 1860 180 1290 (toll-free) or 39 02 02 02 from your registered mobile number.",
      },
      {
        title: "Set your PIN",
        body: "After activation, generate or reset your card PIN instantly from the app or website.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "Never share OTP, CVV, or full card number on third-party websites.",
      "Activation links in SMS should always point to sbicard.com domains.",
    ],
  },
  "card-deactivate": {
    slug: "card-deactivate",
    title: "Block or Deactivate Your Card",
    summary:
      "If your card is lost, stolen, or compromised, block it immediately to prevent unauthorized use.",
    steps: [
      {
        title: "Instant block via app",
        body: "Log in to the SBI Card app, go to Card Controls, and select Block Card.",
      },
      {
        title: "Block via website",
        body: "On sbicard.com, open Services and choose Block Lost/Stolen Card.",
      },
      {
        title: "Call customer care",
        body: "Dial 1860 180 1290. Have your registered mobile number ready for verification.",
      },
      {
        title: "Request reissue",
        body: "After blocking, raise a card replacement request from your online account.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "Blocking is immediate and stops all new transactions.",
      "Report suspicious transactions within 24 hours for faster resolution.",
    ],
  },
  "reward-redeem": {
    slug: "reward-redeem",
    title: "Redeem Reward Points",
    summary:
      "SBI Card reward points can be redeemed for vouchers, catalog products, or statement credit.",
    steps: [
      {
        title: "Check your balance",
        body: "View points on sbicard.com, the mobile app, your monthly statement, or via SMS.",
      },
      {
        title: "Choose redemption type",
        body: "Options include shopping vouchers, travel bookings, catalog items, or cash equivalent against your bill.",
      },
      {
        title: "Redeem online",
        body: "Log in, open Rewards, select Redeem Rewards, enter points, and confirm.",
      },
      {
        title: "Redeem via phone",
        body: "Call 1860 180 1290 and follow the IVR or speak to an agent for redemption assistance.",
      },
    ],
    officialUrl: "https://www.sbicard.com/en/personal/rewards/en",
    helpline: "1860 180 1290",
    tips: [
      "Most SBI Card points expire 24 months after accrual.",
      "Cash redemption value varies by card type (often around ₹0.25 per point).",
      "Use our Rewards Calculator to estimate value before redeeming.",
    ],
  },
  "card-protection": {
    slug: "card-protection",
    title: "Card Protection & Security",
    summary:
      "Manage transaction controls, fraud alerts, and usage limits to keep your account secure.",
    steps: [
      {
        title: "Enable transaction controls",
        body: "Set limits for online, POS, contactless, ATM, and international usage from Card Controls.",
      },
      {
        title: "Manage tokenized payments",
        body: "Review and revoke saved card tokens on merchant apps from your account settings.",
      },
      {
        title: "Set spending alerts",
        body: "Enable SMS and email alerts for transactions above a threshold you choose.",
      },
      {
        title: "Review unbilled transactions",
        body: "Check recent spends regularly and report unrecognized charges immediately.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "SBI Card will never ask for CVV or OTP over phone or email.",
      "Use the official app for the fastest security changes.",
    ],
  },
  "merge-split": {
    slug: "merge-split",
    title: "Add-on Cards & Account Management",
    summary:
      "Understand how primary and add-on cards work, and how to request or manage additional cards.",
    steps: [
      {
        title: "Request an add-on card",
        body: "Primary cardholders can request add-on cards for family members via sbicard.com or customer care.",
      },
      {
        title: "Track add-on spends",
        body: "Monitor add-on card transactions separately from your primary account dashboard.",
      },
      {
        title: "Set add-on limits",
        body: "Assign spending limits to add-on cards from Card Controls in your online account.",
      },
      {
        title: "Close add-on cards",
        body: "Submit a closure request for unused add-on cards through customer care or online services.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
  },
  "apply-new": {
    slug: "apply-new",
    title: "Apply for a New SBI Credit Card",
    summary:
      "Compare card variants, check eligibility, and submit or track your application online.",
    steps: [
      {
        title: "Explore card options",
        body: "Visit sbicard.com and use Help Me Find a Card to compare rewards, travel, and cashback variants.",
      },
      {
        title: "Check eligibility",
        body: "Typical criteria include age 21-60, stable income, and a satisfactory credit score.",
      },
      {
        title: "Apply online",
        body: "Complete the application with PAN, Aadhaar, income proof, and employment details.",
      },
      {
        title: "Track application",
        body: "Use Track My Application on sbicard.com with your application or reference number.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "Keep your reference number safe for status checks.",
      "Processing typically takes 7-15 working days.",
    ],
  },
  "increase-limit": {
    slug: "increase-limit",
    title: "Request a Credit Limit Increase",
    summary:
      "Eligible cardholders can request a limit enhancement based on usage history and income.",
    steps: [
      {
        title: "Check eligibility",
        body: "Regular usage, on-time payments, and updated income details improve approval chances.",
      },
      {
        title: "Submit online request",
        body: "Log in to sbicard.com, open Services, and select Credit Limit Enhancement.",
      },
      {
        title: "Upload income proof",
        body: "Recent salary slips or ITR may be required depending on the requested increase.",
      },
      {
        title: "Await decision",
        body: "SBI Card reviews requests within a few business days. You will be notified by SMS or email.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "Limit increases are subject to internal credit assessment.",
      "Avoid multiple requests within a short period.",
    ],
  },
  login: {
    slug: "login",
    title: "Login & Account Access Help",
    summary:
      "Access your SBI Card account online or via the mobile app for statements, payments, and controls.",
    steps: [
      {
        title: "Website login",
        body: "Go to sbicard.com and click Login. Use your registered user ID and password.",
      },
      {
        title: "First-time registration",
        body: "Select Register, enter card number and registered mobile, verify OTP, and set credentials.",
      },
      {
        title: "Mobile app login",
        body: "Download the official SBI Card app from Google Play or App Store. Sign in with the same credentials.",
      },
      {
        title: "Reset password",
        body: "Use Forgot Password on the login page. OTP will be sent to your registered mobile number.",
      },
    ],
    officialUrl: "https://www.sbicard.com",
    helpline: "1860 180 1290",
    tips: [
      "Only download the app from official app stores.",
      "Enable biometric login on the app for faster, secure access.",
    ],
  },
};

export function getGuide(slug: string): Guide | undefined {
  return guides[slug];
}

export function getAllGuideSlugs(): string[] {
  return Object.keys(guides);
}
