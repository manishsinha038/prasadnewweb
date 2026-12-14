import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function ImpactDarkSheet() {
  return (
    <SheetBlock
      id="impact"
      dark
      slugLeft="PROVABLE COMMERCIAL IMPACT · OPERATING PHILOSOPHY"
      slugRight="SECTION 03/06: PROOF & P&L"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#fcfcfa]/20 pb-7">
        <div className="space-y-2">
          <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#ffed00]">
            PIPELINE ACCOUNTABILITY
          </span>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase leading-[0.98] tracking-[0.3px] text-[#fcfcfa]">
            Numbers that move pipeline, not vanity dashboards.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#a5a59e]">
          Every campaign ties directly to MQL-to-SQL conversion, CPL/CAC
          efficiency, CRM attribution hygiene, and sales-accepted revenue across
          US, UK, and global markets.
        </p>
      </div>

      {/* Giant Anton Stat Blocks */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PRASAD_PROFILE.darkStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between gap-5 border border-[#fcfcfa]/20 bg-[#1b1b1a] p-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="h-2.5 w-10 inline-block"
                  style={{ backgroundColor: stat.color }}
                />
                <span className="font-plex text-[10px] font-bold uppercase tracking-[0.5px] text-[#a5a59e]">
                  VERIFIED RESULT
                </span>
              </div>

              <div className="font-anton text-5xl sm:text-6xl leading-none tracking-[0.4px] text-[#fcfcfa]">
                {stat.num}
                {stat.unit && (
                  <span style={{ color: stat.color }}>{stat.unit}</span>
                )}
              </div>

              <h3 className="font-plex text-xs font-bold uppercase tracking-[0.5px] text-[#ffed00]">
                {stat.label}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#d6d6cf]">
              {stat.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Operating Philosophy 3-Column Strip */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border border-[#fcfcfa]/20 bg-[#141413]">
        {[
          {
            code: "PRINCIPLE 01",
            title: "Unified Paid Media Discipline",
            desc: "Running ₹500K/mo LinkedIn Ads (TOFU–MOFU–BOFU + ABM) alongside ₹400K/mo Google Ads (₹200K/mo each domain) with synchronized negative-keyword, bidding, and creative sprint cycles.",
          },
          {
            code: "PRINCIPLE 02",
            title: "Clean CRM & Sales Feedback Loops",
            desc: "Enforcing strict UTM governance, GTM/GA4 conversion tracking, HubSpot, Salesforce, and Zoho CRM sync, and 6sense intent scoring so Sales and Marketing optimize for SQLs, not raw form fills.",
          },
          {
            code: "PRINCIPLE 03",
            title: "Full-Stack Web + AI Velocity",
            desc: "Shipping landing pages directly in React, Next.js, and WordPress while using Grokbot Automation, Google Antigravity, and GEO/AEO workflows to cut iteration time and boost conversion rate.",
          },
        ].map((p, idx) => (
          <div
            key={p.code}
            className={`p-6 space-y-2 ${
              idx > 0
                ? "border-t md:border-t-0 md:border-l border-[#fcfcfa]/15"
                : ""
            }`}
          >
            <div className="font-plex text-[10px] font-bold uppercase tracking-[0.6px] text-[#00aeef]">
              {p.code}
            </div>
            <h3 className="font-anton text-xl uppercase tracking-[0.3px] text-[#fcfcfa]">
              {p.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#a5a59e]">
              {p.desc}
            </p>
          </div>
        ))}
      </div>
    </SheetBlock>
  );
}
