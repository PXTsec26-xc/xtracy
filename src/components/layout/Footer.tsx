'use client';

import React from 'react';
import Link from 'next/link';
import { XtracyLogo } from '@/components/common/XtracyLogo';
import { Lock, CheckCircle2, ExternalLink, LogOut } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[rgba(232,185,95,0.22)] bg-[#07111C] pt-12 pb-8 text-[#C5CBD2] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Brand, Founder & Mission */}
        <div className="flex flex-col gap-3 md:col-span-1">
          <XtracyLogo variant="hq" size="md" showSubtitle={true} />
          <p className="text-[#E8B95F] text-[11px] font-semibold uppercase tracking-[0.2em] font-mono">
            INTELLIGENCE • PRECISION • PRIVACY
          </p>
          <div className="p-3 rounded-xl bg-[#111923] border border-[rgba(232,185,95,0.28)] text-[11px] leading-relaxed text-[#C5CBD2]">
            <span className="font-bold text-[#F4F5F7] block mb-0.5">Official Project Provenance</span>
            Founded by <strong className="text-[#E8B95F]">Elliot PXT sec26</strong> under the <strong className="text-[#F4F5F7]">PhantomXTrace (PXT)</strong> defensive cybersecurity identity.
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => window.location.replace('https://www.google.com')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/70 hover:bg-red-900 border border-red-800/70 text-red-200 font-semibold text-[11px] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quick Exit</span>
            </button>
          </div>
        </div>

        {/* Col 2: Core Modules */}
        <div className="flex flex-col gap-2">
          <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#E8B95F] mb-1 font-mono">
            Platform Modules
          </h4>
          <Link href="/scam-check" className="hover:text-[#F4F5F7] transition-colors">
            Scam Check Engine
          </Link>
          <Link href="/tools/phishlens" className="hover:text-[#F4F5F7] transition-colors">
            PhishLens Analyzer
          </Link>
          <Link href="/nexus" className="hover:text-[#F4F5F7] transition-colors">
            OSINT Workspace (NEXUS)
          </Link>
          <Link href="/assistant" className="hover:text-[#F4F5F7] transition-colors">
            XTRACY AI Assistant
          </Link>
          <Link href="/safe-vault" className="hover:text-[#F4F5F7] transition-colors">
            Evidence Vault (AES-GCM)
          </Link>
          <Link href="/tools/report-generator" className="hover:text-[#F4F5F7] transition-colors">
            Security Reports &amp; Verifier
          </Link>
          <Link href="/tools" className="text-[#E8B95F] hover:underline font-semibold pt-1">
            Explore All Security Tools →
          </Link>
        </div>

        {/* Col 3: Research & Solutions */}
        <div className="flex flex-col gap-2">
          <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#E8B95F] mb-1 font-mono">
            Research &amp; Solutions
          </h4>
          <Link href="/tools/security-posture" className="hover:text-[#F4F5F7] transition-colors">
            Security Posture Check
          </Link>
          <Link href="/intelligence" className="hover:text-[#F4F5F7] transition-colors">
            CISA KEV ThreatWatch Feed
          </Link>
          <Link href="/global-safety" className="hover:text-[#F4F5F7] transition-colors">
            Global Safety Network
          </Link>
          <Link href="/learning" className="hover:text-[#F4F5F7] transition-colors">
            Cybersecurity Knowledge Base
          </Link>
          <Link href="/governance" className="hover:text-[#F4F5F7] transition-colors">
            Governance &amp; Pilot Scope
          </Link>
          <Link href="/transparency" className="hover:text-[#F4F5F7] transition-colors">
            Transparency &amp; Status
          </Link>
          <Link href="/test-lab" className="hover:text-[#F4F5F7] transition-colors">
            Security Test Lab
          </Link>
        </div>

        {/* Col 4: Legal & Ownership */}
        <div className="flex flex-col gap-2">
          <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#E8B95F] mb-1 font-mono">
            Trust &amp; Corporate Identity
          </h4>
          <Link href="/founder" className="hover:text-[#F4F5F7] transition-colors font-semibold text-[#F4F5F7]">
            Founder Profile — Elliot PXT sec26
          </Link>
          <Link href="/about" className="hover:text-[#F4F5F7] transition-colors">
            About XTRACY &amp; PhantomXTrace
          </Link>
          <Link href="/intellectual-property" className="hover:text-[#F4F5F7] transition-colors">
            Intellectual Property &amp; Trademarks
          </Link>
          <Link href="/ownership" className="hover:text-[#F4F5F7] transition-colors">
            Declaration of Ownership
          </Link>
          <Link href="/legal" className="hover:text-[#F4F5F7] transition-colors">
            Legal Terms &amp; Defensive Policy
          </Link>
          <Link href="/accessibility" className="hover:text-[#F4F5F7] transition-colors">
            Accessibility Controls (WCAG 2.2 AA)
          </Link>
          <a
            href="https://github.com/PXTsec26-xc/xtracy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#C5CBD2] hover:text-[#E8B95F] pt-1"
          >
            <span>GitHub Repository</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom Legal & Architecture Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-[rgba(232,185,95,0.18)] flex flex-col gap-3 text-[11px] text-[#C5CBD2]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>
            XTRACY 2.0 Cybersecurity Intelligence Platform — Sole Founder <strong className="text-[#F4F5F7]">Elliot PXT sec26</strong> / <strong className="text-[#E8B95F]">PhantomXTrace (PXT)</strong>.
          </p>
          <div className="flex items-center gap-4 text-[11px] shrink-0">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> SSRF-Pinned Audits
            </span>
            <span className="flex items-center gap-1 text-[#E8B95F]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" /> AES-GCM Local Vault
            </span>
          </div>
        </div>
        <p className="text-[10px] text-[#8E99A7] leading-normal">
          XTRACY is dedicated exclusively to authorized defensive cybersecurity, security awareness, and verifiable threat analysis. Automated heuristics provide decision support and do not constitute legal certification or replace independent forensic investigations.
        </p>
      </div>
    </footer>
  );
};
