/** Single source for external links and honest product claims. */

export const APP_URL = "https://app.viralyz.com";
export const SITE_URL = "https://www.viralyz.com";

/**
 * Every product-app page the marketing site may link to. Keep in step with
 * the app's navigation (shanepowel/viralyzapp `AppShell.tsx`);
 * `pnpm check:routes` fails on any app link that isn't listed here.
 */
export const appRoutes = {
  home: APP_URL,
  login: `${APP_URL}/login`,
  /** Opens the app's login screen on the "Create account" tab. */
  signup: `${APP_URL}/login?mode=signup`,
  discover: `${APP_URL}/discover`,
  brand: `${APP_URL}/brand`,
  studio: `${APP_URL}/studio`,
  creatives: `${APP_URL}/creatives`,
  results: `${APP_URL}/results`,
  account: `${APP_URL}/account`,
} as const;

export const routes = {
  home: "/",
  platform: "/platform",
  forBrands: "/for-sellers",
  pricing: "/pricing",
  tools: "/tools",
  blog: "/blog",
  about: "/about",
  trust: "/trust",
  changelog: "/changelog",
  contact: "/contact",
  affiliates: "/affiliates",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  login: appRoutes.login,
  signup: appRoutes.signup,
} as const;

export const CONTACT = {
  hello: "hello@viralyz.com",
  partnerships: "partnerships@viralyz.com",
} as const;

/** Digiteq Holdings Limited — public company details for trust surfaces. */
export const COMPANY = {
  legalName: "Digiteq Holdings Limited",
  number: "16095214",
  location: "Windsor, UK",
} as const;

/**
 * Honest, sustainable claims only. Anything we cannot evidence is null
 * and the consuming component must render its fallback (or nothing).
 */
export const stats = {
  activeSellers: null as number | null,
  variantsGenerated: null as number | null,
  calibrationRho: null as string | null,
} as const;

/**
 * The checks the app runs on every variant, in its order. Keep in step with
 * shanepowel/viralyzapp `src/lib/preflight/index.ts` (runPreflight).
 */
export const preflightChecks = [
  { name: "Contrast", kind: "rule" },
  { name: "Text area", kind: "rule" },
  { name: "Safe zone", kind: "rule" },
  { name: "Aspect ratio", kind: "rule" },
  { name: "Character limits", kind: "rule" },
  // The app reports policy as four rows (health, income, before/after,
  // personal attribute); the site counts them as one rule set.
  { name: "Policy", kind: "rule" },
  { name: "Hook strength", kind: "estimate" },
] as const;

/**
 * Product facts the marketing pages render in place of the design's
 * [N] / [PRICE] / [threshold] placeholders. Keep in sync with the app
 * (shanepowel/viralyzapp): signup grant, credits per variant, and the
 * Results calibration threshold.
 */
export const productFacts = {
  /** Credits granted on signup. */
  freeCredits: 10,
  /** Credits charged per generated variant (one placement). */
  creditsPerVariant: 1,
  /** Matched ads needed before Results shows a calibration reading. */
  calibrationThreshold: 20,
  /** Measured pre-flight rules per variant (everything in preflightChecks but the estimate). */
  preflightRules: preflightChecks.filter((c) => c.kind === "rule").length,
  /** All pre-flight checks shown per variant: the rules plus the hook estimate. */
  preflightChecks: preflightChecks.length,
  /** Minimum text contrast (WCAG AA, normal text) the contrast check enforces. */
  contrastMin: "4.5:1",
  /** Most of the canvas text may cover before the text-area check flags it. */
  textAreaMax: "35%",
  /** Meta feed/Stories primary-text limit the character check warns at. */
  primaryTextMax: 125,
} as const;

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** Spells out small counts for copy ("seven checks"); larger numbers stay digits. */
export function spell(n: number, capital = false): string {
  const word = NUMBER_WORDS[n] ?? String(n);
  return capital ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

/** Placements the app generates and checks for (viralyzapp lib/preflight/placements). */
export const placements = [
  "Meta feed 4:5",
  "Meta feed 1:1",
  "Stories 9:16",
  "TikTok 9:16",
] as const;

/** Product-truth stats band for /for-sellers (structural facts, not usage claims). */
export const productStats = [
  { value: String(placements.length), label: "Ad placements supported" },
  {
    value: String(productFacts.preflightChecks),
    label: `Checks on every ad: ${spell(productFacts.preflightRules)} rules and one estimate`,
  },
  { value: String(productFacts.freeCredits), label: "Free credits on signup" },
  { value: String(productFacts.calibrationThreshold), label: "Matched ads to unlock calibration" },
] as const;

export type CreditPack = {
  name: string;
  credits: number;
  /** Price in GBP pence. */
  pricePence: number;
  description: string;
  href: string;
};

/**
 * Self-serve credit packs. Empty until payments are live: the pricing page
 * then shows the free card and a "talk to us" card instead of invented prices.
 */
export const creditPacks: CreditPack[] = [];

/** How prices are quoted, e.g. "inc. VAT". null until confirmed. */
export const vatNote: string | null = null;

/**
 * What a credit buys. Only generation spends credits in the app today;
 * everything else is included.
 */
export const creditCosts = [
  { action: "Browse reference ads in Discover", credits: 0 },
  { action: "Import a brand from a store URL", credits: 0 },
  { action: "Generate one variant, one placement", credits: productFacts.creditsPerVariant },
  { action: "Pre-flight a variant", credits: 0 },
  { action: "Import and match a spend export", credits: 0 },
] as const;

/**
 * Real Results data for the marketing site. The site has no account data,
 * so this stays null and every chart renders its locked state.
 */
export const calibration = {
  matched: null as number | null,
  rho: null as string | null,
} as const;
