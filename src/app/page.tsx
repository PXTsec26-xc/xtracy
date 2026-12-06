'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { PxtCrest } from '@/components/common/PxtCrest';
import { classifyInput, analyzeNexusInput, NexusResult } from '@/lib/server/nexusEngine';
import {
  ShieldCheck,
  Mail,
  Share2,
  Cpu,
  FolderLock,
  BarChart3,
  Layers,
  Zap,
  Infinity as InfinityIcon,
  ArrowRight,
  Search,
  Sparkles,
  User,
  FileText,
  Eye,
  Scale,
  Newspaper,
  Building2,
  Info,
} from 'lucide-react';

export default function HomePage() {
  const [inputQuery, setInputQuery] = useState('');
  const [classifiedType, setClassifiedType] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<NexusResult | null>(null);

  const handleInputChange = (val: string) => {
    setInputQuery(val);
    if (val.trim()) {
      setClassifiedType(classifyInput(val));
    } else {
      setClassifiedType(null);
    }
  };

  const handleExecuteNexus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    setAnalyzing(true);
    try {
      const res = await analyzeNexusInput(inputQuery);
      setResult(res);

      if (typeof window !== 'undefined') {
        const historyRaw = localStorage.getItem('xtracy_nexus_history');
        const history = historyRaw ? JSON.parse(historyRaw) : [];
        localStorage.setItem('xtracy_nexus_history', JSON.stringify([res, ...history].slice(0, 10)));
      }
    } catch {
      // Handled gracefully
    } finally {
      setAnalyzing(false);
    }
  };

  const featureCards = [
    {
      title: 'Scam Check',
      desc: 'Detect and assess online fraud.',
      href: '/scam-check',
      icon: ShieldCheck,
    },
    {
      title: 'PhishLens',
      desc: 'Analyze emails and phishing attempts.',
      href: '/tools/phishlens',
      icon: Mail,
    },
    {
      title: 'OSINT Workspace',
      desc: 'Collect and correlate open-source intelligence.',
      href: '/nexus',
      icon: Share2,
    },
    {
      title: 'AI Assistant',
      desc: 'Security-focused analysis and guidance.',
      href: '/assistant',
      icon: Cpu,
      sparkle: true,
    },
    {
      title: 'Evidence Vault',
      desc: 'Encrypted and verifiable evidence management.',
      href: '/safe-vault',
      icon: FolderLock,
    },
    {
      title: 'Security Reports',
      desc: 'Professional investigation reports.',
      href: '/tools/report-generator',
      icon: BarChart3,
    },
  ];

  const bottomHighlights = [
    {
      title: 'Privacy First',
      subtitle: 'Your Data. Your Control.',
      icon: ShieldCheck,
      href: '/privacy-control',
    },
    {
      title: 'Unified Platform',
      subtitle: 'From Investigation to Reporting.',
      icon: Layers,
      href: '/nexus',
    },
    {
      title: 'High Performance',
      subtitle: 'Optimized. Scalable. Reliable.',
      icon: Zap,
      href: '/status',
    },
    {
      title: 'Sustainable',
      subtitle: 'Built for long-term impact.',
      icon: InfinityIcon,
      href: '/governance',
    },
  ];

  const provenanceLinks = [
    { label: 'About XTRACY', href: '/about', icon: Info },
    { label: 'Founder (Elliot PXT sec26)', href: '/founder', icon: User },
    { label: 'Governance & Policy', href: '/governance', icon: FileText },
    { label: 'Transparency & Trust', href: '/transparency', icon: Eye },
    { label: 'Intellectual Property', href: '/intellectual-property', icon: Scale },
    { label: 'Legal & Compliance', href: '/legal', icon: ShieldCheck },
    { label: 'Press & Updates', href: '/press', icon: Newspaper },
    { label: 'Organization (PXT)', href: '/organization', icon: Building2 },
  ];

  return (
    <div className="flex flex-col w-full bg-[#07111C]">
      {/* ════════════════════════════════════════════════════════════════════════
          ARCHITECTURAL HERO STAGE — EXACT REFERENCE COMPOSITION
          ════════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[calc(100dvh-4rem)] flex flex-col justify-between overflow-hidden">
        {/* Background Architectural HQ Scene */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/brand/pxt-hq-hero.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center lg:object-[62%_center]"
          />
          {/* Controlled Directional Midnight Navy Scrim for High-Contrast Readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(7,17,28,0.92) 0%, rgba(7,17,28,0.72) 40%, rgba(7,17,28,0.22) 72%, rgba(7,17,28,0.12) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,17,28,0.42) 0%, transparent 25%, transparent 62%, rgba(7,17,28,0.86) 100%)',
            }}
          />

          {/* Architectural Wing Signage Overlay (Desktop) — Positioned on Clean Facade Panel */}
          <div
            className="hidden lg:flex flex-col items-center justify-center text-center pointer-events-none"
            style={{
              position: 'absolute',
              right: '6%',
              top: '16.5%',
              width: '26%',
              height: '39%',
              transform: 'perspective(1100px) rotateY(-12deg) skewY(-3.2deg)',
            }}
          >
            <PxtCrest
              className="w-28 xl:w-32 h-auto drop-shadow-[0_6px_26px_rgba(232,185,95,0.55)] mb-2"
              decorative={true}
            />
            <span className="font-display italic font-black text-2xl xl:text-[26px] tracking-[0.09em] bg-gradient-to-r from-[#FFFFFF] via-[#F5D799] to-[#E8B95F] bg-clip-text text-transparent drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
              PXT SEC26
            </span>
            <div className="w-3/4 h-[1px] my-2 bg-gradient-to-r from-transparent via-[#E8B95F]/85 to-transparent" />
            <span className="font-display italic font-black text-2xl xl:text-[32px] tracking-[0.14em] text-[#F4F5F7] drop-shadow-[0_3px_14px_rgba(0,0,0,0.92)]">
              XTRACY
            </span>
            <span className="text-[11px] xl:text-xs font-semibold tracking-[0.4em] text-[#C5CBD2] uppercase mt-1">
              PHANTOMXTRACE
            </span>
          </div>
        </div>

        {/* Main Container Inside Hero Viewport */}
        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6 flex-1 flex flex-col justify-between gap-8">
          {/* Top-Left Hero Typography & CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center pt-2 sm:pt-4">
            <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-left">
              {/* Eyebrow */}
              <p className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.26em] text-[#C5CBD2] uppercase">
                <span className="text-[#E8B95F]">XTRACY 2.0</span>
                <span className="mx-2 text-[#E8B95F]/60">{"//"}</span>
                <span>CYBER INTELLIGENCE PLATFORM</span>
              </p>

              {/* Main Metallic Display Lockup & Headline */}
              <div className="flex flex-col gap-2">
                <div className="relative inline-flex flex-col w-fit">
                  <span className="font-display italic font-black tracking-tight text-4xl sm:text-5xl xl:text-[3.5rem] leading-none bg-gradient-to-b from-[#FFFFFF] via-[#F4F5F7] to-[#D9A94F] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] pr-3">
                    XTRACY <span className="bg-gradient-to-b from-[#F5D799] to-[#C99A43] bg-clip-text text-transparent">2.0</span>
                  </span>
                  <svg
                    viewBox="0 0 320 14"
                    fill="none"
                    aria-hidden="true"
                    className="w-full h-3 mt-1 opacity-90"
                  >
                    <defs>
                      <linearGradient id="swoosh-gold" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#E8B95F" stopOpacity="0.1" />
                        <stop offset="45%" stopColor="#F5D799" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#E8B95F" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 11 C88 3, 210 2, 314 9"
                      stroke="url(#swoosh-gold)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <h1 className="font-display font-bold tracking-[0.22em] text-sm sm:text-base xl:text-lg text-[#F4F5F7] uppercase flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>INTELLIGENCE.</span>
                  <span aria-hidden="true" className="text-[#E8B95F]">•</span>
                  <span>PRECISION.</span>
                  <span aria-hidden="true" className="text-[#E8B95F]">•</span>
                  <span>PRIVACY.</span>
                </h1>
              </div>

              {/* Supporting Copy */}
              <p className="text-sm sm:text-[15px] text-[#C5CBD2] leading-relaxed max-w-lg font-normal">
                A unified platform for digital investigation, threat analysis, OSINT, and evidence protection, built for individuals, organizations, and a safer digital world.
              </p>

              {/* Compact Mobile/Tablet Brand Card (since architectural wing is desktop-oriented) */}
              <div className="flex lg:hidden items-center gap-3 p-3 rounded-xl bg-[rgba(17,25,35,0.76)] border border-[rgba(232,185,95,0.32)] backdrop-blur-xl w-fit">
                <PxtCrest className="w-10 h-7 shrink-0" decorative={true} />
                <div className="flex flex-col leading-tight">
                  <span className="font-display italic font-bold text-xs text-[#E8B95F] tracking-wider">
                    PXT SEC26 // PHANTOMXTRACE
                  </span>
                  <span className="text-[11px] text-[#C5CBD2]">Sole Founder Corporate Identity</span>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex items-center gap-3.5 flex-wrap pt-1">
                <Link
                  href="/nexus"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F5D799] via-[#E8B95F] to-[#C99A43] hover:brightness-105 text-[#07111C] font-bold text-xs sm:text-sm tracking-wide shadow-[0_6px_26px_rgba(232,185,95,0.36)] transition-all flex items-center gap-2.5 shrink-0"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Security Console</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/tools"
                  className="px-6 py-3 rounded-xl bg-[rgba(20,29,40,0.74)] hover:bg-[rgba(28,40,54,0.88)] text-[#F4F5F7] border border-[rgba(232,185,95,0.45)] hover:border-[#E8B95F] font-semibold text-xs sm:text-sm tracking-wide transition-all flex items-center gap-2.5 backdrop-blur-xl shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
                >
                  <Layers className="w-4 h-4 text-[#E8B95F] shrink-0" aria-hidden="true" />
                  <span>Explore Platform</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Cluster: 6 Feature Cards + Horizontal Information Strip */}
          <div className="flex flex-col gap-3.5 pt-2">
            {/* Six Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {featureCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="pxt-glass-card rounded-2xl p-4 flex flex-col items-center text-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 group min-h-[124px]"
                  >
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[rgba(232,185,95,0.08)] border border-[rgba(232,185,95,0.28)] text-[#E8B95F] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                      {card.sparkle && (
                        <Sparkles
                          className="w-3 h-3 text-[#F5D799] absolute -top-1 -right-1"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <strong className="text-[#F4F5F7] text-[13px] font-bold tracking-tight group-hover:text-[#F5D799] transition-colors">
                      {card.title}
                    </strong>
                    <span className="text-[11px] text-[#C5CBD2] leading-snug">
                      {card.desc}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Horizontal Information Strip */}
            <div className="pxt-glass-panel rounded-2xl px-4 py-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-[rgba(232,185,95,0.22)] items-center">
              {/* PXT SEC26 Founder Series Emblem Slot */}
              <Link
                href="/founder"
                className="flex items-center justify-center lg:justify-start gap-2.5 lg:pr-4 group"
              >
                <svg
                  viewBox="0 0 24 36"
                  fill="none"
                  aria-hidden="true"
                  className="w-4 h-7 text-[#E8B95F] shrink-0 opacity-90"
                >
                  <path
                    d="M18 33C9 27 6 15 11 4M11 8C7 9 5 12 6 15M8 16C4 18 3 21 5 24M10 24C7 26 7 29 10 31"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex flex-col text-center leading-tight">
                  <span className="font-display italic font-extrabold text-sm tracking-wider bg-gradient-to-r from-[#F4F5F7] via-[#F3D184] to-[#E8B95F] bg-clip-text text-transparent group-hover:brightness-110">
                    PXT SEC26
                  </span>
                  <span className="text-[9px] font-mono tracking-[0.22em] text-[#C5CBD2] uppercase mt-0.5">
                    Founder Series
                  </span>
                </div>
                <svg
                  viewBox="0 0 24 36"
                  fill="none"
                  aria-hidden="true"
                  className="w-4 h-7 text-[#E8B95F] shrink-0 opacity-90 scale-x-[-1]"
                >
                  <path
                    d="M18 33C9 27 6 15 11 4M11 8C7 9 5 12 6 15M8 16C4 18 3 21 5 24M10 24C7 26 7 29 10 31"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>

              {bottomHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-center gap-3 pt-2.5 sm:pt-0 lg:px-4 group"
                  >
                    <div className="p-2 rounded-lg bg-[rgba(232,185,95,0.08)] border border-[rgba(232,185,95,0.28)] text-[#E8B95F] shrink-0 group-hover:border-[#E8B95F] transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <strong className="text-xs font-bold text-[#F4F5F7] group-hover:text-[#E8B95F] transition-colors">
                        {item.title}
                      </strong>
                      <span className="text-[10.5px] leading-snug text-[#C5CBD2]">
                        {item.subtitle}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════════
          BELOW THE FOLD: QUICK DIAGNOSTIC BAR & PROVENANCE DIRECTORY
          (Preserves full interactive inspection functionality without cluttering hero)
          ════════════════════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 flex flex-col gap-10">
        {/* Live NEXUS Instant Investigation Bar */}
        <GlassCard className="p-6 sm:p-7 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#E8B95F]">
                Instant Local Assessment Engine
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-[#F4F5F7] tracking-tight">
                Quick Target Inspection
              </h2>
            </div>
            <Link
              href="/nexus"
              className="text-xs font-semibold text-[#E8B95F] hover:underline inline-flex items-center gap-1"
            >
              <span>Launch Full Security Console</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <form onSubmit={handleExecuteNexus} className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full">
            <label htmlFor="home-nexus-input" className="visually-hidden">
              Target URL, domain, IP address, file hash, email, or suspicious message
            </label>
            <input
              id="home-nexus-input"
              type="text"
              aria-label="Target URL, domain, IP address, file hash, email, or suspicious message"
              value={inputQuery}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Paste URL, domain, IP address, file hash, email, or suspicious lure text..."
              className="w-full py-3 px-4 rounded-xl bg-[#07111C] border border-[rgba(232,185,95,0.35)] text-[#F4F5F7] placeholder-[#8E99A7] text-xs sm:text-sm focus:outline-none focus:border-[#E8B95F] transition-colors"
              required
            />
            <button
              type="submit"
              disabled={analyzing}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F5D799] via-[#E8B95F] to-[#C99A43] text-[#07111C] font-bold text-xs tracking-wide hover:brightness-105 transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{analyzing ? 'Analyzing...' : 'Investigate'}</span>
            </button>
          </form>

          {classifiedType && (
            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#07111C] border border-[rgba(232,185,95,0.25)] text-[11px] font-mono">
              <span className="text-[#C5CBD2]">Classified Target:</span>
              <span className="text-[#E8B95F] font-bold uppercase">{classifiedType}</span>
            </div>
          )}

          {result && (
            <div className="mt-2 pt-4 border-t border-[rgba(232,185,95,0.22)] flex flex-col gap-4 text-xs animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-[10px] text-[#E8B95F] uppercase font-bold font-mono">
                    NEXUS Diagnostic Output
                  </span>
                  <h3 className="text-sm font-bold text-[#F4F5F7] truncate max-w-xl">{result.input}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <Badge type="risk" value={result.riskLevel} size="md" />
                  <div className="flex items-center gap-1 font-mono">
                    <span className="text-xl font-black text-[#F4F5F7]">{result.riskScore}</span>
                    <span className="text-xs text-[#C5CBD2] font-bold">/100</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.factors.map((f, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border font-mono text-[11px] flex items-center justify-between ${
                      f.type === 'POSITIVE'
                        ? 'bg-emerald-950/35 border-emerald-800/70 text-emerald-300'
                        : 'bg-red-950/35 border-red-800/70 text-red-300'
                    }`}
                  >
                    <span>{f.description}</span>
                    <strong className="font-bold">{f.points > 0 ? `+${f.points}` : f.points} pts</strong>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#07111C] border border-[rgba(232,185,95,0.2)] flex flex-col gap-1.5">
                <strong className="text-[#F4F5F7] font-bold text-xs uppercase">
                  Recommended Actions:
                </strong>
                <ul className="list-disc pl-5 space-y-1 text-[#C5CBD2] text-xs">
                  {result.recommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </GlassCard>

        {/* Corporate Provenance Directory */}
        <div className="pxt-glass-panel rounded-2xl p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
          {provenanceLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="p-2.5 rounded-xl hover:bg-[rgba(232,185,95,0.1)] flex flex-col items-center justify-center gap-1.5 text-[#C5CBD2] hover:text-[#F4F5F7] transition-colors group"
              >
                <Icon className="w-4 h-4 text-[#E8B95F] group-hover:scale-105 transition-transform" aria-hidden="true" />
                <span className="text-[11px] font-medium leading-tight">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
