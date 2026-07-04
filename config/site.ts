// ---------------------------------------------------------------------------
// SITE CONFIG
// Every piece of copy, pricing, and contact info that changes per client /
// per campaign lives here. Duplicate this file (or just edit the values)
// when you spin up a new landing page for a different builder/project.
// ---------------------------------------------------------------------------

export const siteConfig = {
  agency: {
    name: "BrightROI",
    tagline: "Performance marketing for real estate builders & agents",
  },

  business: {
    // Shown in the footer. Include country code, no spaces, e.g. 917799xxxxxx
    phoneDisplay: "+91 89854 05505",
    phoneDial: "+918985405505", // used for tel: link — digits only (with +)
    whatsappNumber: "918985405505", // used for wa.me link — digits only, no +
    whatsappPrefilledMessage:
      "Hi BrightROI, I'm interested in generating real estate leads for my project.",
    email: "adith@brightroi.co",
    address: "Hyderabad, Telangana, India",
    logoUrl: "/brightroi-logo-full-color.png",
  },

  hero: {
    eyebrow: "For Builders, Developers & Real Estate Agents in Telangana",
    headline: "Get Genuine Buyers For Your Real Estate Project",
    subheadline:
      "We run targeted ad campaigns that put your project in front of serious, ready-to-buy customers across Telangana — so your sales team spends time closing deals, not chasing cold leads.",
    ctaLabel: "Get Free Consultation",
    ctaSubtext: "No spam. We reply within a few hours.",
  },

  whatIsLeadGen: {
    heading: "What Is Lead Generation?",
    subheading:
      "In simple terms — we find people who are actually looking to buy property, and bring them to you.",
    points: [
      {
        title: "Real, Interested Buyers",
        description:
          "Not random visitors — people actively searching for property in your city and budget.",
      },
      {
        title: "You Focus On Closing",
        description:
          "We handle ads, targeting, and follow-up systems. You just talk to buyers and close deals.",
      },
      {
        title: "Measurable Results",
        description:
          "Every lead is tracked — you know exactly how many enquiries your ad spend generated.",
      },
      {
        title: "Faster Than Traditional Marketing",
        description:
          "No waiting for hoardings or newspaper ads to work. Leads start coming in within days.",
      },
    ],
  },

  howItWorks: {
    heading: "How It Works",
    subheading: "A simple, proven system — from stranger to closed deal.",
    steps: [
      {
        title: "Attract",
        description: "Targeted ads reach potential buyers on Meta & Google.",
      },
      {
        title: "Interest",
        description: "Compelling creatives get them curious about your project.",
      },
      {
        title: "Capture",
        description: "Interested buyers submit their details on a landing page.",
      },
      {
        title: "Follow-up",
        description: "Automated & manual follow-up keeps leads warm.",
      },
      {
        title: "Close",
        description: "Your sales team converts warm leads into buyers.",
      },
    ],
  },

  leadSources: {
    heading: "Where Your Leads Come From",
    subheading: "We run campaigns across the platforms your buyers already spend time on.",
    platforms: ["Facebook", "Instagram"] as const,
  },

  whyUs: {
    heading: "Why Work With Us",
    points: [
      "Qualified leads only — we filter out tyre-kickers before they reach you",
      "Better ROI than traditional marketing (hoardings, newspaper ads, brokers)",
      "Daily/weekly performance reporting — full visibility into what's working",
      "We run the ads, manage the funnel, and follow up — you just close the deal",
    ],
  },

  pricing: {
    heading: "Simple, Transparent Pricing",
    subheading:
      "No hidden markups on ad spend. No agency games. Just one transparent number.",
    // 100% of the client's ad budget goes directly into the Meta campaign —
    // nothing is deducted from it. Our service fee is a separate line item,
    // charged at 80% of the monthly ad spend.
    adSpendCoveragePercent: 100,
    serviceFeePercent: 80,
    minMonthlyAdSpend: 15000, // in INR
    exampleAdSpend: 20000, // used to illustrate the math on the page
    trustStatement:
      "100% of your ad budget goes directly into your Meta ad campaign — we never deduct our fee from your ad spend. Our service fee is billed separately, at 80% of your monthly ad spend.",
    comparisonNote:
      "Most agencies quietly deduct their fee from your ad budget, so your money buys fewer ads than you think. With us, your full ad spend reaches Meta — our fee is a separate, clearly stated line item, every month.",
    servicesIncluded: [
      "Meta Ads (Facebook & Instagram) campaign setup & management",
      "Lead follow-up automation (CRM integration)",
      "Custom landing pages & websites, if needed",
    ],
  },

  form: {
    heading: "Get Your Free Consultation",
    subheading: "Fill in your details and our team will call you back shortly.",
    submitLabel: "Get Free Consultation",
    submittingLabel: "Submitting...",
    successHeading: "Thank you! 🎉",
    successMessage:
      "We've received your details. Our team will contact you shortly to discuss your project.",
    projectTypes: ["Villas", "Apartments", "Plots", "Commercial"],
    budgetRanges: [
      "Under ₹50 Lakhs",
      "₹50 Lakhs - ₹1 Crore",
      "₹1 Crore - ₹2 Crore",
      "Above ₹2 Crore",
    ],
  },

  seo: {
    title: "BrightROI — Get Genuine Buyers For Your Real Estate Project",
    description:
      "Performance marketing for builders, developers & real estate agents in Telangana. Qualified leads, transparent pricing, daily reporting.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
