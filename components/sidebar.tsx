"use client";

import { HomeIcon, ClipboardDocumentListIcon, ShieldCheckIcon, AcademicCapIcon, ClipboardDocumentCheckIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";

const navigation = [
  { id: "dashboard", name: "Dashboard", icon: HomeIcon },
  { id: "incidents", name: "Incidents", icon: ClipboardDocumentListIcon },
  { id: "inspections", name: "Inspections", icon: ShieldCheckIcon },
  { id: "trainings", name: "Trainings", icon: AcademicCapIcon },
  { id: "actions", name: "Corrective Actions", icon: ClipboardDocumentCheckIcon }
] as const;

export type NavItemId = (typeof navigation)[number]["id"];

interface SidebarProps {
  active: NavItemId;
  onSelect: (view: NavItemId) => void;
}

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-slate-900 border-r border-slate-800">
      <div className="px-6 py-6">
        <div className="text-sm uppercase tracking-wide text-slate-500">EHS Platform</div>
        <div className="text-2xl font-semibold text-white">Aurora Safety</div>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={classNames(
                "w-full flex items-center gap-3 rounded-lg px-4 py-3 text-left transition",
                active === item.id
                  ? "bg-primary-600/80 text-white shadow-inner shadow-primary-500/30"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
      <div className="px-6 py-6 border-t border-slate-800">
        <div className="text-xs uppercase tracking-wide text-slate-500">Last updated</div>
        <div className="text-sm text-slate-200">{new Date().toLocaleDateString()}</div>
      </div>
    </aside>
  );
}
