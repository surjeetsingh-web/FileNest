export const features = [
  {
    icon: "FiCloud",
    title: "Distributed Storage",
    description:
      "Files are replicated across multiple regions for 99.99% availability and lightning-fast access worldwide.",
  },
  {
    icon: "FiShield",
    title: "End-to-End Encryption",
    description:
      "AES-256 encryption at rest and in transit. Your data stays private — even we cannot read it.",
  },
  {
    icon: "FiUsers",
    title: "Team Collaboration",
    description:
      "Share folders, set permissions, and collaborate in real-time with version history and comments.",
  },
  {
    icon: "FiZap",
    title: "Smart Sync",
    description:
      "Intelligent delta sync saves bandwidth. Only changed blocks are transferred, not entire files.",
  },
  {
    icon: "FiSearch",
    title: "AI-Powered Search",
    description:
      "Find any file instantly with full-text search, OCR for images, and smart content tagging.",
  },
  {
    icon: "FiClock",
    title: "Version History",
    description:
      "Automatic versioning with 90-day rollback. Never lose work due to accidental changes.",
  },
];
export const pricingPlans = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    description: "Perfect for individuals getting started",
    storage: "5 GB",
    features: ["5 GB storage", "Basic sharing", "Web access", "Email support"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: 12,
    period: "month",
    description: "For professionals who need more power",
    storage: "100 GB",
    features: [
      "100 GB storage",
      "Advanced sharing",
      "Desktop & mobile apps",
      "Version history (30 days)",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: 29,
    period: "month",
    description: "For teams that collaborate at scale",
    storage: "1 TB",
    features: [
      "1 TB per user",
      "Admin console",
      "SSO & SAML",
      "Audit logs",
      "Dedicated support",
      "Custom branding",
    ],
    cta: "Contact Sales",
    popular: false,
  },
  {
    name: "Enterprise",
    price: null,
    period: "custom",
    description: "For organizations with advanced needs",
    storage: "Unlimited",
    features: [
      "Unlimited storage",
      "Custom SLA",
      "On-premise option",
      "Advanced compliance",
      "Dedicated account manager",
      "24/7 phone support",
    ],
    cta: "Talk to Sales",
    popular: false,
  },
];
export const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechFlow Inc.",
    avatar: "SC",
    content:
      "FileNest transformed how our distributed team collaborates. File sync is instant and the security gives us peace of mind.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Lead Designer, Pixel Studio",
    avatar: "MJ",
    content:
      "The UI is gorgeous and the drag-and-drop upload just works. We migrated 2TB from Dropbox in a weekend.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Operations Manager, GlobalLogistics",
    avatar: "ER",
    content:
      "Enterprise-grade compliance without the enterprise headache. Our audit passed on the first try.",
    rating: 5,
  },
];
