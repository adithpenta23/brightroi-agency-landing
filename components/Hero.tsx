import { siteConfig } from "@/config/site";

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-brand-900 px-5 pt-14 pb-16 text-white sm:pt-20 sm:pb-24">
      {/* lightweight decorative pattern, no image request */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-brand-100 sm:text-sm">
          {hero.eyebrow}
        </p>

        <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-5xl sm:leading-tight">
          {hero.headline}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {hero.subheadline}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href="#lead-form"
            className="inline-flex w-full max-w-xs items-center justify-center rounded-lg bg-accent-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-accent-600/20 transition-colors duration-150 hover:bg-accent-600 active:scale-[0.98] sm:w-auto"
          >
            {hero.ctaLabel}
          </a>
          <span className="text-xs text-slate-300">{hero.ctaSubtext}</span>
        </div>
      </div>
    </section>
  );
}
