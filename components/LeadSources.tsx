import { siteConfig } from "@/config/site";

const ICONS: Record<(typeof siteConfig.leadSources.platforms)[number], React.ReactNode> = {
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#fff"
        d="M15.5 12.5h-2.1V20h-3.1v-7.5H8.7V9.9h1.6V8.4c0-1.55.75-3.4 3.4-3.4l2.1.01v2.5h-1.4c-.35 0-.7.24-.7.85v1.55h2.1l-.3 2.6z"
      />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="50%" stopColor="#E1306C" />
          <stop offset="100%" stopColor="#5851DB" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="16.2" cy="7.8" r="0.9" fill="#fff" />
    </svg>
  ),
};

export default function LeadSources() {
  const { leadSources } = siteConfig;

  return (
    <section className="px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
          {leadSources.heading}
        </h2>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          {leadSources.subheading}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {leadSources.platforms.map((platform) => (
            <div key={platform} className="flex flex-col items-center gap-2">
              {ICONS[platform]}
              <span className="text-sm font-medium text-slate-700">{platform}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
