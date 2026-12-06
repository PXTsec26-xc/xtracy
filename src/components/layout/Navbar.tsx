'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { XtracyLogo } from '@/components/common/XtracyLogo';
import { UserNavMenu } from '@/components/auth/UserNavMenu';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  Bell,
  Shield,
  ShieldCheck,
  Briefcase,
  Lock,
  Terminal,
  FileText,
  Mail,
  Globe,
  LogOut,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  href: string;
  snippet: string;
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);

  const platformRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (platformRef.current && !platformRef.current.contains(e.target as Node)) {
        setPlatformOpen(false);
      }
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPlatformOpen(false);
        setSolutionsOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery.trim())}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (json?.success && Array.isArray(json.data?.items)) {
          setSearchResults(json.data.items);
        }
      } catch {
        // Silent cancel on typing
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const platformItems = [
    { name: 'Security Console (NEXUS)', desc: 'Unified OSINT & multi-vector workspace', href: '/nexus', icon: Briefcase },
    { name: 'Scam Check', desc: 'Detect and assess online fraud', href: '/scam-check', icon: ShieldCheck },
    { name: 'PhishLens', desc: 'Analyze emails and phishing attempts', href: '/tools/phishlens', icon: Mail },
    { name: 'AI Assistant', desc: 'Security-focused analysis and guidance', href: '/assistant', icon: Sparkles },
    { name: 'Evidence Vault', desc: 'Encrypted and verifiable evidence management', href: '/safe-vault', icon: Lock },
    { name: 'Security Reports', desc: 'Professional investigation reports & verification', href: '/tools/report-generator', icon: FileText },
    { name: 'All Security Tools →', desc: 'Explore complete diagnostic tool directory', href: '/tools', icon: ArrowRight },
  ];

  const solutionsItems = [
    { name: 'Security Posture Check', desc: 'Passive HTTPS, DNS & header audit', href: '/tools/security-posture', icon: Shield },
    { name: 'Global Safety Network', desc: 'Official national CERTs & emergency help', href: '/global-safety', icon: Globe },
    { name: 'Security Test Lab', desc: 'In-browser cryptographic self-tests', href: '/test-lab', icon: Terminal },
    { name: 'Organization Preview (PXT)', desc: 'Workspace governance UI preview', href: '/organization', icon: Briefcase },
    { name: 'Founder Identity', desc: 'Elliot PXT sec26 — Sole Founder', href: '/founder', icon: ShieldCheck },
    { name: 'Legal, IP & Governance', desc: 'Ownership, transparency & compliance', href: '/legal', icon: FileText },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      setSearchOpen(false);
      router.push(searchResults[0].href);
    } else if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push('/tools');
    }
  };

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  const isHome = pathname === '/';
  const isPlatformActive =
    pathname.startsWith('/tools') ||
    pathname === '/nexus' ||
    pathname === '/scam-check' ||
    pathname === '/safe-vault' ||
    pathname === '/assistant' ||
    pathname === '/evidence';
  const isSolutionsActive =
    pathname === '/global-safety' ||
    pathname === '/organization' ||
    pathname === '/womens-safety' ||
    pathname === '/test-lab';
  const isResearchActive = pathname === '/intelligence' || pathname === '/threat-map';
  const isResourcesActive = pathname === '/learning' || pathname === '/changelog' || pathname === '/press';
  const isAboutActive =
    pathname === '/about' ||
    pathname === '/founder' ||
    pathname === '/governance' ||
    pathname === '/transparency' ||
    pathname === '/legal' ||
    pathname === '/intellectual-property' ||
    pathname === '/ownership';

  return (
    <header className="sticky top-0 z-50 w-full bg-[rgba(7,17,28,0.78)] backdrop-blur-2xl border-b border-[rgba(232,185,95,0.22)] shadow-[0_10px_34px_rgba(0,0,0,0.55)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left Brand Lockup + Reference Diagonal Divider */}
        <div className="flex items-center gap-4 shrink-0">
          <XtracyLogo variant="hq" size="sm" priority={true} />
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-6 w-px bg-[rgba(232,185,95,0.35)] rotate-[18deg]"
          />
        </div>

        {/* Center Desktop Site Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-medium">
          <Link
            href="/"
            aria-current={isHome ? 'page' : undefined}
            className={`relative px-3.5 py-2 rounded-lg transition-colors ${
              isHome
                ? 'text-[#F4F5F7] font-semibold'
                : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
            }`}
          >
            <span>Home</span>
            {isHome && (
              <span
                aria-hidden="true"
                className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#E8B95F] to-transparent shadow-[0_0_12px_rgba(232,185,95,0.9)]"
              />
            )}
          </Link>

          {/* Platform Dropdown */}
          <div className="relative" ref={platformRef}>
            <button
              type="button"
              aria-expanded={platformOpen}
              aria-controls="nav-platform-popover"
              onClick={() => {
                setPlatformOpen((v) => !v);
                setSolutionsOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                isPlatformActive ? 'text-[#E8B95F] font-semibold' : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
              }`}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${platformOpen ? 'rotate-180 text-[#E8B95F]' : ''}`}
                aria-hidden="true"
              />
            </button>

            {platformOpen && (
              <div
                id="nav-platform-popover"
                className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-[rgba(13,22,34,0.96)] border border-[rgba(232,185,95,0.38)] backdrop-blur-2xl p-2 shadow-2xl flex flex-col gap-1 z-50 animate-fadeIn"
              >
                <div className="px-3 py-1.5 border-b border-[rgba(232,185,95,0.18)] text-[10px] uppercase font-mono font-bold tracking-widest text-[#E8B95F]">
                  XTRACY 2.0 Modules
                </div>
                {platformItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setPlatformOpen(false)}
                      className="p-2.5 rounded-xl hover:bg-[rgba(232,185,95,0.1)] flex items-center gap-3 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-[rgba(20,29,40,0.9)] border border-[rgba(232,185,95,0.28)] text-[#E8B95F]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col">
                        <strong className="text-[#F4F5F7] text-xs group-hover:text-[#E8B95F] font-semibold">
                          {item.name}
                        </strong>
                        <span className="text-[11px] text-[#C5CBD2]">{item.desc}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div className="relative" ref={solutionsRef}>
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls="nav-solutions-popover"
              onClick={() => {
                setSolutionsOpen((v) => !v);
                setPlatformOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                isSolutionsActive ? 'text-[#E8B95F] font-semibold' : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${solutionsOpen ? 'rotate-180 text-[#E8B95F]' : ''}`}
                aria-hidden="true"
              />
            </button>

            {solutionsOpen && (
              <div
                id="nav-solutions-popover"
                className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-[rgba(13,22,34,0.96)] border border-[rgba(232,185,95,0.38)] backdrop-blur-2xl p-2 shadow-2xl flex flex-col gap-1 z-50 animate-fadeIn"
              >
                <div className="px-3 py-1.5 border-b border-[rgba(232,185,95,0.18)] text-[10px] uppercase font-mono font-bold tracking-widest text-[#E8B95F]">
                  Safety &amp; Organizational Solutions
                </div>
                {solutionsItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSolutionsOpen(false)}
                      className="p-2.5 rounded-xl hover:bg-[rgba(232,185,95,0.1)] flex items-center gap-3 transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-[rgba(20,29,40,0.9)] border border-[rgba(232,185,95,0.28)] text-[#E8B95F]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col">
                        <strong className="text-[#F4F5F7] text-xs group-hover:text-[#E8B95F] font-semibold">
                          {item.name}
                        </strong>
                        <span className="text-[11px] text-[#C5CBD2]">{item.desc}</span>
                      </div>
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={handleQuickExit}
                  className="mt-1 p-2.5 rounded-xl bg-red-950/50 hover:bg-red-900/70 border border-red-800/60 flex items-center gap-2.5 text-red-200 text-xs font-semibold transition-colors"
                >
                  <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Quick Exit Safety Escape</span>
                </button>
              </div>
            )}
          </div>

          <Link
            href="/intelligence"
            aria-current={isResearchActive ? 'page' : undefined}
            className={`px-3 py-2 rounded-lg transition-colors ${
              isResearchActive ? 'text-[#E8B95F] font-semibold' : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
            }`}
          >
            Research
          </Link>

          <Link
            href="/learning"
            aria-current={isResourcesActive ? 'page' : undefined}
            className={`px-3 py-2 rounded-lg transition-colors ${
              isResourcesActive ? 'text-[#E8B95F] font-semibold' : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
            }`}
          >
            Resources
          </Link>

          <Link
            href="/about"
            aria-current={isAboutActive ? 'page' : undefined}
            className={`px-3 py-2 rounded-lg transition-colors ${
              isAboutActive ? 'text-[#E8B95F] font-semibold' : 'text-[#C5CBD2] hover:text-[#F4F5F7]'
            }`}
          >
            About
          </Link>
        </nav>

        {/* Right Controls: Search Circle, Notification Bell Circle, Profile Circle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-expanded={searchOpen}
            aria-controls="nav-search-drawer"
            aria-label="Search platform tools and documentation"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[rgba(20,29,40,0.72)] hover:bg-[rgba(28,40,54,0.92)] border border-[rgba(232,185,95,0.35)] hover:border-[#E8B95F] flex items-center justify-center text-[#F4F5F7] transition-all"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <Link
            href="/alerts"
            aria-label="Security notifications and alerts"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[rgba(20,29,40,0.72)] hover:bg-[rgba(28,40,54,0.92)] border border-[rgba(232,185,95,0.35)] hover:border-[#E8B95F] flex items-center justify-center text-[#F4F5F7] transition-all"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#E8B95F] shadow-[0_0_8px_rgba(232,185,95,0.9)]"
            />
          </Link>

          <UserNavMenu />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-full bg-[rgba(20,29,40,0.78)] border border-[rgba(232,185,95,0.38)] flex items-center justify-center text-[#F4F5F7]"
          >
            {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div
          id="nav-search-drawer"
          className="border-t border-[rgba(232,185,95,0.22)] bg-[rgba(7,17,28,0.96)] backdrop-blur-2xl px-4 py-3 animate-fadeIn"
        >
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
              <label htmlFor="nav-site-search" className="visually-hidden">
                Search XTRACY tools, intelligence engines, and guides
              </label>
              <input
                ref={searchInputRef}
                id="nav-site-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Scam Check, PhishLens, DNS Intel, Safe Vault, Founder..."
                className="w-full py-2.5 pl-4 pr-24 rounded-xl bg-[#111923] border border-[rgba(232,185,95,0.35)] text-[#F4F5F7] placeholder-[#8E99A7] text-xs focus:outline-none focus:border-[#E8B95F]"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#F3D184] via-[#E8B95F] to-[#C99A43] text-[#07111C] font-bold text-xs"
              >
                Search
              </button>
            </form>

            {searchResults.length > 0 && (
              <ul className="mt-2 divide-y divide-[rgba(232,185,95,0.12)] rounded-xl bg-[#111923] border border-[rgba(232,185,95,0.25)] max-h-60 overflow-y-auto">
                {searchResults.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 hover:bg-[rgba(232,185,95,0.1)] text-xs transition-colors"
                    >
                      <div>
                        <strong className="text-[#F4F5F7] block">{item.title}</strong>
                        <span className="text-[11px] text-[#C5CBD2]">{item.snippet}</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#E8B95F] px-2 py-0.5 rounded border border-[rgba(232,185,95,0.3)] shrink-0 ml-2">
                        {item.category}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[rgba(232,185,95,0.25)] bg-[rgba(7,17,28,0.97)] backdrop-blur-2xl p-4 flex flex-col gap-1.5 max-h-[82dvh] overflow-y-auto animate-fadeIn"
        >
          <Link href="/" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Home
          </Link>
          <Link href="/nexus" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#E8B95F] hover:bg-[rgba(232,185,95,0.1)]">
            Open Security Console (NEXUS)
          </Link>
          <Link href="/scam-check" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Scam Check
          </Link>
          <Link href="/tools/phishlens" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            PhishLens
          </Link>
          <Link href="/safe-vault" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Evidence Vault
          </Link>
          <Link href="/tools" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Explore Platform (All Security Tools)
          </Link>
          <Link href="/intelligence" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Research &amp; Threat Intelligence
          </Link>
          <Link href="/learning" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Resources &amp; Knowledge Base
          </Link>
          <Link href="/global-safety" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            Global Safety Network
          </Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.1)]">
            About &amp; Governance
          </Link>
          <Link href="/founder" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-xl text-xs font-semibold text-[#E8B95F] hover:bg-[rgba(232,185,95,0.1)]">
            Founder — Elliot PXT sec26
          </Link>
          <button
            type="button"
            onClick={handleQuickExit}
            className="mt-2 px-3 py-2.5 rounded-xl text-xs font-bold bg-red-950/60 border border-red-800 text-red-200 flex items-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick Exit</span>
          </button>
        </div>
      )}
    </header>
  );
};
