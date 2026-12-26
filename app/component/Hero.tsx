import Image from "next/image";
import Link from "next/link";
import DesktopBackgroundHome from "../../public/DesktopBackgroundHome.png";
import MobileBackgroundHome from "../../public/MobileBackgroundHome.png";
import homeData from "../data/HomeData.json";

export default function Hero() {
  const { hero } = homeData;

  return (
    <div className="flex flex-col w-full">
      {/* --- SECTION 1: MAIN HERO VISUAL --- */}
      <section className="relative w-full min-h-[85svh] md:min-h-[97vh] flex items-center overflow-hidden bg-[#1C2A24]">
        {/* 1.1 DESKTOP & TABLET BACKGROUND */}
        <div className="hidden md:block absolute inset-0 overflow-hidden">
          <Image
            src={DesktopBackgroundHome}
            alt="Artisanal craft workspace"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-center brightness-105 contrast-[1.03]"
          />
          {/* Focused left scrim so the painting stays vibrant on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        </div>

        {/* 1.2 MOBILE BACKGROUND */}
        <div className="block md:hidden absolute inset-0 z-0 overflow-hidden">
          <Image
            src={MobileBackgroundHome}
            alt="Artisanal craft workspace"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle gradient vignette for crisp ivory text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/10" />
        </div>

        {/* 1.3 HERO CONTENT CONTAINER */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-14 sm:py-16 md:py-24">
          {/* Mobile View Content */}
          <div className="flex md:hidden flex-col items-center text-center max-w-xs sm:max-w-sm mx-auto mt-10 sm:mt-14">
            <h1 className="font-serif font-semibold text-[clamp(2rem,8.5vw,2.75rem)] leading-[1.15] text-[#FFFDF9] mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              {hero.mobile.titleLine1}
              <br />
              {hero.mobile.titleLine2}
            </h1>

            {/* Translucent frosted dark sage-green glass box */}
            <div className="w-full px-5 py-3.5 rounded-2xl bg-[#1C2A24]/45 backdrop-blur-md border border-white/25 shadow-lg mb-8">
              <p className="font-sans font-medium text-[clamp(0.875rem,3.6vw,1rem)] leading-relaxed text-[#FAF6F0] tracking-wide">
                {hero.mobile.description}
              </p>
            </div>

            <div className="w-full flex flex-col gap-3">
              <Link
                href={hero.mobile.primaryButtonLink}
                className="w-full py-3.5 px-6 rounded-xl bg-[#8C4327] hover:bg-[#72341d] text-[#FFFDF9] font-sans text-xs sm:text-[0.8rem] font-bold uppercase tracking-[0.15em] shadow-md transition-all active:scale-[0.98] text-center"
              >
                {hero.mobile.primaryButtonText}
              </Link>
              <Link
                href={hero.mobile.secondaryButtonLink}
                className="w-full py-3.5 px-6 rounded-xl bg-[#FAF6F0]/80 hover:bg-[#FAF6F0] backdrop-blur-sm border border-[#FFFDF9] text-[#1F2D27] font-sans text-xs sm:text-[0.8rem] font-bold uppercase tracking-[0.15em] shadow-sm transition-all active:scale-[0.98] text-center"
              >
                {hero.mobile.secondaryButtonText}
              </Link>
            </div>
          </div>

          {/* Desktop / Tablet View Content */}
          <div className="hidden md:flex flex-col items-start text-left max-w-xl lg:max-w-2xl">
            <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#FAF6F0] mb-4 bg-[#1C2A24]/65 backdrop-blur-sm px-3 py-1.5 rounded-sm border border-white/20">
              {hero.desktop.badge}
            </span>
            <h1 className="font-serif font-bold text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.15] text-[#FFFDF9] mb-6 tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)]">
              {hero.desktop.titleLine1}
              <br />
              {hero.desktop.titleLine2}
            </h1>
            <p className="font-sans font-normal text-[clamp(1rem,1.2vw,1.1rem)] leading-relaxed text-[#FAF6F0] mb-10 max-w-lg tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
              {hero.desktop.description}
            </p>
            <Link
              href={hero.desktop.buttonLink}
              className="py-4 px-8 bg-[#8C4327] hover:bg-[#72341d] text-[#FFFDF9] font-sans text-[0.85rem] font-bold uppercase tracking-[0.2em] rounded-xl shadow-xl transition-all inline-block active:scale-[0.98]"
            >
              {hero.desktop.buttonText}
            </Link>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: PHILOSOPHY --- */}
      <div className="hidden md:flex w-full bg-[#FAF6F0] py-24 px-6 flex-col items-center text-center">
        <div className="text-[#8C4327] mb-8">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>

        <blockquote className="max-w-4xl font-serif italic text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug text-[#1F2D27] mb-8">
          {hero.philosophy.quote}
        </blockquote>

        <span className="font-sans font-bold text-[0.7rem] uppercase tracking-[0.35em] text-[#8C4327]/70">
          {hero.philosophy.label}
        </span>
      </div>
    </div>
  );
}
