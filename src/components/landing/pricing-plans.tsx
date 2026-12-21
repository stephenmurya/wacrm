"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  MONTHS_PAID_PER_YEAR,
  PLANS,
  formatNaira,
  yearlyPrice,
} from "@/lib/landing/pricing";

type Billing = "monthly" | "yearly";

export function PricingPlans({ ctaHref }: { ctaHref: string }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const freeMonths = 12 - MONTHS_PAID_PER_YEAR;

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
                    billing === "yearly"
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

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const yearly = billing === "yearly";
          const price = yearly ? yearlyPrice(plan) : plan.monthly;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-7",
                plan.highlighted
                  ? "border-[#352FFF] shadow-[0_12px_40px_-12px_rgba(53,47,255,0.35)]"
                  : "border-slate-200",
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-7 rounded-full bg-[#352FFF] px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-900">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{plan.pitch}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-slate-900">
                  {formatNaira(price)}
                </span>
                <span className="text-sm text-slate-500">
                  {yearly ? "/year" : "/month"}
                </span>
              </p>
              <p className="mt-1 h-5 text-sm text-emerald-700">
                {yearly
                  ? `You save ${formatNaira(plan.monthly * freeMonths)}`
                  : ""}
              </p>
              <a
                href={ctaHref}
                className={cn(
                  "mt-6 rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352FFF]",
                  plan.highlighted
                    ? "bg-[#352FFF] text-white hover:bg-[#2a25d6]"
                    : "border border-slate-300 text-slate-900 hover:border-slate-400 hover:bg-slate-50",
                )}
              >
                Choose {plan.name}
              </a>
              <div className="mt-7 border-t border-slate-100 pt-6">
                {plan.includesPrevious && (
                  <p className="mb-3 text-sm font-medium text-slate-900">
                    {plan.includesPrevious}
                  </p>
                )}
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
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
        })}
      </div>
    </div>
  );
}
