import { PLAN, formatNaira, yearlyPrice } from "./pricing";

/**
 * Tethr's sales WhatsApp number, in international format, digits only.
 * NEXT_PUBLIC_SALES_WHATSAPP overrides it without a code change.
 */
const DEFAULT_SALES_WHATSAPP = "2349166334633"; // 0916 633 4633

export function salesWhatsAppNumber(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SALES_WHATSAPP?.replace(/\D/g, "");
  return fromEnv || DEFAULT_SALES_WHATSAPP;
}

/** A wa.me link that opens a chat with Tethr, message already typed in. */
export function whatsAppLink(message: string): string {
  return `https://wa.me/${salesWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export const MESSAGES = {
  general:
    "Hi Tethr! 👋 I'd like to get my business set up on Tethr. Can you tell me how to get started?",
  monthly: `Hi Tethr! 👋 I'd like to subscribe to Tethr on the monthly plan (${formatNaira(PLAN.monthly)}/month). What are the next steps?`,
  yearly: `Hi Tethr! 👋 I'd like to subscribe to Tethr on the yearly plan (${formatNaira(yearlyPrice())}/year, 2 months free). What are the next steps?`,
  setup: (packageName: string, price: string) =>
    `Hi Tethr! 👋 I'm interested in the ${packageName} package (${price}). Can you tell me more?`,
} as const;
