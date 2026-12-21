import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  Check,
  Inbox,
  KanbanSquare,
  Megaphone,
  Users,
} from "lucide-react";

import { PricingPlans } from "@/components/landing/pricing-plans";
import { SETUP_OPTIONS, formatNaira } from "@/lib/landing/pricing";

// The landing page is the one public page that should be found on
// search engines; the root layout marks the rest of the app noindex.
export const metadata: Metadata = {
  title: { absolute: "Tethr — Your business WhatsApp, run by your whole team" },
  description:
    "Tethr puts every customer chat on your business WhatsApp in one place, so your team can reply faster, follow up on time and close more sales.",
  robots: { index: true, follow: true },
};

/**
 * Where "Talk to us" buttons go. Set NEXT_PUBLIC_SALES_WHATSAPP to your
 * WhatsApp number in international format, digits only (e.g.
 * 2348012345678); until then the buttons fall back to the sign-up page.
 */
function contactHref(message: string): string {
  const number = process.env.NEXT_PUBLIC_SALES_WHATSAPP?.replace(/\D/g, "");
  if (!number) return "/signup";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const TALK_TO_US = contactHref("Hi Tethr, I'd like to get my business set up.");

const PROBLEMS = [
  "One phone gets passed around the office, and nobody knows who replied to whom.",
  "Customers message at night or on weekends, and the sale goes cold by morning.",
  "You promise to follow up, then the chat gets buried under a hundred new ones.",
];

const FEATURES = [
  {
    icon: Inbox,
    title: "One inbox for the whole team",
    body: "Everyone works from the same WhatsApp number on their own laptop or phone. No more passing one phone around.",
  },
  {
    icon: Users,
    title: "Know every customer",
    body: "Every chat is saved to a customer profile with labels and notes, so anyone on your team can pick up where someone left off.",
  },
  {
    icon: KanbanSquare,
    title: "Track every sale",
    body: "Move each deal from first message to paid on a simple board, and see at a glance what is waiting on you.",
  },
  {
    icon: Megaphone,
    title: "Reach all your customers at once",
    body: "Send new arrivals, promos and reminders to the right customers, and see who received and read them.",
  },
  {
    icon: BellRing,
    title: "Follow up automatically",
    body: "Welcome new customers, send reminders and tag hot leads without lifting a finger.",
  },
  {
    icon: Bot,
    title: "Reply while you sleep",
    body: "An AI assistant learns your prices and policies, answers common questions day and night, and hands over to your team when it matters.",
  },
];

const STEPS = [
  {
    title: "Talk to us",
    body: "Tell us about your business and pick a plan. We'll tell you exactly what you need.",
  },
  {
    title: "We set you up",
    body: "We connect your WhatsApp number to Tethr and bring in your customers. Or we do the whole setup for you.",
  },
  {
    title: "Your team starts selling",
    body: "Your staff log in and start replying from one place, with training from us.",
  },
];

const FAQS = [
  {
    q: "Can I keep using my current WhatsApp number?",
    a: "Yes, as long as it's a number you can move fully to Tethr. Once connected, the number works through Tethr instead of the regular WhatsApp app on a phone. If you'd rather keep your current number on your phone, we'll help you get a new one for the business.",
  },
  {
    q: "Will my customers notice anything different?",
    a: "They'll keep chatting with you on WhatsApp as usual. The difference is that they'll get faster, better replies, and they'll see your business name instead of just a number.",
  },
  {
    q: "Does WhatsApp charge anything on top?",
    a: "Replying to customers who message you is free. When you start a conversation yourself, such as a promo or a reminder, WhatsApp charges a small fee per message. WhatsApp bills this directly to your business card. We don't add anything on top.",
  },
  {
    q: "How many staff can use it?",
    a: "Starter includes 3 team members, Growth includes 10, and Business has no limit. Each person gets their own login, so you can see who said what.",
  },
  {
    q: "What if I don't know how to set up a Facebook business account?",
    a: "That's what our Done for you package is for. We handle the whole setup with Facebook and WhatsApp, and it comes with 3 months of Tethr included.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. Monthly plans can be cancelled before your next month starts. Your WhatsApp number and business account stay yours.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Tethr home">
            <Image
              src="/brand/tethr-icon.png"
              alt=""
              width={32}
              height={32}
              className="rounded-lg"
              priority
            />
            <span className="text-lg font-bold tracking-tight">Tethr</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <a href="#how-it-works" className="hidden rounded-md px-3 py-2 text-sm text-slate-600 hover:text-slate-900 sm:block">
              How it works
            </a>
            <a href="#pricing" className="hidden rounded-md px-3 py-2 text-sm text-slate-600 hover:text-slate-900 sm:block">
              Pricing
            </a>
            <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900">
              Log in
            </Link>
            <a
              href={TALK_TO_US}
              className="rounded-lg bg-[#352FFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2a25d6]"
            >
              Get started
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(53,47,255,0.10),transparent)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#352FFF]/20 bg-[#352FFF]/5 px-3 py-1 text-sm font-medium text-[#352FFF]">
                Built for businesses that sell on WhatsApp
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
                Your business WhatsApp, run by your whole team.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Tethr puts every customer chat in one place, so your team can
                reply faster, follow up on time and close more sales, all from
                one WhatsApp number.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TALK_TO_US}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#352FFF] px-6 py-3.5 text-base font-semibold text-white shadow-[0_8px_24px_-8px_rgba(53,47,255,0.6)] hover:bg-[#2a25d6]"
                >
                  Talk to us on WhatsApp
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </a>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50"
                >
                  See pricing
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                {["Official WhatsApp connection", "Setup done with you", "Cancel anytime"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check aria-hidden className="h-4 w-4 text-[#352FFF]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <InboxIllustration />
          </div>
        </section>

        {/* Problem */}
        <section className="border-y border-slate-100 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              WhatsApp is where your customers buy. It shouldn&apos;t be where sales get lost.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {PROBLEMS.map((problem) => (
                <p
                  key={problem}
                  className="rounded-xl border border-slate-200 bg-white p-6 text-base leading-relaxed text-slate-700"
                >
                  {problem}
                </p>
              ))}
            </div>
            <p className="mt-8 text-lg font-medium text-slate-900">
              Tethr fixes all three.
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#352FFF]">
              What you get
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything your team needs to sell on WhatsApp
            </h2>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#352FFF]/10 text-[#352FFF]">
                  <Icon aria-hidden className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-[#352FFF] text-white">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Up and running in days, not months
            </h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-base font-bold text-[#352FFF]">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Simple pricing, in naira
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Pay monthly, or pay for the year and get 2 months free.
              </p>
            </div>
            <div className="mt-12">
              <PricingPlans ctaHref={TALK_TO_US} />
            </div>
            <p className="mt-6 text-center text-sm text-slate-500">
              Prices are per business. WhatsApp&apos;s own message fees are billed
              by WhatsApp directly to you. Replies to customers are free.
            </p>

            {/* Setup */}
            <div className="mt-24">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Choose how you get set up
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                  A one-time fee to connect your business to WhatsApp properly.
                </p>
              </div>
              <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
                {SETUP_OPTIONS.map((option) => (
                  <div
                    key={option.name}
                    className={
                      option.highlighted
                        ? "relative flex flex-col rounded-2xl border border-slate-900 bg-slate-900 p-7 text-white"
                        : "flex flex-col rounded-2xl border border-slate-200 bg-white p-7"
                    }
                  >
                    {option.highlighted && (
                      <span className="absolute -top-3 left-7 rounded-full bg-[#352FFF] px-3 py-1 text-xs font-semibold text-white">
                        No technical work for you
                      </span>
                    )}
                    <h3 className="text-lg font-semibold">{option.name}</h3>
                    <p className={option.highlighted ? "mt-1 text-sm text-white/70" : "mt-1 text-sm text-slate-600"}>
                      {option.pitch}
                    </p>
                    <p className="mt-6 flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight">
                        {formatNaira(option.price)}
                      </span>
                      <span className={option.highlighted ? "text-sm text-white/60" : "text-sm text-slate-500"}>
                        one-time
                      </span>
                    </p>
                    <ul className="mt-6 flex-1 space-y-3">
                      {option.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm">
                          <Check
                            aria-hidden
                            className={option.highlighted ? "mt-0.5 h-4 w-4 shrink-0 text-white" : "mt-0.5 h-4 w-4 shrink-0 text-[#352FFF]"}
                          />
                          <span className={option.highlighted ? "text-white/90" : "text-slate-700"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={contactHref(`Hi Tethr, I'm interested in the ${option.name} package.`)}
                      className={
                        option.highlighted
                          ? "mt-8 rounded-lg bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-100"
                          : "mt-8 rounded-lg border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-slate-50"
                      }
                    >
                      Ask about {option.name}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Questions business owners ask us
          </h2>
          <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden
                    className="text-xl font-normal text-slate-400 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl rounded-3xl bg-slate-900 px-8 py-16 text-center text-white sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Stop losing sales in your WhatsApp chats.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Send us a message and we&apos;ll have your team set up this week.
            </p>
            <a
              href={TALK_TO_US}
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#352FFF] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#4640ff]"
            >
              Talk to us on WhatsApp
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
          <Image src="/brand/tethr-logo-blue.png" alt="Tethr" width={70} height={47} />
          <nav aria-label="Footer" className="flex gap-6 text-sm text-slate-600">
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#faq" className="hover:text-slate-900">Questions</a>
            <Link href="/login" className="hover:text-slate-900">Log in</Link>
          </nav>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Tethr</p>
        </div>
      </footer>
    </div>
  );
}

/** A drawn (not screenshotted) inbox, so it never shows real customer data. */
function InboxIllustration() {
  const chats = [
    { name: "Amaka O.", text: "Is the black one still available?", time: "2m", tag: "New", active: true },
    { name: "Tunde B.", text: "Ok I've sent the transfer", time: "9m", tag: "Paid" },
    { name: "Grace E.", text: "Can you deliver to Lekki?", time: "21m", tag: "Delivery" },
    { name: "Ibrahim S.", text: "Thank you!", time: "1h" },
  ];
  return (
    <div aria-hidden className="relative">
      <div className="absolute -inset-4 -z-10 rounded-[28px] bg-[#352FFF]/10 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)]">
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="ml-3 text-xs font-medium text-slate-500">Team inbox · 4 open chats</span>
        </div>
        <div className="grid grid-cols-[0.9fr_1.1fr]">
          <ul className="border-r border-slate-100">
            {chats.map((chat) => (
              <li
                key={chat.name}
                className={chat.active ? "border-l-2 border-[#352FFF] bg-[#352FFF]/5 px-4 py-3" : "border-l-2 border-transparent px-4 py-3"}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{chat.name}</span>
                  <span className="text-[11px] text-slate-400">{chat.time}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-500">{chat.text}</p>
                {chat.tag && (
                  <span className="mt-1.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                    {chat.tag}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-col bg-slate-50/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Amaka O.</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                Assigned to Chioma
              </span>
            </div>
            <div className="mt-4 flex flex-1 flex-col gap-2.5 text-xs">
              <p className="max-w-[85%] self-start rounded-xl rounded-tl-sm bg-white px-3 py-2 text-slate-700 shadow-sm">
                Hi, is the black one still available? 😊
              </p>
              <p className="max-w-[85%] self-end rounded-xl rounded-tr-sm bg-[#352FFF] px-3 py-2 text-white">
                Yes it is! It&apos;s ₦18,500. Want me to reserve one for you?
              </p>
              <p className="max-w-[85%] self-start rounded-xl rounded-tl-sm bg-white px-3 py-2 text-slate-700 shadow-sm">
                Yes please, deliver to Yaba
              </p>
            </div>
            <div className="mt-4 rounded-lg border border-[#352FFF]/20 bg-white px-3 py-2 text-[11px] text-slate-500">
              <span className="font-medium text-[#352FFF]">AI suggestion:</span> Great! Delivery to Yaba is ₦2,000 and arrives tomorrow.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
