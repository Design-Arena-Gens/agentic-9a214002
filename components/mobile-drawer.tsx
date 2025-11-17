"use client";

import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import Sidebar, { NavItemId } from "@/components/sidebar";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  active: NavItemId;
  onSelect: (view: NavItemId) => void;
}

export default function MobileDrawer({ open, onClose, active, onSelect }: MobileDrawerProps) {
  return (
    <Dialog as="div" className="lg:hidden" open={open} onClose={onClose}>
      <div className="fixed inset-0 z-40 flex">
        <DialogBackdrop className="fixed inset-0 bg-slate-950/80" />
        <div className="relative ml-16 flex h-full max-w-xs flex-1">
          <DialogPanel className="flex h-full w-full flex-col bg-slate-900 shadow-xl shadow-slate-900/50">
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500">EHS Platform</div>
                <div className="text-lg font-semibold text-white">Aurora Safety</div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 pb-6">
              <Sidebar active={active} onSelect={(view) => { onSelect(view); onClose(); }} />
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
