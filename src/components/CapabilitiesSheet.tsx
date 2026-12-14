import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function CapabilitiesSheet() {
  return (
    <SheetBlock
      id="capabilities"
      slugLeft="CORE SKILLS · MARTECH STACK & AI SYSTEMS"
      slugRight="SECTION 02/06: CAPABILITIES"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#0c0c0c] pb-6">
        <div className="space-y-2">
          <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#ec008c]">
            END-TO-END GROWTH ARCHITECTURE
          </span>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase leading-[0.98] tracking-[0.3px] text-[#0c0c0c]">
            Six growth pillars. Full-stack ownership.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#45453f]">
          From ₹900K/month LinkedIn &amp; Google Ads budgets to technical SEO/GEO,
          CRM attribution, Grokbot Automation &amp; Google Antigravity workflows,
          and React/Next.js/WordPress landing-page engineering.
        </p>
      </div>

      {/* 6-Card Skills Architecture Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {PRASAD_PROFILE.skillCards.map((card) => (
          <article
            key={card.code}
            className={`flex flex-col justify-between gap-4 border p-5 sm:p-6 transition hover:-translate-y-0.5 ${
              card.featured
                ? "border-[#0c0c0c] bg-[#0c0c0c] text-[#fcfcfa]"
                : "border-[#0c0c0c] bg-[#fcfcfa] text-[#0c0c0c]"
            }`}
          >
            <div className="space-y-3">
              {/* Top Header Row */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${
                  card.featured
                    ? "border-[#fcfcfa]/20"
                    : "border-[#0c0c0c]/15"
                }`}
              >
                <span
                  style={{ backgroundColor: card.swatch }}
                  className={`px-2.5 py-1 font-plex text-[11px] font-bold uppercase tracking-[0.45px] ${
                    card.darkTextBadge ? "text-[#0c0c0c]" : "text-[#fcfcfa]"
                  }`}
                >
                  {card.code}
                </span>
                <span
                  className={`font-plex text-[10px] font-bold uppercase tracking-[0.5px] ${
                    card.featured ? "text-[#ffed00]" : "text-[#62625c]"
                  }`}
                >
                  {card.kpi}
                </span>
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  card.featured ? "text-[#d6d6cf]" : "text-[#45453f]"
                }`}
              >
                {card.summary}
              </p>
            </div>

            {/* Structured Skill Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {card.tags.map((tag) => {
                const isHi = "hi" in tag && tag.hi;
                return (
                  <span
                    key={tag.label}
                    className={`font-plex text-[11px] font-semibold px-2.5 py-1 border ${
                      card.featured
                        ? isHi
                          ? "bg-[#ffed00] border-[#ffed00] text-[#0c0c0c] font-bold"
                          : "bg-[#1b1b1a] border-[#fcfcfa]/25 text-[#fcfcfa]"
                        : isHi
                        ? "bg-[#ffed00] border-[#0c0c0c] text-[#0c0c0c] font-bold"
                        : "bg-[#f2f2ee] border-[#0c0c0c]/20 text-[#0c0c0c]"
                    }`}
                  >
                    {tag.label}
                  </span>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </SheetBlock>
  );
}
