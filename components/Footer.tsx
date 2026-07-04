"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { trackPixelEvent } from "@/lib/metaPixel";

export default function Footer() {
  const { agency, business } = siteConfig;

  return (
    <footer className="bg-brand-900 px-5 py-10 text-slate-200">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <Image
            src={business.logoUrl}
            alt={agency.name}
            width={176}
            height={96}
            className="h-14 w-auto rounded-md bg-white/5 p-1.5"
          />
          <div>
            <p className="text-base font-semibold text-white">{agency.name}</p>
            <p className="text-sm text-slate-400">{agency.tagline}</p>
          </div>

          <a
            href={`tel:${business.phoneDial}`}
            onClick={() => trackPixelEvent("Contact", { method: "call" })}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/20"
          >
            📞 Call {business.phoneDisplay}
          </a>

          <div className="mt-2 space-y-1 text-xs text-slate-400">
            <p>{business.address}</p>
            <p>{business.email}</p>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            © {new Date().getFullYear()} {agency.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
