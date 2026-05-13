// All page copy lives here. Edit this file to tweak language without touching components.

export const SITE = {
  brand: "Ad Lab",
  coach: "Brad Brown",
  // Drop your GHL calendar embed URL here when ready (used in <iframe src=…>).
  ghlCalendarUrl: "", // e.g. "https://api.leadconnectorhq.com/widget/booking/xxxxxxxx"
  // Drop a video URL (Vimeo/YouTube/Wistia/MP4) when ready. Empty = placeholder.
  videoUrl: "",
  // Brad's portrait — drop into /public/images/brad.jpg then set this path.
  bradPortrait: "", // e.g. "/images/brad.jpg"
};

export const HERO = {
  eyebrow: "Private Meta Ads Coaching · Brad Brown",
  headline: "You don't need another course.\nYou need someone in your account.",
  sub: "Ad Lab is a private, 60-minute session conducted live inside your real Meta Ads account. No recordings. No group calls. Hands-on work on your actual campaigns — in the time it takes to watch a tutorial, we fix the problem instead.",
  ctaPrimary: "Book a Session — $300",
  ctaSecondary: "See How It Works",
  trust: [
    "60-minute private session",
    "Live in your real ad account",
    "Walk away with a clear plan",
  ],
};

export const LEVELS = [
  {
    tag: "Level 01",
    name: "Foundation",
    blurb: "New to Meta ads or starting from scratch.",
    bullets: [
      "Ads Manager walkthrough and account structure",
      "Campaign objectives and when to use each one",
      "Building your first campaign from scratch",
      "Audience creation: interests, demographics, saved audiences",
      "Pixel installation and basic event tracking",
      "Ad creative fundamentals: formats, copy, hooks",
      "Reading results and knowing what to look for",
    ],
  },
  {
    tag: "Level 02",
    name: "Optimization",
    blurb: "Running ads but not getting consistent results.",
    bullets: [
      "Campaign restructuring for better delivery and lower CPL",
      "Conversion API setup and advanced Pixel configuration",
      "Custom and lookalike audience strategy",
      "A/B testing frameworks for creative and copy",
      "Landing page optimization with GoHighLevel integration",
      "Retargeting funnels and warm audience segmentation",
      "Budget allocation and bid strategy refinement",
    ],
  },
  {
    tag: "Level 03",
    name: "Scale",
    blurb: "Ads are working — ready to pour gas on the fire.",
    bullets: [
      "Scaling strategies: horizontal, vertical, and CBO",
      "Full-funnel campaign architecture across cold, warm, hot",
      "Automated lead nurturing with email and SMS sequences",
      "Multi-location or multi-offer campaign structures",
      "Creative testing systems and iteration pipelines",
      "Attribution modeling and cross-platform measurement",
      "Building a repeatable system that runs without you",
    ],
  },
];

export const PROCESS = [
  { step: "01", title: "Book your hour", body: "Pick a time. That's all you need to do before we talk. No intake form, no pre-call questionnaire." },
  { step: "02", title: "We diagnose first", body: "The first few minutes are spent looking at what's actually happening in your account — not what you think is wrong." },
  { step: "03", title: "We build it live", body: "Real changes to real campaigns in your actual account. Not slides, not a demo environment, not theory." },
  { step: "04", title: "You leave with a plan", body: "Every action item is written down before the call ends. You execute the same day — nothing gets lost in a recording." },
];

export const ABOUT = {
  eyebrow: "About your coach",
  name: "Brad Brown",
  title: "Founder, Ad Lab",
  bio: "Brad has spent a decade inside Meta Ads Manager — building, breaking, and rebuilding paid acquisition for brands across e-commerce, local service, and lead-gen. Ad Lab exists because most ads training is either a 12-hour course you'll never finish or a group call where your specific situation never gets addressed. Every session is one person, one account, one hour of focused work.",
  bullets: [
    "Live screen-share via Zoom or Google Meet",
    "Tailored to your industry, budget, and current setup",
    "Hands-on work inside your actual ad account — not a demo",
    "Action items documented before you leave",
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "One session and I restructured my entire account. CPL went from $47 to $11 in the first week after the call.",
    name: "— Client Name",
    role: "DTC Founder",
  },
  {
    quote:
      "I've bought three Meta ads courses. None of them got me as far as a single hour with Brad.",
    name: "— Client Name",
    role: "Agency Owner",
  },
  {
    quote:
      "We were inside my account in two minutes and making real changes by minute ten. No fluff, no preamble.",
    name: "— Client Name",
    role: "Local Service Operator",
  },
];

export const FAQ = [
  {
    q: "I've tried Meta ads before and they didn't work. Why would this be different?",
    a: "Most people who've tried Meta ads were following an outdated course, guessing at settings, or had no one to diagnose what was actually wrong. Ad Lab is live, inside your specific account, with someone who has run paid acquisition professionally for a decade. What's broken in your account is specific to you — and that's exactly what we fix.",
  },
  {
    q: "Will you actually look at my account, or is this a generic walkthrough?",
    a: "Every session is conducted inside your real Meta Business Suite and Ads Manager via screen share. There is no generic demo, no pre-built account, no slides. What we work on is determined entirely by what's in front of us when the call starts.",
  },
  {
    q: "What if I'm a complete beginner?",
    a: "Beginners are welcome. If you've never run a single ad, we start from scratch — account structure, campaign setup, pixel, creative fundamentals. One hour is enough to get your first campaign built and launched correctly.",
  },
  {
    q: "Do I need a large budget to get value from a session?",
    a: "No. Strategy doesn't require a large budget — it requires knowing what you're doing. We've improved results for accounts spending $20/day and accounts spending $20,000/month. The session is built around what makes sense for your numbers.",
  },
  {
    q: "What do I actually get for $300?",
    a: "Sixty minutes of private, focused coaching. Live screen-share inside your account. Specific changes made in real time. A written summary of action items before you leave. No upsell. No follow-up pitch. Just the work.",
  },
];

export const FOOTER = {
  tagline: "Private Meta ads coaching by Brad Brown.",
  rights: `© ${new Date().getFullYear()} Ad Lab. All rights reserved.`,
};
