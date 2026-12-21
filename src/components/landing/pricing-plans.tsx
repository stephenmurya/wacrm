"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { MESSAGES, whatsAppLink } from "@/lib/landing/contact";
import {
  MONTHS_PAID_PER_YEAR,
  PLAN,
  formatNaira,
  yearlyPrice,
} from "@/lib/landing/pricing";

type Billing = "monthly" | "yearly";

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const freeMonths = 12 - MONTHS_PAID_PER_YEAR;
  const yearly = billing === "yearly";
  const price = yearly ? yearlyPrice() : PLAN.monthly;

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm"
        >
          {(["monthly", "yearly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={billing === option}
              onClick={() => setBilling(option)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352FFF]",
                billing === option
                  ? "bg-[#352FFF] text-white"
                  : "text-slate-600 hover:text-slate-900",
              )}
            >
              {option === "monthly" ? "Monthly" : "Yearly"}
              {option === "yearly" && (
                <span
                  className={cn(
                    "ml-2 rounded-full px-2 py-0.5 text-xs",
                    yearly
                      ? "bg-white/20 text-white"
                      : "bg-emerald-50 text-emerald-700",
                  )}
                >
                  {freeMonths} months free
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl overflow-hidden rounded-2xl border border-[#352FFF] bg-white shadow-[0_12px_40px_-12px_rgba(53,47,255,0.35)] md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col bg-[#352FFF] p-8 text-white">
          <h3 className="text-lg font-semibold">{PLAN.name}</h3>
          <p className="mt-1 text-sm text-white/80">{PLAN.pitch}</p>
          <p className="mt-8 flex items-baseline gap-1">
            <span className="text-5xl font-bold tracking-tight">
              {formatNaira(price)}
            </span>
            <span className="text-sm text-white/70">
              {yearly ? "/year" : "/month"}
            </span>
          </p>
          <p className="mt-2 h-5 text-sm text-white/90">
            {yearly
              ? `You save ${formatNaira(PLAN.monthly * freeMonths)} a year`
              : `Or ${formatNaira(yearlyPrice())} a year, 2 months free`}
          </p>
          <a
            href={whatsAppLink(yearly ? MESSAGES.yearly : MESSAGES.monthly)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 pt-3 text-center text-sm font-semibold text-[#352FFF] transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-md:mt-8"
          >
            Get started on WhatsApp
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
        <ul className="grid content-start gap-3 p-8 sm:grid-cols-1">
          {PLAN.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm text-slate-700">
              <Check
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-[#352FFF]"
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
