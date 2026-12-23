"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3">
      <nav className="mx-auto mt-2 flex max-w-6xl items-center justify-between rounded-2xl bg-[#335f92]/95 px-4 py-2 text-white shadow-lg backdrop-blur-md md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="SkillKwiz home">
          <Image
            src="/images/logo.png"
            alt="SkillKwiz symbol"
            width={48}
            height={48}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide text-white sm:text-xl">SkillKwiz</span>
            <span className="hidden text-[10px] text-white/90 sm:block">How much do you know?</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-white/10 ${
                pathname === link.href ? "text-yellow-300" : "text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/services" className="ml-2 rounded-full bg-[#f73e5d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#dc2e4c]">
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {isMenuOpen && (
          <div className="absolute left-3 right-3 top-[calc(100%+8px)] flex flex-col rounded-xl bg-[#335f92] p-3 shadow-xl md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-center ${
                  pathname === link.href ? "font-semibold text-yellow-300" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="mt-2 rounded-lg bg-[#f73e5d] px-4 py-3 text-center font-semibold text-white">
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
