"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { nav, services, importantLinks } from "@/lib/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // lock scroll when mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-sage bg-paper/90 backdrop-blur-md"
          : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const hasMenu =
              item.label === "Services" || item.label === "Tools";
            if (item.label === "Services") {
              return (
                <Dropdown
                  key={item.label}
                  item={item}
                  open={openMenu === "services"}
                  onOpen={() => setOpenMenu("services")}
                  onClose={() => setOpenMenu(null)}
                  active={isActive(item.href)}
                >
                  <div className="grid w-[34rem] grid-cols-2 gap-x-6 gap-y-1 p-2">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services#${s.slug}`}
                        className="group flex items-baseline gap-3 rounded-sm px-3 py-2.5 transition-colors hover:bg-sage-soft"
                      >
                        <span className="font-mono text-[0.7rem] text-brass">
                          {s.code}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink">
                            {s.name}
                          </span>
                          <span className="block text-xs text-ink-soft">
                            {s.blurb}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </Dropdown>
              );
            }
            if (item.label === "Tools") {
              return (
                <Dropdown
                  key={item.label}
                  item={item}
                  open={openMenu === "tools"}
                  onOpen={() => setOpenMenu("tools")}
                  onClose={() => setOpenMenu(null)}
                  active={isActive(item.href)}
                >
                  <div className="w-[22rem] p-2">
                    <p className="px-3 pb-2 pt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-soft">
                      Calculators
                    </p>
                    <Link
                      href="/tools"
                      className="block rounded-sm px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-sage-soft"
                    >
                      Open the toolkit →
                    </Link>
                    <p className="px-3 pb-2 pt-3 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ink-soft">
                      Important links
                    </p>
                    {importantLinks.slice(0, 5).map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-sm px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-sage-soft hover:text-ink"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </Dropdown>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm transition-colors ${
                  isActive(item.href)
                    ? "text-ink"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-3.5 -bottom-px h-px bg-ledger" />
                )}
                {!hasMenu && null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn btn-primary text-[0.78rem]">
            Book a consultation
          </Link>
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center text-ink"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                mobileOpen ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${
                mobileOpen ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* mobile sheet */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sage bg-paper">
          <nav
            className="mx-auto max-w-7xl px-5 py-4 sm:px-8"
            aria-label="Mobile"
          >
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between border-b border-sage/70 py-3.5 text-base ${
                  isActive(item.href) ? "text-ledger" : "text-ink"
                }`}
              >
                {item.label}
                <span className="font-mono text-xs text-brass">→</span>
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn btn-primary mt-5 w-full"
            >
              Book a consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Dropdown({
  item,
  open,
  onOpen,
  onClose,
  active,
  children,
}: {
  item: { label: string; href: string };
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <Link
        href={item.href}
        className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm transition-colors ${
          active ? "text-ink" : "text-ink-soft hover:text-ink"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={onClose}
      >
        {item.label}
        <span
          className={`text-[0.6rem] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
        {active && (
          <span className="absolute inset-x-3.5 -bottom-px h-px bg-ledger" />
        )}
      </Link>
      <div
        className={`absolute left-0 top-full pt-3 transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="sheet rounded-sm">{children}</div>
      </div>
    </div>
  );
}
