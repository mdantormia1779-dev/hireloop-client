// app/components/HeroSection.tsx

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(88,80,236,0.35),transparent_60%)]" />

      {/* Grid Arc */}
      <div className="absolute left-1/2 top-[58%] h-225 w-350 -translate-x-1/2 rounded-[100%] border border-indigo-500/20">
        <div className="absolute inset-0 rounded-[100%] bg-[radial-gradient(circle,rgba(99,102,241,0.12)_1px,transparent_1px)] bg-size-[40px_40px] mask-[linear-gradient(to_top,black,transparent)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-3 text-sm font-medium text-indigo-300">
          AI Hiring Platform
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          Your next role is <br />
          already looking for you
        </h1>

        <p className="mt-6 max-w-xl text-sm text-gray-400 md:text-base">
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button className="rounded-xl bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-200">
            Create a free account
          </button>

          <button className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium backdrop-blur-md transition hover:bg-white/10">
            View pricing
          </button>
        </div>
      </div>
    </section>
  );
}