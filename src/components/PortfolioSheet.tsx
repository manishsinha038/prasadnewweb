import { ArrowUpRight } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function PortfolioSheet() {
  return (
    <SheetBlock
      id="work"
      slugLeft="COMMERCIAL PORTFOLIO · LIVE WEBSITES & CAMPAIGNS"
      slugRight="SECTION 05/06: SELECTED WORK"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#0c0c0c] pb-6">
        <div className="space-y-2">
          <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#00bf5d]">
            FLAGSHIP LAUNCHES · B2B, SAAS, E-COM &amp; HEALTHCARE
          </span>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase leading-[0.98] tracking-[0.3px] text-[#0c0c0c]">
            High-impact websites &amp; acquisition engines shipped to production.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#45453f]">
          B2B SaaS growth funnels, US healthcare job portals, Shopify
          storefronts, and custom patient dashboards shipped end-to-end.
        </p>
      </div>

      {/* 2-Column Commercial Work Grid (Featured + 2x2) */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {PRASAD_PROFILE.projects.map((proj) => (
          <a
            key={proj.num}
            href={proj.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col justify-between gap-4 border border-[#0c0c0c] bg-[#fcfcfa] p-5 sm:p-6 transition hover:-translate-y-0.5 hover:bg-[#f2f2ee] ${
              proj.num === "01" ? "md:col-span-2 bg-[#f2f2ee]" : ""
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#0c0c0c]/15 pb-3">
                <div className="flex items-center gap-2 font-plex text-[11px] font-bold uppercase tracking-[0.5px] text-[#62625c]">
                  <span
                    className="h-3 w-3 shrink-0 border border-[#0c0c0c]/20"
                    style={{ backgroundColor: proj.swatch }}
                  />
                  <span>
                    {proj.num} · {proj.category}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#0c0c0c] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ec008c]" />
              </div>

              <h3 className="font-anton text-2xl uppercase tracking-[0.3px] text-[#0c0c0c] group-hover:text-[#3d5bff] transition">
                {proj.name}
              </h3>

              <p className="text-sm leading-relaxed text-[#45453f]">
                {proj.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {proj.stack.map((s) => (
                <span
                  key={s}
                  className="border border-[#0c0c0c]/20 bg-[#f2f2ee] group-hover:bg-[#fcfcfa] px-2.5 py-0.5 font-plex text-[10px] font-bold uppercase text-[#0c0c0c]"
                >
                  {s}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </SheetBlock>
  );
}
