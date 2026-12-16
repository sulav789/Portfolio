"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, Star } from "lucide-react";

const iconSlugs: Record<string, string> = {
  React: "react",
  Electron: "electron",
  "Node.js": "nodedotjs",
  Vite: "vite",
  SQLite: "sqlite",
  "Tailwind CSS": "tailwindcss",
  TypeScript: "typescript",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css",
  Python: "python",
  Flask: "flask",
  OpenCV: "opencv",
  Kotlin: "kotlin",
  "Android Studio": "androidstudio",
  MySQL: "mysql",
  "Next.js": "nextdotjs",
  GSAP: "greensock",
};

interface ProjectCardProps {
  title: string;
  slug: string;
  tags: string[];
  description?: string;
  githubUrl?: string;
  previewUrl?: string;
  image?: string;
  showcaseVideo?: string;
  featured?: boolean;
  stars?: number;
}

export default function ProjectCard({
  title,
  slug,
  tags,
  description,
  githubUrl = "#",
  previewUrl,
  image,
  showcaseVideo,
  featured = false,
  stars,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

const imageSrc = image || `/projects/${slug}/thumbnail.png`;
  const [portraitVideo, setPortraitVideo] = useState(false);

  // Detect whether the showcase clip is a portrait recording (e.g. phone screen)
  // so the floating preview renders in a phone-shaped frame instead of 16:9.
  useEffect(() => {
    if (!showcaseVideo) {
      setPortraitVideo(false);
      return;
    }
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.muted = true;
    probe.src = showcaseVideo;
    const onLoaded = () => {
      if (probe.videoHeight > probe.videoWidth) setPortraitVideo(true);
    };
    probe.addEventListener("loadedmetadata", onLoaded);
    return () => probe.removeEventListener("loadedmetadata", onLoaded);
  }, [showcaseVideo]);

  useGSAP(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    const overlay = overlayRef.current;
    const video = videoRef.current;
    const videoWrap = videoWrapRef.current;
    if (!card || !media || !overlay) return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(overlay, { y: 200 });

    const tl = gsap.timeline({ paused: true });

    tl.to(
      overlay,
      {
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      },
      0,
    );

    tl.to(
      media,
      {
        scale: 1.7,
        duration: 0.9,
        ease: "power2.inOut",
      },
      0,
    );

    if (videoWrap && showcaseVideo) {
      tl.fromTo(
        videoWrap,
        { opacity: 0, scale: 0.85, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        0.15,
      );
    }

    const handleEnter = () => {
      if (showcaseVideo && video) {
        if (!video.src) {
          video.src = showcaseVideo;
          video.load();
          video.addEventListener("canplay", () => video.play().catch(() => {}), {
            once: true,
          });
        } else {
          video.play().catch(() => {});
        }
      }
      media.style.filter = "blur(8px)";
      tl.play();
    };

    const handleLeave = () => {
      video?.pause();
      media.style.filter = "blur(0px)";
      tl.reverse();
    };

    card.addEventListener("mouseenter", handleEnter);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      card.removeEventListener("mouseenter", handleEnter);
      card.removeEventListener("mouseleave", handleLeave);
      tl.kill();
    };
  }, [showcaseVideo]);

  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    const video = videoRef.current;
    const videoWrap = videoWrapRef.current;
    if (!card || !media) return;

    const isMobileOrTablet = window.innerWidth < 1024;
    if (!isMobileOrTablet) return;

    if (videoWrap) {
      videoWrap.style.opacity = "0";
      videoWrap.style.transition = "opacity 0.5s ease";
    }

    const toggleCard = (isCentered: boolean) => {
      if (isCentered) {
        if (videoWrap && showcaseVideo) videoWrap.style.opacity = "1";

        if (showcaseVideo && video) {
          if (!video.src) {
            video.src = showcaseVideo;
            video.load();
            video.addEventListener(
              "canplay",
              () => {
                const cardEl = cardRef.current;
                const mediaEl = mediaRef.current;
                if (cardEl && mediaEl) {
                  const rect = cardEl.getBoundingClientRect();
                  const cardCenter = rect.top + rect.height / 2;
                  const vpCenter = window.innerHeight / 2;
                  if (Math.abs(cardCenter - vpCenter) / vpCenter < 0.3) {
                    mediaEl.style.filter = "blur(8px)";
                    mediaEl.style.transition = "filter 0.5s ease";
                  }
                }
                video.play().catch(() => {});
              },
              { once: true },
            );
          } else {
            if (video.readyState >= 2) {
              media.style.filter = "blur(8px)";
              media.style.transition = "filter 0.5s ease";
            }
            video.play().catch(() => {});
          }
        }
      } else {
        media.style.filter = "blur(0px)";
        if (videoWrap) videoWrap.style.opacity = "0";
        video?.pause();
      }
    };

    const onScroll = () => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const vpCenter = window.innerHeight / 2;
      toggleCard(Math.abs(cardCenter - vpCenter) / vpCenter < 0.3);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [slug, showcaseVideo]);

  return (
    <article
      ref={cardRef}
      data-cursor="project"
      className="relative rounded-[60px] [clip-path:inset(0_round_60px)] cursor-pointer max-sm:rounded-[60px] max-sm:[clip-path:inset(0_round_60px)] max-sm:p-2 max-lg:rounded-[60px] max-lg:[clip-path:inset(0_round_60px)]"
    >
      <div
        ref={mediaRef}
        className={`w-full overflow-hidden ${
          featured ? "aspect-[16/10] max-lg:aspect-square" : "aspect-square"
        }`}
        style={{
          transition: "filter 0.9s cubic-bezier(0.44, 0.06, 0.56, 0.94)",
        }}
      >
        <img
          src={imageSrc}
          alt={`${title} screenshot placeholder`}
          className={`w-full object-cover ${
            featured ? "aspect-[16/10] max-lg:aspect-square" : "aspect-square"
          }`}
          loading="lazy"
        />
      </div>
      <div
        ref={overlayRef}
        className="absolute inset-0 flex flex-col justify-end p-6 pb-8 bg-gradient-to-t from-black/85 via-black/45 to-black/15 max-sm:bg-gradient-to-t max-sm:from-black/80 max-sm:to-transparent max-sm:px-5 max-sm:py-4 max-sm:pb-4 max-lg:bg-gradient-to-t max-lg:from-black/80 max-lg:to-transparent max-lg:p-8 max-lg:pb-8"
        style={{
          opacity: 1,
          backdropFilter: "blur(0px)",
        }}
      >
        <div className="flex items-center gap-3 mb-2">
          {featured && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-[11px] font-clash-grotesk-semibold uppercase tracking-widest text-white">
              Featured
            </span>
          )}
          {typeof stars === "number" && stars > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-xs font-clash-grotesk-semibold text-white/90">
              <Star className="w-3.5 h-3.5" aria-hidden="true" />
              {stars}
            </span>
          )}
        </div>
        <h3 className="font-panchang-bold text-4xl text-white max-sm:text-lg max-lg:text-3xl">
          {title}
        </h3>
        {description && (
          <p className="font-clash-grotesk-regular text-sm text-white/85 mt-2 max-sm:text-[10px] max-lg:text-base max-w-2xl">
            {description}
          </p>
        )}
        <div className="flex items-end justify-between gap-3 mt-4 max-sm:mt-2 max-lg:mt-5">
          <div className="flex gap-2 flex-wrap max-sm:gap-1.5 max-lg:gap-3">
            {tags.map((tag) => {
              const iconSlug = iconSlugs[tag];
              return (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 max-sm:px-1.5 max-sm:py-0.5 max-lg:px-4 max-lg:py-2"
                >
                  {iconSlug && (
                    <img
                      src={`https://cdn.simpleicons.org/${iconSlug}/white`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="w-4 h-4 max-sm:w-2.5 max-sm:h-2.5 max-lg:w-6 max-lg:h-6"
                    />
                  )}
                  <span className="text-xs font-clash-grotesk-regular text-white/85 max-sm:text-[9px] max-lg:text-base">
                    {tag}
                  </span>
                </span>
              );
            })}
          </div>
          <div className="flex items-center gap-3 shrink-0 max-sm:gap-3 max-lg:gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
              className="text-white/75 hover:text-white transition-colors min-w-[32px] min-h-[32px] inline-flex items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="w-5 h-5 max-sm:w-5 max-sm:h-5 max-lg:w-8 max-lg:h-8"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            {previewUrl && previewUrl !== "#" && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live preview of ${title}`}
                className="text-white/75 hover:text-white transition-colors min-w-[32px] min-h-[32px] inline-flex items-center justify-center"
              >
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-5 h-5 max-sm:w-5 max-sm:h-5 max-lg:w-8 max-lg:h-8"
                />
              </a>
            )}
          </div>
        </div>
      </div>
      {showcaseVideo && (
        <div
          ref={videoWrapRef}
          className={`absolute left-1/2 pointer-events-none ${
            portraitVideo
              ? "top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] min-w-[110px] aspect-[9/19] max-sm:min-w-[92px]"
              : "top-24 -translate-x-1/2 w-[92%] aspect-video max-sm:top-6"
          }`}
        >
          <video
            ref={videoRef}
            className={`w-full h-full rounded-2xl shadow-2xl ${
              portraitVideo ? "object-contain bg-white/5" : "object-cover"
            }`}
            muted
            loop
            playsInline
          />
        </div>
      )}
    </article>
  );
}
