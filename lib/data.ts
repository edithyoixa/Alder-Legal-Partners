export const firm = {
  name: "Alder Legal Partners",
  shortName: "Alder",
  tagline: "Family, Employment & Civil Litigation Law Firm",
  phone: "213-374-2390",
  phoneHref: "tel:2133742390",
  email: "intake@alderlegalpartners.com",
  addressShort: "Serving clients across the Pacific Northwest",
};

export type PracticeArea = {
  slug: string;
  name: string;
  shortDescription: string;
  heroTitle: string;
  intro: string;
  sections: { heading: string; body: string }[];
  icon: "family" | "employment" | "immigration" | "estate" | "civil";
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "family-law",
    name: "Family Law",
    icon: "family",
    shortDescription:
      "Divorce, separation, custody, and support guidance rooted in your long-term interests.",
    heroTitle: "Family Law Attorneys",
    intro:
      "Separating from a partner or restructuring a family is rarely simple. Our family law team works alongside you from the first conversation through final resolution, whether that means a negotiated settlement or a courtroom decision.",
    sections: [
      {
        heading: "Divorce & Separation",
        body: "We help clients understand their options for ending a marriage or common-law relationship, from uncontested filings to complex, contested proceedings involving significant assets.",
      },
      {
        heading: "Child Custody & Parenting Time",
        body: "Parenting arrangements are built around the best interests of the child. We help you put together a plan that protects your relationship with your kids while staying realistic about what a court will approve.",
      },
      {
        heading: "Child & Spousal Support",
        body: "Support calculations depend on income, parenting time, and the length of the relationship. We help clients establish, modify, or enforce support orders when circumstances change.",
      },
      {
        heading: "High Net Worth Separations",
        body: "Business interests, investment portfolios, and multiple properties require careful valuation and division. We work with financial specialists to protect what you've built.",
      },
    ],
  },
  {
    slug: "employment-law",
    name: "Employment Law",
    icon: "employment",
    shortDescription:
      "Wrongful termination, severance review, and workplace disputes for employees and employers.",
    heroTitle: "Employment Law Attorneys",
    intro:
      "Whether you've been let go without adequate notice or you're an employer trying to manage risk, our employment team brings practical, experience-based advice to workplace disputes.",
    sections: [
      {
        heading: "Wrongful Dismissal",
        body: "If you were terminated without cause and the severance offer feels light, we review the offer against your length of service, age, and role to see if you're owed more.",
      },
      {
        heading: "Severance Package Review",
        body: "Before you sign anything, we can review your package in a single consultation and tell you plainly whether it's fair.",
      },
      {
        heading: "Workplace Harassment & Discrimination",
        body: "We advise employees navigating hostile work environments and employers building policies that hold up under scrutiny.",
      },
    ],
  },
  {
    slug: "immigration-law",
    name: "Immigration Law",
    icon: "immigration",
    shortDescription:
      "Visas, permanent residency, and sponsorship applications handled start to finish.",
    heroTitle: "Immigration Law Attorneys",
    intro:
      "Immigration paperwork is unforgiving of small mistakes. We prepare applications carefully the first time and represent clients through appeals when something has already gone wrong.",
    sections: [
      {
        heading: "Family Sponsorship",
        body: "We guide spouses, partners, and family members through sponsorship applications, including cases with prior refusals.",
      },
      {
        heading: "Work & Study Permits",
        body: "From initial applications to renewals and permit changes, we keep your status in good standing.",
      },
    ],
  },
  {
    slug: "estate-litigation",
    name: "Estate Litigation",
    icon: "estate",
    shortDescription:
      "Will disputes, estate administration conflicts, and contested inheritances.",
    heroTitle: "Estate Litigation Attorneys",
    intro:
      "Disputes over a will or estate are emotionally difficult on top of being legally complex. We represent beneficiaries, executors, and family members working through contested estates.",
    sections: [
      {
        heading: "Will Contests",
        body: "We advise clients who believe a will doesn't reflect a loved one's true wishes, including cases involving undue influence or capacity concerns.",
      },
      {
        heading: "Executor Disputes",
        body: "When an executor isn't administering an estate properly, beneficiaries have options. We help enforce those rights.",
      },
    ],
  },
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    icon: "civil",
    shortDescription:
      "Contract disputes, business conflicts, and general litigation representation.",
    heroTitle: "Civil Litigation Attorneys",
    intro:
      "Not every dispute fits neatly into one category. Our litigation team takes on contract disagreements, business conflicts, and other civil matters that need a firm, strategic hand.",
    sections: [
      {
        heading: "Contract Disputes",
        body: "We represent individuals and businesses in disputes over breached agreements, from small partnership disagreements to larger commercial conflicts.",
      },
    ],
  },
];

export type Lawyer = {
  slug: string;
  name: string;
  title: string;
  rate: string;
  initials: string;
  bio: string[];
  practiceAreaSlugs: string[];
  education: string[];
  languages: string[];
};

