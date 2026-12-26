"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import homeData from "../data/HomeData.json";

import Customized_Kits from "../../public/Customized_Kits.jpeg";
import Ashtrey_Lighters from "../../public/Ashtrey_Lighters.jpeg";
import JewelryImg from "../../public/Jewelery.jpg";
import Brooches from "../../public/Brooches.jpeg";
import ToteImg from "../../public/Totebags.jpeg";
import CandleImg from "../../public/Candles.jpeg";

const imageMap: Record<string, StaticImageData> = {
  ToteImg,
  JewelryImg,
  Ashtrey_Lighters,
  Customized_Kits,
  Brooches,
  CandleImg,
};

interface CollectionItem {
  id: string;
  title: string;
  href: string;
  imageKey?: string | null;
  videoSrc?: string;
  isPlaceholder?: boolean;
  shapeClass?: string;
}

const Card = () => {
  const { title, description, viewAllText, viewAllHref, items } =
    homeData.collectionsSection as {
      title: string;
      description: string;
      viewAllText: string;
      viewAllHref: string;
      items: CollectionItem[];
    };

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const getVideoSrc = (item: CollectionItem) => {
    if (
      item.imageKey === "Ashtrey_Lighters" ||
      item.id.toLowerCase().includes("lighter")
    ) {
      return "/Lighters_Video.mp4";
    }
    return item.videoSrc;
  };

  const handleMouseEnter = (item: CollectionItem) => {
    const videoSrc = getVideoSrc(item);
    if (!videoSrc || item.isPlaceholder) return;
    const video = videoRefs.current[item.id];
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setActiveVideoId(item.id))
        .catch((err) => {
          console.warn("Video play blocked/failed:", videoSrc, err);
          setActiveVideoId((prev) => (prev === item.id ? null : prev));
        });
    }
  };

  const handleMouseLeave = (item: CollectionItem) => {
    const videoSrc = getVideoSrc(item);
    if (!videoSrc || item.isPlaceholder) return;
    const video = videoRefs.current[item.id];
    if (!video) return;

    setActiveVideoId((prev) => (prev === item.id ? null : prev));
    video.pause();
    video.currentTime = 0;
  };

  return (
    <section className="w-full px-4 py-12 md:px-16 md:py-16 bg-white">
      {/* HEADER BLOCK */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#111827] tracking-tight mb-3">
            {title}
          </h2>
          <p className="text-gray-600 max-w-xl text-sm md:text-base leading-relaxed">
            {description}
          </p>
        </div>
        <div>
          <Link
            href={viewAllHref}
            className="text-xs font-sans font-bold tracking-widest text-[#111827] uppercase border-b border-[#111827] pb-1 hover:text-[#8C4327] hover:border-[#8C4327] transition-colors inline-block whitespace-nowrap"
          >
            {viewAllText}
          </Link>
        </div>
      </div>

      {/* ALIGNED GRID WITH UNIQUE INNER SHAPES & WARM HOVER */}
      <div
        className="
          flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scrollbar-hide
          md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0
        "
      >
        {items.map((item) => {
          const cardImage = item.imageKey ? imageMap[item.imageKey] : null;
          const shape = item.shapeClass || "rounded-2xl";
          const videoSrc = getVideoSrc(item);
          const hasVideo = Boolean(videoSrc) && !item.isPlaceholder;
          const isPlayingVideo = hasVideo && activeVideoId === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              onMouseEnter={() => handleMouseEnter(item)}
              onMouseLeave={() => handleMouseLeave(item)}
              className={`
                relative flex-shrink-0 w-[80vw] h-[340px] md:w-full md:h-[360px]
                overflow-hidden group snap-start
                bg-[#FAF6F0] border border-[#EFE5D8]
                transition-all duration-500 ease-out
                hover:-translate-y-1.5 hover:border-[#D9A24A]/60
                hover:shadow-[0_20px_40px_-12px_rgba(180,95,45,0.38)]
                ${shape}
              `}
            >
              {item.isPlaceholder || !cardImage ? (
                <div className="w-full h-full bg-[#f4ebd0]/60 border-2 border-dashed border-[#d9a24a]/40 flex flex-col items-center justify-center p-6 text-center transition-colors duration-500 group-hover:bg-[#f4ebd0]/90">
                  <div className="w-12 h-12 rounded-full bg-[#0f3d4c]/10 flex items-center justify-center mb-3 text-[#0f3d4c] transition-transform duration-500 group-hover:scale-110">
                    <svg
                      className="w-6 h-6"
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
                  </div>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#0f3d4c]/60">
                    {item.title} Image Space
                  </span>
                </div>
              ) : (
                <>
                  {/* Blurred full-bleed backdrop so the card stays filled */}
                  <Image
                    src={cardImage}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 80vw, 33vw"
                    className="object-cover object-center scale-110 blur-md brightness-90 saturate-125 transition-transform duration-700 ease-out group-hover:scale-125"
                  />

                  {/* Centered full image without cropping */}
                  <div
                    className={`relative z-10 w-full h-full flex items-center justify-center p-2 transition-opacity duration-300 ${
                      isPlayingVideo ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src={cardImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 80vw, 33vw"
                      className="object-contain object-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-105 group-hover:saturate-110"
                    />
                  </div>

                  {/* Hover video (only rendered when videoSrc is set) */}
                  {hasVideo && (
                    <video
                      key={videoSrc}
                      ref={(el) => {
                        videoRefs.current[item.id] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onPlaying={() => setActiveVideoId(item.id)}
                      onError={(e) => {
                        console.error(
                          "Hover video error:",
                          videoSrc,
                          e.currentTarget.error,
                        );
                        setActiveVideoId((prev) =>
                          prev === item.id ? null : prev,
                        );
                      }}
                      className={`
                        absolute inset-0 z-10 w-full h-full object-cover object-center
                        transition-opacity duration-300 pointer-events-none
                        ${isPlayingVideo ? "opacity-100" : "opacity-0"}
                      `}
                    >
                      <source src={videoSrc} type="video/mp4" />
                    </video>
                  )}
                </>
              )}

              {/* Base Dark Readability Gradient */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-500 group-hover:opacity-80 pointer-events-none" />

              {/* Warm Amber Glow Overlay on Hover */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#8C4327]/55 via-[#D9A24A]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

              {/* Title & Arrow */}
              <div className="absolute bottom-6 left-6 right-6 z-30 flex items-center justify-between">
                <h3 className="font-serif text-xl md:text-2xl text-white font-medium tracking-wide drop-shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.title}
                </h3>
                <span className="text-[#FDE68A] opacity-0 transform -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-base font-sans">
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Card;
