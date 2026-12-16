"use client";

import LiquidGlassCard from "@/components/LiquidGlassCard";
import { useEffect, useRef, useState, type SVGProps } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import Avatar from "@/components/Avatar";
import { LogoCarousel } from "@/components/logo-carousel";
import { siteConfig } from "@/lib/site-config";
import {
  fetchGitHubProfile,
  STATIC_GITHUB_PROFILE,
  type GitHubProfileSummary,
} from "@/lib/github";

gsap.registerPlugin(ScrollTrigger);

function JSIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="JavaScript" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
    </svg>
  );
}

function TSIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="TypeScript" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
    </svg>
  );
}

function PythonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Python" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" />
    </svg>
  );
}

function ReactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="React" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
    </svg>
  );
}

function TailwindIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Tailwind CSS" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
    </svg>
  );
}

function ElectronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Electron" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 10.69a1.31 1.31 0 1 0 0 2.62 1.31 1.31 0 0 0 0-2.62zm9.43-5.11c-1.36-1.36-3.79-1.15-6.64.26.4-.8.72-1.63.94-2.46C16.58.2 14.84-.29 12 .24c-2.84-.53-4.58-.04-3.73 3.14.22.83.54 1.66.94 2.46-2.85-1.41-5.28-1.62-6.64-.26-1.69 1.69-.82 5.42 1.88 8.92-2.7 3.5-3.57 7.23-1.88 8.92 1.36 1.36 3.79 1.15 6.64-.26-.4.8-.72 1.63-.94 2.46-.85 3.18.89 3.67 3.73 3.14 2.84.53 4.58.04 3.73-3.14-.22-.83-.54-1.66-.94-2.46 2.85 1.41 5.28 1.62 6.64.26 1.69-1.69.82-5.42-1.88-8.92 2.7-3.5 3.57-7.23 1.88-8.92zM12 1.55c1.55 0 2.9 4.21 2.9 10.45S13.55 22.45 12 22.45 9.1 18.24 9.1 12 10.45 1.55 12 1.55zm-8.5 5.1c1.1-.63 4.78.93 8.94 3.33 4.16 2.4 7.05 4.86 5.95 5.96-1.1 1.1-4.78-.46-8.94-2.86-4.16-2.4-7.05-5.33-5.95-6.43zm17 10.7c-1.1.63-4.78-.93-8.94-3.33-4.16-2.4-7.05-4.86-5.95-5.96 1.1-1.1 4.78.46 8.94 2.86 4.16 2.4 7.05 5.33 5.95 6.43z" />
    </svg>
  );
}

function NodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Node.js" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.192-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68c-.085.049-.139.144-.139.241v10.15c0 .095.054.189.137.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.111.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.945-.922-1.604V6.921c0-.659.353-1.275.922-1.603l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15c0 .659-.354 1.273-.924 1.604l-8.794 5.078c-.28.163-.6.247-.925.247z" />
    </svg>
  );
}

function KotlinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Kotlin" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 24H0V0h24L12 12Z" />
    </svg>
  );
}

function ViteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="Vite" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22.15 2.49L12.69 19.38a.8.8 0 0 1-1.39 0L1.85 2.49a.8.8 0 0 1 .84-1.18l9.19 1.64a.8.8 0 0 0 .28 0l9.15-1.64a.8.8 0 0 1 .84 1.18Z" />
    </svg>
  );
}

function SQLiteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" aria-label="SQLite" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4Zm0 2c4.42 0 8 1.12 8 2.5S16.42 9 12 9 4 7.88 4 6.5 7.58 4 12 4Zm0 16c-4.42 0-8-1.12-8-2.5v-3.09c1.82 1.01 4.74 1.59 8 1.59s6.18-.58 8-1.59v3.09c0 1.38-3.58 2.5-8 2.5Zm0-6c-4.42 0-8-1.12-8-2.5V8.41C5.82 9.42 8.74 10 12 10s6.18-.58 8-1.59v3.09c0 1.38-3.58 2.5-8 2.5Z" />
    </svg>
  );
}

const logos = [
  { name: "JavaScript", id: 1, img: JSIcon },
  { name: "TypeScript", id: 2, img: TSIcon },
  { name: "React", id: 3, img: ReactIcon },
  { name: "Electron", id: 4, img: ElectronIcon },
  { name: "Node.js", id: 5, img: NodeIcon },
  { name: "Python", id: 6, img: PythonIcon },
  { name: "Kotlin", id: 7, img: KotlinIcon },
  { name: "Vite", id: 8, img: ViteIcon },
  { name: "Tailwind CSS", id: 9, img: TailwindIcon },
  { name: "SQLite", id: 10, img: SQLiteIcon },
];

const skillHighlights = [
  "JavaScript / TypeScript",
  "Python / C / C++ / Kotlin",
  "React / Electron / Node.js / Vite",
  "SQLite / MySQL / Local Storage",
  "Figma / Photoshop / After Effects",
];

