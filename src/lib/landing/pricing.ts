/**
 * Tethr's public prices, shown on the landing page (`src/app/page.tsx`).
 * Edit the numbers here; the page reads everything from this file.
 *
 * One plan for now. Tiers and self-serve sign-up come after the first
 * ten businesses. The yearly price is ten months' worth: pay for the
 * year, get two months free.
 */

export const MONTHS_PAID_PER_YEAR = 10;

export interface Plan {
  name: string;
  pitch: string;
  /** Price per month in naira, billed monthly. */
  monthly: number;
  /** What the plan includes, in plain words. */
  features: string[];
}

export const PLAN: Plan = {
  name: "Tethr",
  pitch: "Everything your team needs to sell on WhatsApp.",
  monthly: 45_000,
  features: [
    "Your WhatsApp business number, shared by your whole team",
    "Every staff member gets their own login",
    "One inbox for every customer chat",
    "Assign chats and leave private notes",
    "Customer list with labels and history",
    "Sales board to track every deal",
    "Send offers and updates to many customers at once",
    "See who received and read your messages",
    "Automatic replies and follow-ups",
    "AI assistant that drafts replies and answers common questions",
    "Daily reports on reply times and sales",
    "Support from a real person on WhatsApp",
  ],
};

export interface SetupOption {
  name: string;
  price: number;
  pitch: string;
  features: string[];
  highlighted?: boolean;
}

export const SETUP_OPTIONS: SetupOption[] = [
  {
    name: "Guided setup",
    price: 150_000,
    pitch: "You already have a Facebook business account. We connect the rest.",
    features: [
      "We connect your WhatsApp number to Tethr",
      "We bring in your existing customer list",
      "A training session for you and your team",
    ],
  },
  {
    name: "Done for you",
    price: 950_000,
    pitch: "Never touched the Facebook business tools? We handle all of it.",
    highlighted: true,
    features: [
      "We create and set up your Facebook business account",
      "We register your WhatsApp number and business name",
      "We get your first message templates approved",
      "Team training and a 30-day check-in",
      "3 months of Tethr included",
    ],
  },
];

export function yearlyPrice(plan: Plan = PLAN): number {
  return plan.monthly * MONTHS_PAID_PER_YEAR;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
