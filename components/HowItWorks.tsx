import { siteConfig } from "@/config/site";

export default function HowItWorks() {
  const { howItWorks } = siteConfig;

  return (
    <section className="bg-brand-100/60 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
          {howItWorks.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          {howItWorks.subheading}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-2">
          {howItWorks.steps.map((step, index) => (
            <div key={step.title} className="flex flex-1 flex-col items-center gap-2 sm:flex-row sm:items-stretch sm:gap-0">
              <div className="flex flex-1 flex-col items-center rounded-xl bg-white p-5 text-center shadow-sm sm:h-full">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-brand-900 sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {step.description}
                </p>
              </div>

              {index < howItWorks.steps.length - 1 && (
                <span
                  aria-hidden
                  className="text-xl text-brand-600 sm:mt-0 sm:py-4 sm:text-2xl"
                >
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
