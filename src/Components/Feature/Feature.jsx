// components/FeaturesSection.tsx

import {
  Search,
  BarChart3,
  Building2,
  Bookmark,
  Sparkles,
  FileText,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Search",
    desc: "Find your ideal job with advanced filters.",
  },
  {
    icon: BarChart3,
    title: "Salary Insights",
    desc: "Get real salary data to negotiate confidently.",
  },
  {
    icon: Building2,
    title: "Top Companies",
    desc: "Apply to vetted companies that are hiring.",
  },
  {
    icon: Bookmark,
    title: "Saved Jobs",
    desc: "Manage apps & favorites on your dashboard.",
  },
  {
    icon: Sparkles,
    title: "One-Click Apply",
    desc: "Simplify your job applications for an easier process.",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    desc: "Create professional resumes with modern templates.",
  },
  {
    icon: BadgeCheck,
    title: "Skill-Based Matching",
    desc: "Discover jobs that match your skills and experience.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth Resources",
    desc: "Boost your career with quick interview tips.",
  },
];

export default function Feature() {
  return (
    <section className="w-full bg-black py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 flex justify-center">
          <div className="px-10 py-6 text-center">
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
              Features Job
            </p>

            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
              Everything you need
              <br />
              to succeed
            </h2>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="flex gap-4 p-5 transition-all duration-300 hover:border-blue-400"
              >
                <div className="mt-1">
                  <Icon className="h-5 w-5 text-violet-300" />
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-zinc-400">
                    {feature.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}