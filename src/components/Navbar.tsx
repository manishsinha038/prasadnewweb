"use client";

import { Download } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { RegMark } from "./PrintPrimitives";

export function Navbar() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="no-print sticky top-0 z-30 w-full border-b border-[#0c0c0c]/15 bg-[#e4e4e0]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <RegMark />
          <span className="font-anton text-[26px] leading-none tracking-[0.4px] uppercase text-[#0c0c0c]">
            {PRASAD_PROFILE.wordmark}
          </span>
          <span className="hidden sm:inline-block border border-[#0c0c0c] bg-[#ffed00] px-2 py-0.5 font-plex text-[10px] font-bold uppercase text-[#0c0c0c]">
            Performance Marketer
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 font-plex text-xs font-semibold uppercase tracking-[0.5px] text-[#0c0c0c]">
          <a href="#capabilities" className="hover:text-[#ec008c] transition">
            Capabilities
          </a>
          <a href="#impact" className="hover:text-[#ec008c] transition">
            Impact
          </a>
          <a href="#experience" className="hover:text-[#ec008c] transition">
            Experience
          </a>
          <a href="#work" className="hover:text-[#ec008c] transition">
            Work
          </a>
          <a href="#faq" className="hover:text-[#ec008c] transition">
            FAQ
          </a>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden xl:inline-flex items-center gap-2 font-plex text-[11px] font-semibold uppercase tracking-[0.5px] text-[#45453f]">
            <span className="h-2 w-2 rounded-full bg-[#00bf5d] animate-pulse" />
            LIVE · OPEN TO ROLES
          </span>
          <a
            href={PRASAD_PROFILE.contact.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#0c0c0c] bg-[#fcfcfa] px-3.5 py-2 font-plex text-xs font-bold uppercase text-[#0c0c0c] transition hover:bg-[#ffed00]"
          >
            <Download className="h-3.5 w-3.5" />
            Resume PDF
          </a>
          <a
            href="#colophon"
            className="inline-flex items-center justify-center border border-[#0c0c0c] bg-[#0c0c0c] px-4 py-2 font-plex text-xs font-bold uppercase text-[#fcfcfa] transition hover:bg-[#ec008c] hover:border-[#ec008c]"
          >
            Let’s Talk
          </a>
        </div>
      </div>
    </nav>
  );
}
