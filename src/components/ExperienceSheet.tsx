import { ArrowUpRight } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function ExperienceSheet() {
  const { patseer, ip8, pageEnd, funnelStages } = PRASAD_PROFILE;

  return (
    <SheetBlock
      id="experience"
      slugLeft="WORK EXPERIENCE · B2B SAAS + AGENCY CONSULTING"
      slugRight="SECTION 04/06: EXPERIENCE"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#0c0c0c] pb-6">
        <div className="space-y-2">
          <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#3d5bff]">
            8+ YEARS IN-HOUSE &amp; AGENCY EXECUTION
          </span>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase leading-[0.98] tracking-[0.3px] text-[#0c0c0c]">
            Pipeline ownership across B2B SaaS &amp; 30+ client brands.
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 border border-[#0c0c0c] bg-[#ffed00] px-3.5 py-2 font-plex text-xs font-bold uppercase text-[#0c0c0c]">
          Active Spend: ₹900K/mo (₹500K LI + ₹400K GAds)
        </div>
      </div>

      {/* Block 1: PatSeer Technologies */}
      <div className="mt-8 border border-[#0c0c0c] bg-[#fcfcfa] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0c0c0c]/15 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-anton text-2xl sm:text-3xl uppercase tracking-[0.3px] text-[#0c0c0c]">
                {patseer.company}
              </h3>
              <span className="border border-[#0c0c0c] bg-[#00aeef] px-2.5 py-0.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa]">
                {patseer.budget}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 font-plex text-xs font-semibold text-[#3d5bff]">
              {patseer.roles.map((r) => (
                <span
                  key={r.title}
                  className="border border-[#0c0c0c]/15 bg-[#f2f2ee] px-2.5 py-1 text-[#0c0c0c]"
                >
                  {r.title} ({r.period})
                </span>
              ))}
            </div>
          </div>
          <span className="font-plex text-xs font-bold uppercase text-[#62625c]">
            {patseer.period}
          </span>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#45453f]">
          {patseer.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0c0c0c]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Block 2: Shared TOFU-MOFU-BOFU Funnel + ip8.patseer.com Spotlight */}
      <div className="mt-6 border-2 border-[#0c0c0c] border-l-[6px] border-l-[#ec008c] bg-[#fcfcfa] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0c0c0c]/15 pb-4">
          <div className="space-y-1.5">
            <div className="font-plex text-[11px] font-bold uppercase tracking-[0.5px] text-[#ec008c]">
              PRODUCT GROWTH SPOTLIGHT · UNIFIED LINKEDIN &amp; GOOGLE ADS FUNNEL
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={ip8.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-anton text-2xl sm:text-3xl uppercase tracking-[0.3px] text-[#0c0c0c] hover:text-[#ec008c] transition"
              >
                {ip8.name}
                <ArrowUpRight className="h-5 w-5" />
              </a>
              <span className="border border-[#0c0c0c] bg-[#ec008c] px-2.5 py-0.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa]">
                {ip8.budget}
              </span>
            </div>
          </div>
          <span className="font-plex text-xs font-bold uppercase text-[#62625c]">
            {ip8.period}
          </span>
        </div>

        {/* 3-Stage TOFU / MOFU / BOFU Funnel Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 border border-[#0c0c0c] bg-[#f2f2ee]">
          {funnelStages.map((stage, idx) => (
            <div
              key={stage.num}
              className={`p-4 flex flex-col justify-between gap-3 ${
                idx > 0
                  ? "border-t md:border-t-0 md:border-l border-[#0c0c0c]/15"
                  : ""
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-plex text-[11px] font-bold uppercase tracking-[0.5px] text-[#0c0c0c]">
                  <span
                    className="h-2.5 w-2.5 shrink-0"
                    style={{ backgroundColor: stage.swatch }}
                  />
                  {stage.num}
                </div>
                <h4 className="font-anton text-lg uppercase tracking-[0.3px] text-[#0c0c0c]">
                  {stage.title}
                </h4>
                <p className="text-xs leading-relaxed text-[#45453f]">
                  {stage.desc}
                </p>
              </div>
              <div className="border-t border-[#0c0c0c]/15 pt-2 font-plex text-[11px] font-bold text-[#0c0c0c]">
                {stage.metric}
              </div>
            </div>
          ))}
        </div>

        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#45453f]">
          {ip8.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#ec008c]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Block 3: Page End Company */}
      <div className="mt-6 border border-[#0c0c0c] bg-[#f2f2ee] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0c0c0c]/15 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-anton text-2xl sm:text-3xl uppercase tracking-[0.3px] text-[#0c0c0c]">
                {pageEnd.company}
              </h3>
              <span className="border border-[#0c0c0c] bg-[#00bf5d] px-2.5 py-0.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa]">
                {pageEnd.badge}
              </span>
            </div>
            <div className="mt-1.5 font-plex text-xs font-semibold text-[#3d5bff]">
              {pageEnd.role}
            </div>
          </div>
          <span className="font-plex text-xs font-bold uppercase text-[#62625c]">
            {pageEnd.period}
          </span>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#45453f]">
          {pageEnd.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0c0c0c]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </SheetBlock>
  );
}
