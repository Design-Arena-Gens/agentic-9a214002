"use client";

import { Bars3Icon } from "@heroicons/react/24/outline";

interface HeaderProps {
  onMenuClick: () => void;
  subtitle?: string;
}

export default function Header({ onMenuClick, subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-4 backdrop-blur lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 hover:bg-primary-600 hover:text-white lg:hidden"
        >
          <Bars3Icon className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-white">Aurora Safety Control Center</h1>
          <p className="text-sm text-slate-400">{subtitle ?? "Environment, Health & Safety performance at a glance"}</p>
        </div>
      </div>
      <div className="hidden items-center gap-3 text-sm text-slate-300 md:flex">
        <span className="rounded-full bg-primary-500/10 px-3 py-1 text-primary-200">100% EHS compliance</span>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">ISO 45001 certified</span>
      </div>
    </header>
  );
}
