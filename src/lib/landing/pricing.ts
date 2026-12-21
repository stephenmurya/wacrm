/**
 * Tethr's public prices, shown on the landing page (`src/app/page.tsx`).
 * Edit the numbers here; the page reads everything from this file.
 *
 * Yearly plans cost ten months' worth: pay for the year, get two
 * months free. Tier limits are sold, not enforced in the app yet —
 * set each client up on the plan they paid for.
 */

export const MONTHS_PAID_PER_YEAR = 10;

export type PlanId = "starter" | "growth" | "business";

export interface Plan {
  id: PlanId;
  name: string;
  /** One line on who the plan is for. */
  pitch: string;
  /** Price per month in naira, billed monthly. */
  monthly: number;
  /** What the plan includes, in plain words. */
  features: string[];
  /** Line shown above the feature list for higher tiers. */
  includesPrevious?: string;
  highlighted?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    pitch: "For small businesses getting their chats in order.",
    monthly: 25_000,
    features: [
      "1 WhatsApp business number",
      "Up to 3 team members",
      "One shared inbox for every chat",
      "Assign chats and leave private notes",
      "Customer list with labels",
      "Sales board to track every deal",
      "Saved quick replies",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    pitch: "For growing teams that sell and follow up on WhatsApp.",
    monthly: 45_000,
    highlighted: true,
    includesPrevious: "Everything in Starter, plus:",
    features: [
      "Up to 10 team members",
      "Send offers and updates to many customers at once",
      "See who received and read your messages",
      "Automatic replies and follow-ups",
      "Import your customer list from a spreadsheet",
      "Daily reports on reply times and sales",
    ],
  },
  {
    id: "business",
    name: "Business",
    pitch: "For busy businesses that want help replying around the clock.",
    monthly: 90_000,
    includesPrevious: "Everything in Growth, plus:",
    features: [
      "Unlimited team members",
      "AI assistant that drafts replies for your team",
      "AI that answers common questions for you, day and night",
      "Teach the AI your prices, policies and products",
      "Guided chat menus for orders and bookings",
      "Priority support",
    ],
  },
];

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
      "3 months of Tethr Growth included",
    ],
  },
];

export function yearlyPrice(plan: Plan): number {
  return plan.monthly * MONTHS_PAID_PER_YEAR;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
