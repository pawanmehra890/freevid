"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Zap,
} from "lucide-react";
import { NAVIGATION_MENUS, DIRECT_PLATFORM_LINKS } from "@/config/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Logo */}
          <a href="/" className="flex items-center group focus:outline-none shrink-0">
            <Image
              src="/logo.jpeg"
              alt="FreeVid"
              width={180}
              height={87}
              className="h-11 sm:h-14 w-auto object-contain group-hover:scale-[1.03] transition-transform"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1">
            <a
              href="/"
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${pathname === "/"
                ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
            >
              Home
            </a>

            {NAVIGATION_MENUS.map((menu) => {
              const isOpen = openDropdown === menu.title;
              return (
                <div key={menu.title} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : menu.title)}
                    onMouseEnter={() => setOpenDropdown(menu.title)}
                    className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${isOpen
                      ? "text-indigo-700 bg-indigo-50 border border-indigo-200"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                      }`}
                    aria-expanded={isOpen}
                  >
                    <span>{menu.title}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-indigo-600 transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      onMouseLeave={() => setOpenDropdown(null)}
                      className="absolute left-0 mt-2 w-64 rounded-2xl bg-white border border-zinc-200 shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    >
                      <div className="px-3 py-1 mb-1 text-[10px] font-bold text-indigo-700 uppercase tracking-wider border-b border-zinc-100 flex items-center justify-between">
                        <span>{menu.title}</span>
                        <Sparkles className="w-3 h-3 text-indigo-600" />
                      </div>
                      <div className="max-h-[320px] overflow-y-auto space-y-0.5 py-1">
                        {menu.items.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className="flex items-center justify-between px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-xl transition-colors group"
                          >
                            <span className="truncate group-hover:translate-x-0.5 transition-transform">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                                {item.badge}
                              </span>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex items-center gap-1 border-l border-zinc-200 pl-2 ml-1">
              {DIRECT_PLATFORM_LINKS.slice(0, 3).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-2 py-1 text-xs text-zinc-600 hover:text-indigo-700 hover:bg-zinc-100 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/blog/"
                className={`px-2 py-1 text-xs rounded-lg transition-colors ${pathname?.startsWith("/blog")
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-zinc-600 hover:text-indigo-700 hover:bg-zinc-100"
                  }`}
              >
                Blog
              </a>
            </div>

            <div className="flex items-center gap-0.5 border-l border-zinc-200 pl-2 ml-1">
              <a
                href="/"
                className={`px-2 py-1 text-[11px] font-bold rounded-lg transition-colors ${!pathname?.startsWith("/hi")
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 hover:text-indigo-700 hover:bg-zinc-100"
                  }`}
              >
                EN
              </a>
              <a
                href="/hi/"
                className={`px-2 py-1 text-[11px] font-bold rounded-lg transition-colors ${pathname?.startsWith("/hi")
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 hover:text-indigo-700 hover:bg-zinc-100"
                  }`}
              >
                हिंदी
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={pathname?.startsWith("/hi") ? "/" : "/hi/"}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200"
            >
              {pathname?.startsWith("/hi") ? "EN" : "हिंदी"}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl border border-zinc-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 bg-white px-4 pt-3 pb-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-1 text-sm">
            <a
              href="/"
              className="block px-3 py-2 text-xs font-semibold text-zinc-900 hover:bg-indigo-50 rounded-xl"
            >
              Home
            </a>

            {NAVIGATION_MENUS.map((menu) => {
              const isExpanded = mobileAccordion === menu.title;
              return (
                <div key={menu.title} className="border-b border-zinc-100 pb-1">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(isExpanded ? null : menu.title)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-800 hover:text-indigo-700"
                  >
                    <span>{menu.title}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-indigo-600 transition-transform ${isExpanded ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="pl-4 pr-2 py-1.5 space-y-1 bg-zinc-50 rounded-xl mt-1">
                      {menu.items.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="flex items-center justify-between py-1 text-xs text-zinc-700 hover:text-indigo-700"
                        >
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 shrink-0 ml-2">
                              {item.badge}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 px-3">
                Platforms
              </span>
              <div className="grid grid-cols-2 gap-1.5 mt-2 px-2">
                {DIRECT_PLATFORM_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-2.5 py-1.5 text-xs text-zinc-700 bg-zinc-100 hover:bg-indigo-50 rounded-lg text-center truncate"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