export const lawyers: Lawyer[] = [
  {
    slug: "morgan-ellery",
    name: "Morgan Ellery",
    title: "Founding Partner | Family Lawyer | Mediator",
    rate: "$650 / hour",
    initials: "ME",
    bio: [
      "Morgan founded Alder Legal Partners after more than a decade practicing family law at a large regional firm, wanting to build a smaller practice where every client works directly with senior counsel.",
      "Morgan's approach centers on resolving cases through negotiation and mediation wherever possible, reserving the courtroom for situations where it's genuinely the client's best option.",
    ],
    practiceAreaSlugs: ["family-law", "estate-litigation"],
    education: ["J.D., University of the Pacific Northwest", "Certificate in Family Mediation"],
    languages: ["English", "French"],
  },
  {
    slug: "priya-shenoy",
    name: "Priya Shenoy",
    title: "Partner | Employment Lawyer",
    rate: "$525 / hour",
    initials: "PS",
    bio: [
      "Priya represents both employees and employers in workplace disputes, bringing a balanced perspective that comes from having practiced on both sides of the table.",
      "She's particularly known for her direct, no-nonsense severance reviews — clients often say she gave them a clear answer in their first meeting.",
    ],
    practiceAreaSlugs: ["employment-law", "civil-litigation"],
    education: ["J.D., Coastal State University", "LL.M., Labour & Employment Law"],
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    slug: "declan-forsythe",
    name: "Declan Forsythe",
    title: "Associate | Immigration Lawyer",
    rate: "$375 / hour",
    initials: "DF",
    bio: [
      "Declan joined Alder Legal Partners after several years working in immigration policy, giving him a deep understanding of how applications are actually assessed.",
      "He works closely with families navigating sponsorship applications, including cases that have already been refused once.",
    ],
    practiceAreaSlugs: ["immigration-law"],
    education: ["J.D., Northbridge Law School"],
    languages: ["English", "Portuguese"],
  },
];

export type CaseResult = {
  slug: string;
  title: string;
  practiceAreaSlug: string;
  story: string;
  result: string;
};

export const cases: CaseResult[] = [
  {
    slug: "reyes-v-reyes",
    title: "Reyes v. Reyes",
    practiceAreaSlug: "family-law",
    story:
      "Our client came to us after a lower court order left her with significantly less parenting time than she'd had informally for years, based largely on outdated information about her work schedule.",
    result:
      "We successfully appealed the order, presenting updated evidence of her current schedule and caregiving history. The appellate court restored a parenting schedule reflecting the family's actual day-to-day life.",
  },
  {
    slug: "north-cove-logistics-severance",
    title: "Confidential Severance Dispute — Logistics Sector",
    practiceAreaSlug: "employment-law",
    story:
      "A long-tenured operations manager was terminated without cause and offered a severance package based on the statutory minimum, despite 14 years of service.",
    result:
      "After a demand letter outlining the client's common-law entitlements, the employer agreed to a settlement more than three times the original offer, without the need for litigation.",
  },
];

export type Office = {
  slug: string;
  city: string;
  address1: string;
  address2: string;
  phone: string;
  phoneHref: string;
  hours: string;
};

export const offices: Office[] = [
  {
    slug: "harborview",
    city: "Harborview",
    address1: "1122 Alder Street, Suite 580",
    address2: "Harborview, WA",
    phone: "213-374-2390",
    phoneHref: "tel:2133742390",
    hours: "Mon–Fri, 9:00 AM – 5:00 PM",
  },
  {
    slug: "tallahassee",
    city: "Tallahassee",
    address1: "300 S Adams Street",
    address2: "Tallahassee, FL 32301",
    phone: "555-201-4488",
    phoneHref: "tel:5552014488",
    hours: "Mon–Fri, 9:00 AM – 5:00 PM",
  },
  {
    slug: "new-york",
    city: "New York",
    address1: "60 Centre Street, Suite 580",
    address2: "New York, NY 10007",
    phone: "555-201-4488",
    phoneHref: "tel:5552014488",
    hours: "Mon–Fri, 9:00 AM – 5:00 PM",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  practiceAreaSlug: string;
  date: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-to-expect-first-consultation",
    title: "What to Expect at Your First Family Law Consultation",
    excerpt:
      "A first consultation is as much about finding the right fit as it is about getting legal advice. Here's what we cover and how to prepare.",
    practiceAreaSlug: "family-law",
    date: "2026-06-02",
    content: [
      "Walking into a first consultation can feel intimidating, especially if you've never worked with a lawyer before. Here's what to expect and how to get the most out of the meeting.",
      "Bring any documents you already have — separation dates, income information, and a rough list of assets and debts go a long way toward a useful first conversation.",
      "We'll talk honestly about likely outcomes, rough timelines, and cost, so you can decide whether to move forward with confidence.",
    ],
  },
  {
    slug: "severance-package-red-flags",
    title: "Three Red Flags in a Severance Package",
    excerpt:
      "Before you sign a severance agreement, watch for these three common issues that can cost you thousands.",
    practiceAreaSlug: "employment-law",
    date: "2026-05-14",
    content: [
      "A severance offer is a starting point for negotiation, not a final answer. Here are three things worth double-checking before you sign.",
      "First, check whether the offer accounts for your actual length of service, including time with a predecessor company if your employer was acquired.",
      "Second, look for a tight deadline pressuring you to sign quickly — that alone is worth a second opinion.",
      "Third, check what happens to bonuses, commissions, and benefits during the notice period; these are often understated in a first offer.",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "They were upfront with me from day one about what to expect, and never once made me feel like just another file.",
    name: "Former Family Law Client",
  },
  {
    quote:
      "I got a real answer about my severance offer in the first meeting, not a runaround. Ended up with far more than what was on the table.",
    name: "Former Employment Law Client",
  },
  {
    quote:
      "Professional, responsive, and honest about the tough parts of my case — exactly what I needed during a hard year.",
    name: "Former Estate Litigation Client",
  },
];

export const benefits = [
  "Decades of combined legal experience across our practice areas",
  "Every lawyer collaborates and strategizes on complex files together",
  "Direct access to senior counsel from your very first meeting",
  "Transparent, upfront pricing with no surprise fees",
  "Track record on complex, high-stakes cases",
  "Multilingual team serving a diverse client base",
];