const lines = [
  <>
    {siteConfig.introduction}
  </>,
  <>
    {siteConfig.about}
  </>,
];

const words = [siteConfig.firstName, siteConfig.lastName];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ghProfile, setGhProfile] =
    useState<GitHubProfileSummary>(STATIC_GITHUB_PROFILE);

  useEffect(() => {
    let active = true;
    fetchGitHubProfile().then((profile) => {
      if (active) setGhProfile(profile);
    });
    return () => {
      active = false;
    };
  }, []);

  useGSAP(() => {
    const ctx = containerRef.current;
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const hero = containerRef.current;
    const heroTitle = ctx.querySelector(".hero-title-wrap");
    const glassCard = ctx.querySelector(".glass-card-wrap");

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTablet: "(min-width: 640px) and (max-width: 1023px)",
        isMobile: "(max-width: 639px)",
      },
      (context) => {
        const conditions = context.conditions as Record<string, boolean>;
        const scaleVal = conditions.isDesktop
          ? 0.7
          : conditions.isTablet
            ? 0.8
            : 0.85;

        if (heroTitle) {
          gsap.to(heroTitle, {
            opacity: 0,
            scale: scaleVal,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }

        if (glassCard) {
          gsap.to(glassCard, {
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }
      },
    );
  }, []);

  return (
    <section
      id="about"
      aria-label="About Sulav Thakur"
      className="relative min-h-dvh flex flex-col pb-20 max-sm:pt-4 max-sm:pb-0 max-lg:pt-4 max-lg:pb-0"
      ref={containerRef}
    >
      <div className="hero-title-wrap flex flex-col items-center justify-center mb-0">
        <h1 className="mx-auto text-[7.5vw] font-panchang-extrabold max-sm:w-full max-sm:text-[12vw] max-sm:text-center max-sm:leading-[0.9] max-lg:w-full max-lg:text-[12vw] max-lg:text-center max-lg:leading-[0.9]">
          {words.map((word, i) => (
            <span key={i} className="hero-word inline-block">
              {word}
              {i < words.length - 1 && "\u00A0"}
            </span>
          ))}
        </h1>
      </div>

      <LiquidGlassCard className="glass-card-wrap w-[85%] mx-auto max-sm:w-[92%] max-lg:w-[92%]">
        <div className="grid grid-cols-[20%_80%] grid-rows-[auto_auto_auto_auto] gap-10 items-start max-w-5xl mx-auto py-10 lg:pt-16 px-2 lg:px-8 max-sm:grid-cols-1 max-sm:gap-6 max-sm:py-8 max-sm:pb-14 max-sm:px-6 max-lg:grid-cols-1 max-lg:gap-6 max-lg:py-8 max-lg:pb-14 max-lg:px-6">
          <div className="avatar-cell row-span-4 flex flex-col items-center justify-center gap-4 max-sm:row-span-1 max-sm:mb-2 max-lg:row-span-1 max-lg:mb-2">
            <Avatar />
            <div className="flex flex-col items-center text-center gap-1.5 font-clash-grotesk-regular text-xs text-neutral-700 dark:text-neutral-300">
              <span className="font-clash-grotesk-semibold text-sm text-black dark:text-white">
                {siteConfig.title}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                {siteConfig.education}
              </span>
            </div>
          </div>

          <p className="font-clash-grotesk-regular text-pretty text-base sm:text-lg md:text-2xl leading-relaxed max-sm:text-base max-sm:text-center max-sm:px-2 max-lg:text-base max-lg:text-center max-lg:px-2 space-y-3">
            {lines.map((line, i) => (
              <span key={i} className="hero-line block">
                {line}
              </span>
            ))}
          </p>

          <div className="tech-stack-cell flex flex-col gap-3 max-sm:items-center max-lg:items-center">
            <span className="text-xs font-clash-grotesk-semibold uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
              Tech Stack &amp; Skills
            </span>
            <LogoCarousel columnCount={3} logos={logos} />
            <div className="flex flex-wrap gap-2 mt-1 max-sm:justify-center max-lg:justify-center">
              {skillHighlights.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-clash-grotesk-regular px-3 py-1 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.04] dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="github-cell flex flex-col gap-3 max-sm:overflow-hidden max-sm:w-full max-sm:items-center max-lg:overflow-hidden max-lg:w-full max-lg:items-center">
            <span className="text-xs font-clash-grotesk-semibold uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
              GitHub
            </span>
            <a
              href={ghProfile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-black/15 dark:border-white/20 bg-black/[0.04] dark:bg-white/[0.06] px-5 py-2.5 font-clash-grotesk-semibold text-sm text-black dark:text-white transition-all duration-300 hover:bg-black/10 dark:hover:bg-white/12 hover:-translate-y-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>@{ghProfile.login}</span>
              <span className="text-xs font-clash-grotesk-regular text-neutral-600 dark:text-neutral-400">
                · {ghProfile.publicRepos} public repos
              </span>
              <ArrowUpRight
                className="w-4 h-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </LiquidGlassCard>
    </section>
  );
}
