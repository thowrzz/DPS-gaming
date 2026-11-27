"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Bell, ExternalLink } from "lucide-react";
import { NotifyModal } from "@/components/common/NotifyModal";

export function LaunchBanner() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#0F172A] border-b border-[#38BDF8]/30 text-white text-xs py-1.5 px-3 sm:px-6 shadow-sm relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left Announcement & Parent Company Backlink */}
          <div className="flex items-center gap-2 text-xs font-medium min-w-0">
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-extrabold text-[10px] uppercase tracking-wider inline-flex items-center gap-1 shrink-0">
              <Sparkles className="w-3 h-3 text-[#7DD3FC] animate-pulse shrink-0" />
              <span>NOW RENTING PS5 &amp; 43&quot; TV</span>
            </span>
            <span className="hidden md:inline text-white/60 shrink-0">|</span>
            <a
              href="https://digitalproductsolutions.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-[#7DD3FC] hover:text-white font-semibold underline underline-offset-2 transition-colors truncate"
              title="Visit Digital Product Solutions - Parent Company"
            >
              <span className="truncate">A Unit of Digital Product Solutions</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setModalOpen(true)}
              className="px-2.5 py-0.5 rounded-full bg-white text-[#030712] hover:bg-[#7DD3FC] text-[10px] sm:text-[11px] font-bold transition-all duration-200 shadow-sm inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Bell className="w-3 h-3 text-[#2563EB] shrink-0" />
              <span>Launch Alerts</span>
            </button>
            <Link
              href="/book"
              className="text-[11px] text-[#7DD3FC] hover:text-white font-semibold transition-colors hidden md:inline-block whitespace-nowrap"
            >
              Book Online →
            </Link>
          </div>
        </div>
      </div>

      <NotifyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
