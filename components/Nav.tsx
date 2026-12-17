"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LINE_URL } from "@/lib/links";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b"
      style={{
        background: "rgba(245,246,248,.45)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderColor: "var(--gray)",
      }}
    >
      <nav className="mx-auto flex max-w-[1080px] items-center justify-between px-5 py-4 sm:px-8">
        <a href="#hero" className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full"
            style={{
              background: "var(--red)",
              animation: "heartbeat-dot 1.8s ease-out infinite",
            }}
          />
          <span className="font-body text-[17px] font-semibold tracking-tight text-ink">
            suvicha.
            <span className="text-red">life</span>
          </span>
        </a>

        {/* `relative` lives on this wrapper (not the button) so the dropdown is
            right-aligned to the nav edge and can't spill off narrow phones */}
        <div className="relative flex items-center gap-5 sm:gap-6">
          <div ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="nav-menu"
              className="font-thai text-[14px] font-medium text-ink transition-opacity duration-300 hover:opacity-60"
            >
              เกมแห่งชีวิต
            </button>

            <div
              id="nav-menu"
              className="absolute right-0 top-full mt-4"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0) scale(1)" : "translateY(-10px) scale(0.97)",
                pointerEvents: open ? "auto" : "none",
                // hidden (after the fade-out) so the closed menu's links can't be tabbed into
                visibility: open ? "visible" : "hidden",
                transformOrigin: "top right",
                transition: `opacity .5s var(--ease-reveal), transform .5s var(--ease-reveal), visibility 0s linear ${open ? "0s" : ".5s"}`,
              }}
            >
              <div
                className="w-[248px] overflow-hidden rounded-[20px] border"
                style={{
                  background: "rgba(255,255,255,.85)",
                  backdropFilter: "blur(24px) saturate(180%)",
                  WebkitBackdropFilter: "blur(24px) saturate(180%)",
                  borderColor: "var(--gray)",
                  boxShadow: "0 24px 60px rgba(42,50,57,.16)",
                }}
              >
                <div className="px-5 pt-4">
                  <span className="font-thai text-[11px] font-medium tracking-wide text-sage">เลือกดู</span>
                </div>
                {/* plain <a>: /game/ is a static page in public/, not a Next route */}
                <a
                  href="/game/"
                  onClick={() => setOpen(false)}
                  className="font-body block px-5 pb-3 pt-1 text-[23px] font-bold leading-snug text-ink transition-opacity duration-300 hover:opacity-50"
                >
                  The Game of Life
                </a>
                <div className="mx-5 border-t" style={{ borderColor: "var(--gray)" }} />
                <Link
                  href="/guidance"
                  onClick={() => setOpen(false)}
                  className="font-thai block px-5 pb-3 pt-3 text-[23px] font-bold leading-snug text-ink transition-opacity duration-300 hover:opacity-50"
                >
                  กิจกรรมแนะแนว
                </Link>
                <div className="mx-5 border-t" style={{ borderColor: "var(--gray)" }} />
                {/* plain <a>: /x/ is a static page in public/ (passcode gate) */}
                <a
                  href="/x/"
                  onClick={() => setOpen(false)}
                  className="font-body block px-5 pb-3 pt-3 text-[23px] font-bold leading-snug text-ink transition-opacity duration-300 hover:opacity-50"
                >
                  X
                </a>
                <div className="mx-5 border-t" style={{ borderColor: "var(--gray)" }} />
                {/* plain <a>: /z/ is a static page in public/ (passcode gate) */}
                <a
                  href="/z/"
                  onClick={() => setOpen(false)}
                  className="font-body block px-5 pb-3 pt-3 text-[23px] font-bold leading-snug text-ink transition-opacity duration-300 hover:opacity-50"
                >
                  Z
                </a>
                <div className="mx-5 border-t" style={{ borderColor: "var(--gray)" }} />
                {/* plain <a>: /a/ is a static page in public/ (passcode gate) */}
                <a
                  href="/a/"
                  onClick={() => setOpen(false)}
                  className="font-body block px-5 pb-5 pt-3 text-[23px] font-bold leading-snug text-ink transition-opacity duration-300 hover:opacity-50"
                >
                  A
                </a>
              </div>
            </div>
          </div>

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow font-thai rounded-full px-4 py-2 text-[13px] font-semibold text-snow transition-transform duration-300 hover:scale-[1.03] sm:px-5"
            style={{ background: "var(--red)" }}
          >
            ปรึกษาฟรี
          </a>
        </div>
      </nav>
    </header>
  );
}
