"use client";

import { Fragment, useEffect } from "react";
import { Transition } from "@headlessui/react";

interface ToastProps {
  message: string | null;
  type?: "success" | "error";
  onDismiss: () => void;
}

export default function Toast({ message, type = "success", onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <div className="pointer-events-none fixed inset-0 flex items-end justify-center px-4 py-8 sm:items-start sm:justify-end">
      <Transition
        as={Fragment}
        show={!!message}
        enter="transform ease-out duration-200"
        enterFrom="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
        enterTo="translate-y-0 opacity-100 sm:translate-x-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div
          className={`pointer-events-auto w-full max-w-sm rounded-xl border px-4 py-3 text-sm font-medium shadow-lg shadow-slate-900/40 ${
            type === "success"
              ? "border-green-500/30 bg-green-500/10 text-green-100"
              : "border-red-500/30 bg-red-500/10 text-red-100"
          }`}
        >
          {message}
        </div>
      </Transition>
    </div>
  );
}
