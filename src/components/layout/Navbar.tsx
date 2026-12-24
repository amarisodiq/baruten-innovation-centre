
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programmes", href: "/programmes" },
  { name: "Facilities", href: "/facilities" },
  { name: "Innovation", href: "/innovation" },
  { name: "News & Events", href: "/news" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="relative z-10 flex shrink-0 items-center"
        >
          <Image
            src="/images/bic-logo.png"
            alt="Baruten Innovation Centre"
            width={240}
            height={90}
            priority
            className="h-auto w-[175px] object-contain sm:w-[205px]"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative py-3 text-[13px] font-semibold tracking-wide text-[#3D4941] transition-colors duration-300 hover:text-[#005638]"
            >
              {item.name}

              <span className="absolute bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#E9A323] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#005638] transition-colors hover:text-[#B47A12]"
          >
            Contact Us
          </Link>

          <Link
            href="/register"
            className="group inline-flex items-center gap-3 rounded-md bg-[#005638] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#003D29] hover:shadow-lg"
          >
            Apply Now
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="bic-mobile-menu"
          className="flex size-11 items-center justify-center rounded-md bg-[#F7F8F5] text-[#005638] transition-colors hover:bg-[#EAF0EB] lg:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="bic-mobile-menu"
        className={`grid overflow-hidden border-t border-[#E8EDE8] bg-white transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8">

            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B47A12]">
              Navigation
            </p>

            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#E8EDE8] py-4 text-base font-semibold text-[#003D29] transition-colors hover:text-[#B47A12]"
              >
                <span>{item.name}</span>
                <span className="text-xs font-medium text-gray-400">
                  0{index + 1}
                </span>
              </Link>
            ))}

            <div className="mt-6 grid grid-cols-1 gap-3">
              <Link
                href="/contact"
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                className="rounded-md border border-[#005638]/20 py-3.5 text-center text-sm font-bold text-[#005638]"
              >
                Contact Us
              </Link>

              <Link
                href="/register"
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#005638] py-4 text-sm font-bold text-white transition hover:bg-[#003D29]"
              >
                Apply for a Programme
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <p className="mt-7 text-center text-xs text-gray-400">
              Baruten Innovation Centre
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
