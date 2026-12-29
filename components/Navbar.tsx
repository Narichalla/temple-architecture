
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "SERVICE", href: "/service" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#171819]/90 backdrop-blur-md">
      <nav className="site-container flex h-20 items-center justify-between">
        <Link
          href="/"
          className="shrink-0 font-heading text-lg tracking-[0.1em] text-[#D5D5D2] md:text-xl"
        >
          TEMPLE ARCHITECTURE
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-2 text-[11px] tracking-[0.13em] transition-colors ${
                isActive(item.href)
                  ? "text-[#D5D5D2]"
                  : "text-[#D5D5D2]/65 hover:text-[#D5D5D2]"
              }`}
            >
              {item.label}

              {isActive(item.href) && (
                <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#A8AAAD]" />
              )}
            </Link>
          ))}

          <Link
            href="/booking"
            className={`border border-[#A8AAAD] px-5 py-3 text-[10px] font-semibold tracking-[0.12em] transition-all ${
              pathname === "/booking"
                ? "bg-transparent text-[#D5D5D2]"
                : "bg-[#A8AAAD] text-[#171819] hover:bg-transparent hover:text-[#D5D5D2]"
            }`}
          >
            BOOKING SLOTS
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="text-2xl text-[#D5D5D2] md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#171819] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`text-xs tracking-[0.15em] ${
                  isActive(item.href)
                    ? "text-[#D5D5D2]"
                    : "text-[#D5D5D2]/65"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="border border-[#A8AAAD] bg-[#A8AAAD] px-5 py-3 text-center text-xs font-semibold tracking-wider text-[#171819]"
            >
              BOOKING SLOTS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
