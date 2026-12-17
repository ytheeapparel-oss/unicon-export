import React from "react";
import Link from "next/link";
import { Globe, ArrowRight, ShieldCheck, PhoneCall, Mail, Linkedin, Facebook, Instagram } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { InternationalRegionSelector } from "@/components/layout/InternationalRegionSelector";

export function AnnouncementBar() {
  return (
    <aside aria-label="Export Notice" className="bg-[#F7F5F0] text-[#4A4742] text-[11px] border-b border-[#E8E3DA] py-2 px-4 sm:px-8 tracking-wide">
      <div className="w-full max-w-[1680px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
        {/* Left: 3 Social Media Buttons & Origin / Export Capability */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center sm:justify-start">
          {/* Top Left Social Media Buttons: LinkedIn, Facebook, Instagram */}
          <div className="flex items-center gap-1.5 pr-2.5 border-r border-[#DCD6CC]" aria-label="Social Media Profiles">
            {/* 1. LinkedIn */}
            <a
              href={COMPANY_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="w-6 h-6 rounded-full bg-white border border-[#DDD8CF] flex items-center justify-center text-[#555] hover:text-[#0A66C2] hover:border-[#0A66C2] hover:bg-[#0A66C2]/5 transition-all shadow-2xs"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            {/* 2. Facebook */}
            <a
              href={COMPANY_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Page"
              title="Facebook"
              className="w-6 h-6 rounded-full bg-white border border-[#DDD8CF] flex items-center justify-center text-[#555] hover:text-[#1877F2] hover:border-[#1877F2] hover:bg-[#1877F2]/5 transition-all shadow-2xs"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            {/* 3. Instagram */}
            <a
              href={COMPANY_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              title="Instagram"
              className="w-6 h-6 rounded-full bg-white border border-[#DDD8CF] flex items-center justify-center text-[#555] hover:text-[#E4405F] hover:border-[#E4405F] hover:bg-[#E4405F]/5 transition-all shadow-2xs"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
          </div>

          <span className="inline-flex items-center gap-1.5 text-cognac font-bold tracking-widest uppercase text-[9px] bg-[#ECE7DF] px-2.5 py-0.5 border border-cognac/30">
            <Globe className="w-3 h-3 text-cognac" /> B2B Export Atelier
          </span>
          <span className="text-[#6A665E] hidden md:inline font-light">
            Direct Custom Manufacturing & Private Label Exports to USA, UK, EU, UAE, Australia & Japan
          </span>
          <span className="text-[#6A665E] md:hidden font-light">
            Luxury Leather Goods Manufacturer & Global Exporter
          </span>
        </div>

        {/* Right: Direct Email, WhatsApp, Compliance & Catalogue */}
        <div className="flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-3 text-[11px] font-medium min-w-0">
          <a
            href="mailto:uniconexport@gmail.com"
            className="text-[#4A4742] hover:text-cognac transition-colors inline-flex items-center gap-1.5 font-sans"
            title="Email Export Desk"
          >
            <Mail className="w-3 h-3 text-cognac" />
            <span className="hidden sm:inline">Email:</span> uniconexport@gmail.com
          </a>
          <a
            href={COMPANY_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4A4742] hover:text-cognac transition-colors inline-flex items-center gap-1.5 font-sans"
          >
            <PhoneCall className="w-3 h-3 text-cognac" />
            <span className="hidden sm:inline">WhatsApp Desk:</span> {COMPANY_INFO.whatsapp}
          </a>
          <InternationalRegionSelector />
          <Link
            href="/catalogue-request"
            className="text-charcoal hover:text-cognac transition-colors inline-flex items-center gap-1 font-bold underline underline-offset-4 decoration-cognac/60 hover:decoration-cognac"
          >
            Download Catalogue <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
