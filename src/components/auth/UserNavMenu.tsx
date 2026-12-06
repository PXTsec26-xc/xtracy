'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { User, LogIn, UserPlus, Shield, Settings, LogOut, Lock, ShieldCheck } from 'lucide-react';

export const UserNavMenu: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const initials = isAuthenticated && user?.fullName
    ? user.fullName.trim().charAt(0).toUpperCase()
    : 'E';

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setDropdownOpen((v) => !v)}
        aria-expanded={dropdownOpen}
        aria-controls="user-account-popover"
        aria-label={
          isAuthenticated && user
            ? `Account menu for ${user.fullName}`
            : 'Account and identity menu'
        }
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[rgba(20,29,40,0.78)] hover:bg-[rgba(28,40,54,0.92)] border border-[rgba(232,185,95,0.42)] hover:border-[#E8B95F] flex items-center justify-center text-sm font-bold text-[#F4F5F7] transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_14px_rgba(0,0,0,0.45)]"
      >
        <span className="bg-gradient-to-b from-[#F4F5F7] to-[#E8B95F] bg-clip-text text-transparent font-display">
          {initials}
        </span>
      </button>

      {dropdownOpen && (
        <div
          id="user-account-popover"
          className="absolute right-0 mt-3 w-64 rounded-2xl bg-[rgba(13,22,34,0.96)] border border-[rgba(232,185,95,0.38)] backdrop-blur-2xl p-2 shadow-2xl z-50 flex flex-col gap-1 text-xs animate-fadeIn"
        >
          {isAuthenticated && user ? (
            <>
              <div className="p-2.5 border-b border-[rgba(232,185,95,0.2)]">
                <p className="font-bold text-[#F4F5F7] truncate">{user.fullName}</p>
                <p className="text-[11px] text-[#C5CBD2] truncate">{user.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[rgba(232,185,95,0.16)] text-[#E8B95F] border border-[rgba(232,185,95,0.3)] font-bold text-[10px]">
                  {user.userRole}
                </span>
              </div>

              <Link
                href="/dashboard"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <Shield className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Personal Dashboard</span>
              </Link>

              <Link
                href="/profile"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <User className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Profile Settings</span>
              </Link>

              <Link
                href="/privacy-control"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Privacy &amp; Data Control</span>
              </Link>

              <Link
                href="/settings/security"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <Settings className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Account Security</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  logout();
                }}
                className="flex items-center gap-2.5 p-2 rounded-xl text-red-400 hover:bg-red-950/40 font-bold border-t border-[rgba(232,185,95,0.18)] mt-1 w-full text-left"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <div className="p-2.5 border-b border-[rgba(232,185,95,0.2)]">
                <p className="font-bold text-[#F4F5F7]">XTRACY 2.0 Console</p>
                <p className="text-[11px] text-[#C5CBD2]">Zero-knowledge guest session active</p>
              </div>

              <Link
                href="/login"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <LogIn className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Sign In</span>
              </Link>

              <Link
                href="/signup"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#E8B95F] font-semibold hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>Create Account</span>
              </Link>

              <Link
                href="/safe-vault"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors border-t border-[rgba(232,185,95,0.15)] mt-1"
              >
                <Lock className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Open Encrypted Vault</span>
              </Link>

              <Link
                href="/privacy-control"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 p-2 rounded-xl text-[#C5CBD2] hover:text-[#F4F5F7] hover:bg-[rgba(232,185,95,0.12)] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#E8B95F]" aria-hidden="true" />
                <span>Privacy &amp; Accessibility</span>
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};
