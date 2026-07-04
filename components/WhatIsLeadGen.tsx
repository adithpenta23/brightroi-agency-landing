import { siteConfig } from "@/config/site";

const ICONS: React.ReactNode[] = [
  // Real, Interested Buyers — people
  <svg key="buyers" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <circle cx="9" cy="8" r="3" />
    <path strokeLinecap="round" d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <circle cx="17" cy="7.5" r="2.3" />
    <path strokeLinecap="round" d="M15.5 12.2c2.4.3 4 2 4 4.8" />
  </svg>,
  // You Focus On Closing — target
  <svg key="closing" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </svg>,
  // Measurable Results — bar chart
  <svg key="results" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path strokeLinecap="round" d="M4 20V10M12 20V4M20 20v-7" />
  </svg>,
  // Faster Than Traditional Marketing — lightning bolt
  <svg key="faster" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
  </svg>,
];

export default function WhatIsLeadGen() {
  const { whatIsLeadGen } = siteConfig;

  return (
    <section className="px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
          {whatIsLeadGen.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          {whatIsLeadGen.subheading}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {whatIsLeadGen.points.map((point, index) => (
            <div
              key={point.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                {ICONS[index]}
              </div>
              <h3 className="mt-3 text-base font-semibold text-brand-900">
                {point.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
