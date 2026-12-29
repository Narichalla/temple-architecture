
import Link from "next/link";

const footerLinks = [
  { label: "HOME", href: "/" },
  { label: "SERVICE", href: "/service" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT US", href: "/contact" },
  { label: "BOOKING SLOTS", href: "/booking" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#171819] text-[#D5D5D2]">

      {/* Main Footer */}
      <div className="site-container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-heading text-2xl tracking-[0.1em]"
            >
              TEMPLE ARCHITECTURE
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-[#D5D5D2]/55">
              Preserving the timeless beauty of traditional
              Indian temple architecture through thoughtful
              design, stone craftsmanship and architectural excellence.
            </p>

            <p className="mt-7 text-[10px] tracking-[0.25em] text-[#A8AAAD]">
              TRADITION · CRAFTSMANSHIP · ETERNITY
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#A8AAAD]">
              QUICK LINKS
            </h3>

            <ul className="mt-7 space-y-5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs tracking-[0.12em] text-[#D5D5D2]/65 transition-colors hover:text-[#A8AAAD]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#A8AAAD]">
              GET IN TOUCH
            </h3>

            <div className="mt-7 space-y-6">
              <div>
                <p className="text-[10px] tracking-widest text-[#A8AAAD]/70">
                  PHONE
                </p>
                <p className="mt-2 text-sm text-[#D5D5D2]/70">
                  [Your mobile number]
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-widest text-[#A8AAAD]/70">
                  EMAIL
                </p>
                <p className="mt-2 text-sm text-[#D5D5D2]/70">
                  [Your email address]
                </p>
              </div>

              <Link
                href="/booking"
                className="inline-block border border-[#A8AAAD] px-5 py-3 text-[10px] tracking-[0.15em] text-[#D5D5D2] transition-colors hover:bg-[#A8AAAD] hover:text-[#171819]"
              >
                BOOK A CONSULTATION →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="mt-16 border-t border-white/10 pt-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="text-[10px] tracking-wider text-[#D5D5D2]/40">
              {/* © {new Date().getFullYear()} TEMPLE ARCHITECTURE. ALL RIGHTS RESERVED. */}
              © 2026 TEMPLE ARCHITECTURE. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px] tracking-wider text-[#D5D5D2]/40">
              DESIGNED WITH RESPECT FOR HERITAGE.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
