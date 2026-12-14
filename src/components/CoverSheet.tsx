"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function CoverSheet() {
  return (
    <div id="top" className="pt-6 sm:pt-8">
      <SheetBlock
        slugLeft="PRASAD MHASKE · PERFORMANCE MARKETING PORTFOLIO"
        slugRight="SECTION 01/06: OVERVIEW"
      >
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0c0c0c] pb-3 font-plex text-[11px] sm:text-xs font-semibold uppercase tracking-[0.5px]">
          <span>B2B PERFORMANCE MARKETER · PAID ADS, ABM, SEO &amp; GEO</span>
          <span className="text-[#62625c]">
            {PRASAD_PROFILE.location} · {PRASAD_PROFILE.coords}
          </span>
        </div>

        {/* Tilted Platform Stickers Row */}
        <div
          aria-label="Platforms and technologies"
          className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {PRASAD_PROFILE.stickers.map((s) => (
            <span
              key={s.label}
              style={{ transform: `rotate(${s.tilt})` }}
              className="mr-sticker"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
          ))}
        </div>

        {/* Cover Body + Profile Ticket */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <h1 className="font-anton text-4xl sm:text-6xl lg:text-[72px] uppercase leading-[0.95] tracking-[0.3px] text-[#0c0c0c]">
              Paid Ads, ABM, SEO &amp; GEO that turn{" "}
              <span className="inline-block bg-[#ffed00] px-2 text-[#0c0c0c]">
                traffic into pipeline.
              </span>
            </h1>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#45453f]">
              {PRASAD_PROFILE.summary}
            </p>

            {/* Branded Contact Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#0c0c0c]/15 pt-4 font-plex text-xs font-semibold text-[#0c0c0c]">
              <a
                href={`mailto:${PRASAD_PROFILE.contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#ec008c] transition"
              >
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#ed1c24" strokeWidth="2.2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="underline underline-offset-4">
                  {PRASAD_PROFILE.contact.email}
                </span>
              </a>

              <a
                href={`tel:${PRASAD_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-[#00bf5d] transition"
              >
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#00bf5d" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{PRASAD_PROFILE.contact.phone}</span>
              </a>

              <a
                href={PRASAD_PROFILE.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00aeef] transition"
              >
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#00aeef" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span className="underline underline-offset-4">
                  {PRASAD_PROFILE.contact.websiteLabel}
                </span>
              </a>

              <a
                href={PRASAD_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0A66C2] transition"
              >
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="#0A66C2">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span className="underline underline-offset-4">LinkedIn</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-[#0c0c0c] bg-[#0c0c0c] px-5 py-3 text-sm font-bold text-[#fcfcfa] transition hover:-translate-y-0.5 hover:bg-[#3d5bff] hover:border-[#3d5bff]"
              >
                View PatSeer &amp; ip8.patseer.com Funnel
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#0c0c0c] bg-[#fcfcfa] px-5 py-3 text-sm font-bold text-[#0c0c0c] transition hover:-translate-y-0.5 hover:bg-[#ffed00]"
              >
                <Download className="h-4 w-4" />
                Download Resume PDF
              </a>
            </div>
          </div>

          {/* Right: Profile Snapshot Ticket */}
          <div className="lg:col-span-4 border border-[#0c0c0c] bg-[#fcfcfa]">
            <div className="flex items-center justify-between bg-[#0c0c0c] px-4 py-3 font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#fcfcfa]">
              <span>Profile Snapshot</span>
              <span className="text-[#ffed00]">B2B PERFORMANCE</span>
            </div>

            <div className="flex items-center gap-3.5 border-b border-[#0c0c0c]/15 bg-[#f2f2ee] p-3.5">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/prasad-avatar.jpg`}
                alt={PRASAD_PROFILE.name}
                className="h-16 w-16 shrink-0 border border-[#0c0c0c] object-cover"
              />
              <div>
                <div className="font-anton text-xl uppercase leading-none text-[#0c0c0c]">
                  {PRASAD_PROFILE.name}
                </div>
                <div className="mt-1 font-plex text-[11px] font-semibold text-[#45453f]">
                  {PRASAD_PROFILE.role} · {PRASAD_PROFILE.location}
                </div>
              </div>
            </div>

            {[
              ["Experience", "8+ Years (B2B & B2C)"],
              ["LinkedIn Ads", "₹500K/mo (300K + 200K)"],
              ["Google Ads", "₹400K/mo (200K each)"],
              ["Meta & Paid", "-50%+ CPC · +186% Clicks"],
              ["AI & Agents", "Grokbot Automation, Antigravity"],
              ["CRM & Intent", "HubSpot, Salesforce, Zoho"],
              ["Outbound", "Lemlist, Smartlead, Apollo"],
              ["Web Stack", "React, Next.js, WP, HTML/CSS"],
              ["Markets", "US, UK & Global Enterprise"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between gap-2 border-t border-[#0c0c0c]/12 px-3.5 py-2 font-plex text-[11px]"
              >
                <span className="uppercase text-[#62625c]">{k}</span>
                <span className="text-right font-bold text-[#0c0c0c]">{v}</span>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-[#0c0c0c]/15 bg-[#f2f2ee] px-3.5 py-2.5 font-plex text-[11px]">
              <span className="uppercase text-[#62625c]">Status</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0c0c0c]">
                <span className="h-2 w-2 rounded-full bg-[#00bf5d]" />
                Open to Roles
              </span>
            </div>
          </div>
        </div>

        {/* Hero Metrics Strip (mr-hero-metrics) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#0c0c0c] bg-[#f2f2ee]">
          {PRASAD_PROFILE.heroMetrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-4 flex flex-col gap-1.5 ${
                idx === 0
                  ? "bg-[#0c0c0c] text-[#fcfcfa]"
                  : "border-t sm:border-t-0 sm:border-l border-[#0c0c0c]/15"
              }`}
            >
              <div
                className={`font-anton text-3xl leading-none tracking-[0.3px] ${
                  idx === 0 ? "text-[#ffed00]" : "text-[#0c0c0c]"
                }`}
              >
                {m.num}
              </div>
              <div
                className={`font-plex text-[10px] font-semibold leading-snug ${
                  idx === 0 ? "text-[#d6d6cf]" : "text-[#45453f]"
                }`}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </SheetBlock>
    </div>
  );
}
