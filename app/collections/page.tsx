import React from "react";
import Image, { StaticImageData } from "next/image";
import craftData from "../data/CraftData.json";

// Import hero & craft images
import OurCraftsHero from "../../public/OurCrafts.png";
import OurCraftMobileHero from "../../public/OurCaraft_Mobile.jpeg";
import CraftJewellery from "../../public/Clay&Jewellery_OurCraft.jpg";
import HandPaintedTextiles from "../../public/HandPaintedTextiles_OurCraft.png";
import ArtisanalToteBags from "../../public/Totebags_OurCraft.png";
import DIYKits from "../../public/DIYkits_OurCraft.png";
import BespokeFabrics from "../../public/Bespoke_OurCraft.png";
import CustomizedKits from "../../public/CustomizedKits_OurCraft.png";

// Dictionary mapping imageKey from JSON to imported StaticImageData
const imageMap: Record<string, StaticImageData> = {
  CraftJewellery,
  HandPaintedTextiles,
  ArtisanalToteBags,
  DIYKits,
  BespokeFabrics,
  CustomizedKits,
};

export default function OurCraft() {
  const { header, sections } = craftData;

  return (
    <main className="w-full min-h-screen bg-[var(--bg-color,#FAF8F5)] text-[var(--primary-color,#111827)] pb-20 md:pb-32">
      {/* --- HERO SECTION: Desktop framed editorial (OurCrafts.png) + Mobile full-width (OurCaraft_Mobile.png) --- */}
      <section className="relative w-full md:px-16 md:py-12">
        <div className="group relative w-full md:max-w-6xl md:mx-auto rounded-none md:rounded-[32px] overflow-hidden border-b md:border border-[#D9A24A]/35 bg-[#1F1D18] shadow-lg md:shadow-[0_20px_50px_-15px_rgba(31,29,24,0.28)] transition-all duration-500 ease-out md:hover:-translate-y-1 md:hover:border-[#D9A24A]/75 md:hover:shadow-[0_24px_60px_-12px_rgba(217,162,74,0.35)]">
          {/* Warm amber outer ring glow on hover around the photo frame (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -inset-1 rounded-[36px] ring-2 ring-[#D9A24A]/20 group-hover:ring-[#D9A24A]/65 transition-all duration-500 z-30"
          />

          {/* Desktop framed hero container */}
          <div className="hidden md:block relative w-full aspect-[16/8.2] min-h-[460px] overflow-hidden bg-[#1F1D18]">
            <Image
              src={OurCraftsHero}
              alt="Our Crafts Artisanal Studio"
              fill
              priority
              sizes="1152px"
              className="object-cover object-[78%_50%] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-[1.03] group-hover:saturate-110"
            />

            {/* Subtle warm rim vignette around the artwork on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_76%_50%,rgba(217,162,74,0.14),transparent_58%)] z-10"
            />

            {/* Desktop dark-to-transparent left scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#24211B] via-[#24211B]/85 via-35% to-transparent to-58% z-10"
            />

            {/* Desktop left-anchored typography & CTA */}
            <div className="relative z-20 h-full min-h-[460px] flex flex-col justify-center px-12 lg:px-16 py-12 max-w-xl">
              <span className="text-[0.72rem] font-sans font-bold uppercase tracking-[0.22em] text-[#E6B89C] mb-3">
                Behind The Maker
              </span>
              <h1 className="font-serif text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.05]">
                {header.title}
              </h1>
              <p className="mt-4 text-white/90 text-sm lg:text-base leading-relaxed font-sans max-w-md">
                {header.description}
              </p>
              <div className="mt-7 flex items-center gap-4">
                <a
                  href="#craft-sections"
                  className="inline-flex items-center gap-2 py-3 px-7 bg-[#8C4327] hover:bg-[#72341d] text-white font-sans text-xs font-bold uppercase tracking-[0.16em] rounded-xl shadow-md transition-colors"
                >
                  Explore The Collection
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile full-width overlaid hero container */}
          <div className="md:hidden relative w-full min-h-[560px] sm:min-h-[620px] overflow-hidden bg-[#1D1A16]">
            <Image
              src={OurCraftMobileHero}
              alt="Our Craft Mobile Artisanal Studio"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />

            {/* Mobile bottom-up gradient scrim for overlaid typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A16]/92 via-[#1D1A16]/55 via-52% to-transparent z-10"
            />

            {/* Mobile full-bleed overlaid editorial block */}
            <div className="relative z-20 min-h-[560px] sm:min-h-[620px] flex flex-col justify-end px-5 pb-7 pt-24 gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block bg-white/15 backdrop-blur-md border border-white/25 text-white text-[0.65rem] font-bold uppercase tracking-[0.16em] px-3 py-1.5 rounded-full">
                  Behind The Maker
                </span>
                <span className="inline-block text-white/85 text-[0.65rem] font-sans font-semibold uppercase tracking-[0.16em] px-2 py-1">
                  Handcrafted With Care
                </span>
              </div>
              <h1 className="font-serif text-4xl font-medium tracking-tight text-white leading-tight drop-shadow-sm">
                {header.title}
              </h1>
              <p className="text-white/90 text-sm leading-relaxed font-sans">
                {header.description}
              </p>
              <a
                href="#craft-sections"
                className="mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#8C4327] active:bg-[#72341d] text-white font-sans text-xs font-bold uppercase tracking-[0.16em] rounded-xl shadow-lg w-fit"
              >
                Explore The Collection
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- CRAFT SECTIONS GRID --- */}
      <div
        id="craft-sections"
        className="max-w-6xl mx-auto flex flex-col gap-16 md:gap-32 px-5 md:px-6 mt-12 md:mt-24"
      >
        {sections.map((item, index) => {
          const isImageLeft = item.imagePosition === "left";
          const craftImage = item.imageKey
            ? imageMap[item.imageKey] || CraftJewellery
            : null;

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                isImageLeft ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* TEXT CONTENT */}
              <div className="w-full md:w-1/2 flex flex-col items-start gap-3">
                {/* Category Badge */}
                <span className="inline-block bg-[#fceecb] text-[#8a6316] text-[0.7rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                  {item.badge}
                </span>

                {/* Section Title */}
                <h2 className="font-serif text-2xl md:text-3xl text-[#0f3d4c] font-medium mt-1">
                  {item.title}
                </h2>

                {/* Section Description */}
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-1 md:mt-2 font-sans">
                  {item.description}
                </p>
              </div>

              {/* IMAGE CONTAINER WITH OVERLAY STICKER */}
              <div className="w-full md:w-1/2 relative flex flex-col md:flex-row justify-center items-center gap-4 md:gap-0">
                {/* Organic Frame Container */}
                <div
                  style={{ borderRadius: item.borderRadius }}
                  className="relative w-full aspect-[4/3] max-w-md bg-[#eeebe5] border border-black/5 shadow-inner flex flex-col items-center justify-center text-gray-400 overflow-hidden group transition-all duration-500 md:hover:shadow-[0_20px_45px_-15px_rgba(140,67,39,0.28)] md:hover:ring-2 md:hover:ring-[#D9A24A]/50"
                >
                  {craftImage ? (
                    <Image
                      src={craftImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-700 ease-out md:group-hover:scale-105"
                    />
                  ) : (
                    /* Visual Placeholder Indicator */
                    <div className="flex flex-col items-center gap-2 select-none opacity-60">
                      <svg
                        className="w-10 h-10 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 0 002 2z"
                        />
                      </svg>
                      <span className="text-xs uppercase tracking-widest font-sans">
                        Image Placeholder
                      </span>
                    </div>
                  )}
                </div>

                {/* HIGH-CONTRAST FROSTED GLASS STICKER NOTE */}
                {item.fact && (
                  <div
                    className={`w-full max-w-md md:w-auto md:max-w-[220px] p-4 bg-[#FFBC57]/60 md:bg-[#FFBC57]/50 backdrop-blur-xl border border-white/60 shadow-lg md:shadow-2xl rounded-2xl md:absolute md:z-20 md:rotate-[-3deg] transition-all duration-300 md:hover:rotate-0 md:hover:scale-105 ${
                      isImageLeft
                        ? "md:top-6 md:-right-6"
                        : "md:bottom-6 md:-left-6"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {item.factIcon && (
                        <span className="text-lg leading-none select-none drop-shadow-sm">
                          {item.factIcon}
                        </span>
                      )}
                      <div className="font-sans">
                        <strong className="block font-black uppercase tracking-wider text-[0.65rem] text-black mb-1">
                          {item.fact.includes(":")
                            ? item.fact.split(":")[0]
                            : "CRAFT DETAIL"}
                        </strong>
                        <p className="text-xs font-bold leading-relaxed text-black">
                          {item.fact.includes(":")
                            ? item.fact
                                .substring(item.fact.indexOf(":") + 1)
                                .trim()
                            : item.fact}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
