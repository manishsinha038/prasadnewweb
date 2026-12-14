"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, Phone } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";

export function ColophonFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PRASAD_PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="colophon"
      className="w-full border-t border-[#fcfcfa]/20 bg-[#0c0c0c] text-[#fcfcfa]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#fcfcfa]/20 pb-10">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#ffed00]">
              READY TO SCALE B2B PIPELINE
            </span>
            <h2 className="font-anton text-4xl sm:text-6xl uppercase leading-[0.95] tracking-[0.3px] text-[#fcfcfa]">
              Let&apos;s turn your paid budget &amp; SEO into qualified SQLs.
            </h2>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#a5a59e]">
              Managing ₹900K/month across LinkedIn Ads (₹500K/mo) and Google Ads
              (₹400K/mo: ₹200K each for PatSeer &amp; ip8.patseer.com), Meta
              Ads, ABM, SEO/GEO, Grokbot Automation &amp; Google Antigravity workflows, and
              full-stack web CRO.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href={`mailto:${PRASAD_PROFILE.contact.email}`}
              className="inline-flex items-center justify-center gap-2 border border-[#ffed00] bg-[#ffed00] px-5 py-3.5 font-plex text-xs font-bold uppercase text-[#0c0c0c] transition hover:bg-[#fcfcfa] hover:border-[#fcfcfa]"
            >
              <Mail className="h-4 w-4" />
              Email {PRASAD_PROFILE.contact.email}
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 border border-[#fcfcfa]/25 bg-[#1b1b1a] px-3 py-2.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa] transition hover:border-[#ffed00] hover:text-[#ffed00] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00bf5d]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#fcfcfa]/25 bg-[#1b1b1a] px-3 py-2.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa] transition hover:border-[#00aeef] hover:text-[#00aeef]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Contact & Links Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-plex text-xs text-[#a5a59e]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`tel:${PRASAD_PROFILE.contact.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 text-[#fcfcfa] hover:text-[#00bf5d] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#00bf5d]" />
              {PRASAD_PROFILE.contact.phone}
            </a>
            <a
              href={PRASAD_PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#fcfcfa] hover:text-[#00aeef] transition"
            >
              <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn Profile
            </a>
            <a
              href={PRASAD_PROFILE.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#fcfcfa] hover:text-[#ffed00] transition underline underline-offset-4"
            >
              {PRASAD_PROFILE.contact.websiteLabel}
            </a>
          </div>

          <div className="text-[11px] uppercase tracking-[0.5px]">
            PRASAD MHASKE · PERFORMANCE MARKETER · PUNE, INDIA
          </div>
        </div>
      </div>
    </footer>
  );
}
