"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function CredentialsFaqSheet() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <SheetBlock
      id="faq"
      slugLeft="EDUCATION · CERTIFICATIONS & EXECUTIVE FAQ"
      slugRight="SECTION 06/06: CREDENTIALS"
    >
      {/* Top Grid: Education + Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b border-[#0c0c0c] pb-8">
        {/* Education & Languages */}
        <div className="lg:col-span-5 border border-[#0c0c0c] bg-[#f2f2ee] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="border-b border-[#0c0c0c] pb-2 font-plex text-xs font-bold uppercase tracking-[0.6px] text-[#0c0c0c]">
              Education &amp; Academic Foundation
            </div>
            {PRASAD_PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-start justify-between gap-3 border-b border-[#0c0c0c]/12 pb-3 last:border-b-0 last:pb-0"
              >
                <div>
                  <div className="font-bold text-sm text-[#0c0c0c]">
                    {edu.degree}
                  </div>
                  <div className="text-xs text-[#45453f] mt-0.5">
                    {edu.institution}
                  </div>
                </div>
                <span className="font-plex text-[11px] font-bold text-[#62625c] whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-[#0c0c0c]/15 pt-3 font-plex text-xs text-[#45453f]">
            <strong className="text-[#0c0c0c] uppercase">Languages:</strong>{" "}
            {PRASAD_PROFILE.languages.join(" · ")} &nbsp;|&nbsp;{" "}
            <strong className="text-[#0c0c0c] uppercase">Base:</strong>{" "}
            {PRASAD_PROFILE.location}
          </div>
        </div>

        {/* Certifications */}
        <div className="lg:col-span-7 border border-[#0c0c0c] bg-[#fcfcfa] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#0c0c0c] pb-2 mb-4">
            <span className="font-plex text-xs font-bold uppercase tracking-[0.6px] text-[#0c0c0c]">
              Verified Certifications
            </span>
            <span className="bg-[#ffed00] border border-[#0c0c0c] px-2 py-0.5 font-plex text-[10px] font-bold uppercase text-[#0c0c0c]">
              {PRASAD_PROFILE.certifications.length} CREDENTIALS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRASAD_PROFILE.certifications.map((cert, i) => (
              <div
                key={cert}
                className="flex items-center gap-2.5 border border-[#0c0c0c]/15 bg-[#f2f2ee] px-3 py-2.5 font-plex text-xs font-semibold text-[#0c0c0c]"
              >
                <span className="font-bold text-[#ec008c]">
                  0{i + 1}
                </span>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-8">
        <div className="mb-5 space-y-1.5">
          <span className="font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#ec008c]">
            COMMON HIRING &amp; STRATEGY QUESTIONS
          </span>
          <h2 className="font-anton text-3xl sm:text-4xl uppercase leading-none text-[#0c0c0c]">
            Quick answers before the interview.
          </h2>
        </div>

        <div className="border border-[#0c0c0c] divide-y divide-[#0c0c0c]/15">
          {PRASAD_PROFILE.faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="bg-[#fcfcfa]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#f2f2ee] transition cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-[#0c0c0c]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0c0c0c] transition-transform ${
                      isOpen ? "rotate-180 text-[#ec008c]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#0c0c0c]/10 bg-[#f2f2ee] px-5 py-4 text-sm leading-relaxed text-[#45453f]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SheetBlock>
  );
}
