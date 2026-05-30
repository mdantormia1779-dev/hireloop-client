// components/PricingSection.tsx

"use client";

import { Button } from "@heroui/react";
import { Check, ArrowRight } from "lucide-react";
import clsx from "clsx";

const plans = [
  {
    name: "Starter",
    price: "$0",
    desc: "Start building your insights hub",
    features: [
      "Basic AI-powered feeds",
      "Verified crypto news",
      "Company trend updates",
      "Weekly email reports",
    ],
    active: false,
  },
  {
    name: "Growth",
    price: "$17",
    desc: "Start building your insights hub",
    features: [
      "Daily AI news feed",
      "Real-time market data",
      "Company insights & analytics",
      "Weekly reports dashboard",
    ],
    active: true,
  },
  {
    name: "Premium",
    price: "$99",
    desc: "Start building your insights hub",
    features: [
      "Enterprise AI feeds",
      "Market prediction dashboard",
      "Priority customer support",
      "Unlimited team dashboards",
    ],
    active: false,
  },
];

export default function PricingSection() {
  return (
    <section className="bg-black py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-violet-400">
            Pricing
          </p>

          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Pay for the leverage,
            <br />
            not the listings
          </h2>

          {/* Toggle */}
          <div className="mt-7 flex items-center justify-center">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-2 py-1">
              <button className="rounded-full bg-white px-4 py-1 text-xs font-medium text-black">
                Monthly
              </button>

              <button className="px-3 py-1 text-xs text-zinc-400">
                Yearly
              </button>

              <span className="rounded-full bg-fuchsia-600 px-2 py-0.5 text-[10px] font-semibold">
                -15%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={clsx(
                "relative rounded-2xl border p-6 transition-all duration-300",
                plan.active
                  ? "border-white/20 bg-zinc-900 shadow-[0_0_40px_rgba(168,85,247,0.15)]"
                  : "border-white/10 bg-[#080808]"
              )}
            >
              {/* Header */}
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <div className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                    {plan.name}
                  </div>

                  <h3 className="text-4xl font-bold">
                    {plan.price}
                    <span className="ml-1 text-sm font-medium text-zinc-400">
                      / month
                    </span>
                  </h3>
                </div>
              </div>

              <p className="mb-6 text-sm text-zinc-400">{plan.desc}</p>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-zinc-300"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      <Check className="h-3 w-3 text-violet-300" />
                    </div>

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Button
                radius="full"
                className={clsx(
                  "mt-8 w-full font-medium",
                  plan.active
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "bg-zinc-900 text-white border border-white/10"
                )}
                endContent={<ArrowRight size={16} />}
              >
                Choose This Plan
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}