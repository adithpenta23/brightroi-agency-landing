import { siteConfig } from "@/config/site";

export default function WhyUs() {
  const { whyUs } = siteConfig;

  return (
    <section className="bg-brand-900 px-5 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">{whyUs.heading}</h2>

        <ul className="mt-10 space-y-4">
          {whyUs.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white">
                ✓
              </span>
              <span className="text-base leading-relaxed text-slate-100">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
