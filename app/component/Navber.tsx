"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "../../public/Mumburi_logo.png";
import { useStack } from "../context/StackContext";
import "../globals.css";

const announcements = [
  "COD AVAILABLE | EASY BREAZY RETURNS",
  "HANDCRAFTED WITH LOVE IN INDIA | FREE SHIPPING ON ORDERS ABOVE ₹999",
  "CUSTOM & BESPOKE ORDERS OPEN | CHAT WITH US ON WHATSAPP",
];

const Navbar = () => {
  const pathname = usePathname();
  const { totalCount } = useStack();
  const [isMounted, setIsMounted] = useState(false);
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Auto-rotate announcements every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Close drawer automatically on route change
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  const handlePrevAnnouncement = () => {
    setCurrentAnnouncement(
      (prev) => (prev - 1 + announcements.length) % announcements.length,
    );
  };

  const handleNextAnnouncement = () => {
    setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
  };

  const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL;
  const rawEmail = process.env.NEXT_PUBLIC_EMAIL_ADDRESS;

  const emailUrl = rawEmail
    ? rawEmail.startsWith("mailto:")
      ? rawEmail
      : `mailto:${rawEmail}`
    : "#";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/stack" },
    { name: "Collections", href: "/collections" },
    { name: "Made for you", href: "/custom" },
    { name: "Collabs", href: "/collabs" },
    { name: "Journal", href: "/blog" },
  ];

  const isActive = (path = "") => pathname === path;

  return (
    <>
      <div className="sticky top-0 z-40 w-full">
        {/* RESPONSIVE ANNOUNCEMENT BAR (Original Sage Green) */}
        <div className="w-full bg-[#979F84] text-[#FAF8F5] px-2 sm:px-6 md:px-10 py-1 sm:py-1.5 flex items-center justify-between gap-1.5 sm:gap-3 font-sans font-semibold uppercase">
          <button
            type="button"
            onClick={handlePrevAnnouncement}
            aria-label="Previous announcement"
            className="p-0.5 sm:p-1 hover:opacity-75 transition-opacity cursor-pointer shrink-0 flex items-center justify-center"
          >
            <svg
              className="w-2.5 h-2.5 sm:w-3 sm:h-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <p className="flex-1 min-w-0 text-center text-[9px] sm:text-[10px] leading-tight tracking-[0.06em] sm:tracking-[0.12em] whitespace-normal break-words transition-opacity duration-300">
            {announcements[currentAnnouncement]}
          </p>

          <button
            type="button"
            onClick={handleNextAnnouncement}
            aria-label="Next announcement"
            className="p-0.5 sm:p-1 hover:opacity-75 transition-opacity cursor-pointer shrink-0 flex items-center justify-center"
          >
            <svg
              className="w-2.5 h-2.5 sm:w-3 sm:h-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* 1. LAPTOP & TABLET HEADER (Original Colors) */}
        <header className="hidden md:flex w-full px-4 lg:px-10 py-3.5 lg:py-4 items-center justify-between gap-2 border-b border-gray-100 bg-[var(--bg-color)]">
          <Link
            href="/"
            className="font-serif font-bold text-[var(--accent-color)] tracking-wide whitespace-nowrap text-[clamp(1.1rem,1.8vw,1.45rem)] shrink-0"
          >
            Mumburi
          </Link>

          <ul className="flex items-center justify-center flex-1 mx-2 lg:mx-6 font-sans font-medium uppercase tracking-[0.08em] lg:tracking-[0.12em] text-[var(--nav-text-color)] text-[clamp(0.58rem,0.85vw,0.72rem)] gap-[clamp(0.6rem,1.4vw,1.35rem)]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li
                  key={link.href}
                  className={`whitespace-nowrap shrink-0 transition-all duration-300 ease-in-out cursor-pointer ${
                    active
                      ? "text-[var(--accent-color)] border-b border-[var(--accent-color)] pb-0.5"
                      : "hover:text-[var(--primary-color)]"
                  }`}
                >
                  <Link href={link.href}>{link.name}</Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5 lg:gap-4 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#10D864] hover:bg-[#0ebf58] text-white font-sans font-bold text-[clamp(0.56rem,0.75vw,0.68rem)] uppercase tracking-[0.1em] px-2.5 lg:px-3 py-1.5 flex items-center gap-1 transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer whitespace-nowrap"
            >
              <svg
                className="w-3 h-3 lg:w-3.5 lg:h-3.5 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              WHATSAPP
            </a>

            <a
              href={emailUrl}
              className="font-sans font-semibold tracking-[0.1em] lg:tracking-[0.12em] uppercase text-[var(--nav-text-color)] hover:text-[var(--primary-color)] transition-colors text-[clamp(0.58rem,0.78vw,0.68rem)] whitespace-nowrap cursor-pointer"
            >
              EMAIL ME
            </a>

            <Link
              href="/order"
              className="relative p-1 text-[var(--nav-text-color)] hover:text-[var(--primary-color)] transition-colors flex items-center"
            >
              <svg
                className="w-4 h-4 lg:w-[18px] lg:h-[18px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {isMounted && totalCount > 0 && (
                <span className="absolute -top-0.5 -right-1.5 bg-[#8C4327] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center leading-none shadow-xs">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </header>

        {/* 2. MOBILE TOP BAR (Original Colors + Hamburger Trigger) */}
        <header className="md:hidden w-full px-4 py-3 flex items-center justify-between border-b border-gray-100 bg-[var(--bg-color)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open menu"
              className="p-1.5 text-[var(--nav-text-color)] hover:text-[var(--primary-color)] transition-colors cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <Link
              href="/"
              className="inline-flex items-center text-[clamp(1.1rem,4.5vw,1.25rem)]"
            >
              <div className="relative h-[2em] w-[2em] rounded-full overflow-hidden border border-gray-100 shadow-sm bg-[#F4D03F]">
                <Image
                  src={Logo}
                  alt="Mumburi Logo"
                  width={36}
                  height={36}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </Link>
          </div>

          <Link
            href="/order"
            className="relative p-1.5 text-[var(--nav-text-color)] flex items-center"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {isMounted && totalCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#8C4327] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none shadow-xs">
                {totalCount}
              </span>
            )}
          </Link>
        </header>
      </div>

      {/* 3. MOBILE FULL-HEIGHT SLIDING DRAWER */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isDrawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isDrawerOpen}
      >
        {/* Dimmed blurred backdrop */}
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          onClick={() => setIsDrawerOpen(false)}
        />

        {/* Full-height left sliding panel (78% width) */}
        <aside
          className={`absolute top-0 left-0 h-full w-[78%] max-w-[320px] bg-[#FAF6F0] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="px-5 py-5 flex items-center justify-between border-b border-[#E8DEC8]">
            <Link
              href="/"
              onClick={() => setIsDrawerOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#E8DEC8] shadow-xs shrink-0 bg-[#F4D03F]">
                <Image
                  src={Logo}
                  alt="Mumburi Logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-serif font-bold text-xl text-[#8C4327] tracking-wide">
                Mumburi
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close menu"
              className="p-1.5 text-[#1F2D27] hover:text-[#8C4327] transition-colors cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="flex flex-col gap-1.5 font-sans font-semibold uppercase tracking-[0.12em] text-[0.8rem]">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsDrawerOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 ${
                        active
                          ? "bg-[#8C4327] text-[#FAF6F0] shadow-sm"
                          : "text-[#1F2D27] hover:bg-[#8C4327]/10 hover:text-[#8C4327]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <svg
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? "text-[#FAF6F0]" : "text-[#8C4327]"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Drawer Bottom Quick Actions */}
          <div className="p-4 border-t border-[#E8DEC8] flex flex-col gap-2.5 bg-[#FAF6F0]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-[#10D864] hover:bg-[#0ebf58] text-white font-sans text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
            >
              <svg
                className="w-4 h-4 fill-current shrink-0"
                viewBox="0 0 24 24"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              WHATSAPP
            </a>

            <a
              href={emailUrl}
              className="w-full py-3.5 px-4 rounded-xl bg-white/70 hover:bg-white border border-[#1F2D27]/30 text-[#1F2D27] font-sans text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center transition-all active:scale-[0.98]"
            >
              EMAIL ME
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
