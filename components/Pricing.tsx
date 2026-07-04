import { siteConfig } from "@/config/site";

export default function Pricing() {
  const { pricing } = siteConfig;

  const exampleFee = Math.round(
    (pricing.exampleAdSpend * pricing.serviceFeePercent) / 100
  );
  const exampleTotal = pricing.exampleAdSpend + exampleFee;
  const formatInr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

  return (
    <section className="px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
            {pricing.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {pricing.subheading}
          </p>
        </div>

        <div className="mt-8 rounded-2xl border-2 border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-center text-sm leading-relaxed text-slate-700 sm:text-base">
            {pricing.trustStatement}
          </p>

          <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-slate-600">
                Your ad spend ({pricing.adSpendCoveragePercent}% goes to Meta)
              </span>
              <span className="text-sm font-semibold text-brand-900">
                {formatInr(pricing.exampleAdSpend)}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-slate-600">
                Our service fee ({pricing.serviceFeePercent}% of ad spend)
              </span>
              <span className="text-sm font-semibold text-accent-600">
                + {formatInr(exampleFee)}
              </span>
            </div>
            <div className="flex items-center justify-between bg-brand-100/60 px-4 py-3">
              <span className="text-sm font-semibold text-brand-900">
                Total monthly investment
              </span>
              <span className="text-base font-extrabold text-brand-900">
                {formatInr(exampleTotal)}
              </span>
            </div>
          </div>
          <p className="mt-2 text-center text-xs text-slate-400">
            Example based on a {formatInr(pricing.exampleAdSpend)} monthly ad spend.
          </p>

          <p className="mt-6 rounded-lg bg-brand-100 px-4 py-3 text-center text-sm font-medium text-brand-900">
            Minimum ad spend: ₹{pricing.minMonthlyAdSpend.toLocaleString("en-IN")}/month
          </p>

          <p className="mt-4 text-center text-xs text-slate-500 sm:text-sm">
            {pricing.comparisonNote}
          </p>
        </div>

        <div className="mt-8">
          <h3 className="text-center text-sm font-semibold tracking-wide text-slate-500 uppercase">
            What&apos;s included
          </h3>
          <ul className="mt-4 space-y-3">
            {pricing.servicesIncluded.map((service) => (
              <li
                key={service}
                className="flex items-start gap-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"
              >
                <span className="mt-0.5 text-brand-600">●</span>
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
