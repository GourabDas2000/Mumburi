"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

const DEFAULT_VIDEO_SRC = "/Lighters_Video.mp4";
const LEGACY_BROKEN_VIDEO_SRC = "/videos/lighters.mp4";
const MOBILE_PLAY_MS = 3500;
const MOBILE_PAUSE_MS = 3500;

const normalizeVideoSrc = (src?: string) => {
  if (!src || src === LEGACY_BROKEN_VIDEO_SRC) return DEFAULT_VIDEO_SRC;
  return src;
};

const Card = () => {
  const { title, description, viewAllText, viewAllHref, items } =
    homeData.collectionsSection as {
      title: string;
      description: string;
      viewAllText: string;
      viewAllHref: string;
      items: CollectionItem[];
    };

  const cardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const desktopVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const mobileVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const [isMobile, setIsMobile] = useState(false);
  const [activeDesktopVideoId, setActiveDesktopVideoId] = useState<
    string | null
  >(null);
  const [visibleMobileIds, setVisibleMobileIds] = useState<
    Record<string, boolean>
  >({});
  const [mobileCyclePlayIds, setMobileCyclePlayIds] = useState<
    Record<string, boolean>
  >({});
  const [failedMobileIds, setFailedMobileIds] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMatch = () => setIsMobile(mediaQuery.matches);
    updateMatch();

    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const getDesktopVideoSrc = (item: CollectionItem) => {
    if (
      item.imageKey === "Ashtrey_Lighters" ||
      item.id.toLowerCase().includes("lighter") ||
      item.videoSrc === LEGACY_BROKEN_VIDEO_SRC
    ) {
      return DEFAULT_VIDEO_SRC;
    }
    return item.videoSrc;
  };

  const usesAlternatingMobileVideo = (item: CollectionItem, index: number) => {
    if (item.isPlaceholder) return false;
    return index % 2 === 1;
  };

  const getMobileVideoSrc = (item: CollectionItem, index: number) => {
    if (!usesAlternatingMobileVideo(item, index)) return undefined;
    return normalizeVideoSrc(item.videoSrc);
  };

  // Track which mobile cards are currently in view
  useEffect(() => {
    if (!isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleMobileIds((prev) => {
          const next = { ...prev };
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).dataset.cardId;
            if (id) {
              next[id] = entry.isIntersecting;
            }
          }
          return next;
        });
      },
      { threshold: 0.45 },
    );

    items.forEach((item, index) => {
      if (!usesAlternatingMobileVideo(item, index)) return;
      const el = cardRefs.current[item.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isMobile, items]);

  // Alternate visible mobile video cards between: play -> pause (show image) -> play -> pause
  useEffect(() => {
    if (!isMobile) return;

    const timers: number[] = [];

    items.forEach((item, index) => {
      if (!usesAlternatingMobileVideo(item, index)) return;
      const isVisible =
        Boolean(visibleMobileIds[item.id]) && !failedMobileIds[item.id];

      if (!isVisible) {
        setMobileCyclePlayIds((prev) =>
          prev[item.id] ? { ...prev, [item.id]: false } : prev,
        );
        const video = mobileVideoRefs.current[item.id];
        if (video) video.pause();
        return;
      }

      const shouldPlay = mobileCyclePlayIds[item.id] ?? true;
      const delay = shouldPlay ? MOBILE_PLAY_MS : MOBILE_PAUSE_MS;

      const timer = window.setTimeout(() => {
        setMobileCyclePlayIds((prev) => ({
          ...prev,
          [item.id]: !(prev[item.id] ?? true),
        }));
      }, delay);

      timers.push(timer);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isMobile, items, visibleMobileIds, mobileCyclePlayIds, failedMobileIds]);

  // Sync <video> play/pause state with mobileCyclePlayIds
  useEffect(() => {
    if (!isMobile) return;

    items.forEach((item, index) => {
      if (!usesAlternatingMobileVideo(item, index)) return;
      const video = mobileVideoRefs.current[item.id];
      if (!video) return;

      const shouldPlay =
        Boolean(visibleMobileIds[item.id]) &&
        Boolean(mobileCyclePlayIds[item.id] ?? true) &&
        !failedMobileIds[item.id];

      if (shouldPlay) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.catch(() => {
            // Keep image visible if autoplay is blocked.
          });
        }
      } else {
        video.pause();
      }
    });
  }, [isMobile, items, visibleMobileIds, mobileCyclePlayIds, failedMobileIds]);

  const handleMouseEnter = (item: CollectionItem) => {
    const videoSrc = getDesktopVideoSrc(item);
    if (!videoSrc || item.isPlaceholder) return;
    const video = desktopVideoRefs.current[item.id];
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setActiveDesktopVideoId(item.id))
        .catch((err) => {
          console.warn("Video play blocked/failed:", videoSrc, err);
          setActiveDesktopVideoId((prev) => (prev === item.id ? null : prev));
        });
    }
  };

  const handleMouseLeave = (item: CollectionItem) => {
    const videoSrc = getDesktopVideoSrc(item);
    if (!videoSrc || item.isPlaceholder) return;
    const video = desktopVideoRefs.current[item.id];
    if (!video) return;

    setActiveDesktopVideoId((prev) => (prev === item.id ? null : prev));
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
        {items.map((item, index) => {
          const cardImage = item.imageKey ? imageMap[item.imageKey] : null;
          const shape = item.shapeClass || "rounded-2xl";

          const desktopVideoSrc = getDesktopVideoSrc(item);
          const hasDesktopVideo =
            Boolean(desktopVideoSrc) && !item.isPlaceholder;
          const isDesktopPlaying =
            hasDesktopVideo && activeDesktopVideoId === item.id;

          const mobileVideoSrc = getMobileVideoSrc(item, index);
          const showMobileVideo =
            isMobile &&
            Boolean(mobileVideoSrc) &&
            Boolean(visibleMobileIds[item.id]) &&
            Boolean(mobileCyclePlayIds[item.id] ?? true) &&
            !failedMobileIds[item.id];

          const hideImageForVideo = isDesktopPlaying || showMobileVideo;

          return (
            <Link
              key={item.id}
              ref={(el) => {
                cardRefs.current[item.id] = el;
              }}
              data-card-id={item.id}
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
                      hideImageForVideo ? "opacity-0" : "opacity-100"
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

                  {/* Desktop hover video (unchanged behavior) */}
                  {hasDesktopVideo && (
                    <video
                      key={`desktop-${desktopVideoSrc}`}
                      ref={(el) => {
                        desktopVideoRefs.current[item.id] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onPlaying={() => setActiveDesktopVideoId(item.id)}
                      onError={(e) => {
                        console.error(
                          "Hover video error:",
                          desktopVideoSrc,
                          e.currentTarget.error,
                        );
                        setActiveDesktopVideoId((prev) =>
                          prev === item.id ? null : prev,
                        );
                      }}
                      className={`
                        hidden md:block absolute inset-0 z-10 w-full h-full object-cover object-center
                        transition-opacity duration-300 pointer-events-none
                        ${isDesktopPlaying ? "opacity-100" : "opacity-0"}
                      `}
                    >
                      <source src={desktopVideoSrc} type="video/mp4" />
                    </video>
                  )}

                  {/* Mobile alternating video slots (index 1, 3, 5...) */}
                  {mobileVideoSrc && (
                    <video
                      key={`mobile-${mobileVideoSrc}`}
                      ref={(el) => {
                        mobileVideoRefs.current[item.id] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setFailedMobileIds((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className={`
                        md:hidden absolute inset-0 z-10 w-full h-full object-cover object-center
                        transition-opacity duration-300 pointer-events-none
                        ${showMobileVideo ? "opacity-100" : "opacity-0"}
                      `}
                    >
                      <source src={mobileVideoSrc} type="video/mp4" />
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
