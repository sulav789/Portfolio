"use client";

import { useRef, useState, useEffect, useCallback, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Film,
  HardDrive,
  Image as ImageIcon,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import LiquidGlassCard from "@/components/LiquidGlassCard";
import Gravity, { GravityRef, MatterBody } from "@/components/gravity";

gsap.registerPlugin(ScrollTrigger);

interface Tool {
  name: string;
  slug?: string;
  customIcon?: ReactNode;
}

const programmingAndFrameworks: Tool[] = [
  { name: "JavaScript", slug: "javascript" },
  { name: "TypeScript", slug: "typescript" },
  { name: "HTML", slug: "html5" },
  { name: "CSS", slug: "css" },
  { name: "Python", slug: "python" },
  { name: "C", slug: "c" },
  { name: "C++", slug: "cplusplus" },
  { name: "Kotlin", slug: "kotlin" },
  { name: "React", slug: "react" },
  { name: "Electron", slug: "electron" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Vite", slug: "vite" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
];

const databasesAndDevTools: Tool[] = [
  { name: "SQLite", slug: "sqlite" },
  {
    name: "Local Storage",
    customIcon: <HardDrive className="w-full h-full" aria-hidden="true" />,
  },
  { name: "MySQL", slug: "mysql" },
  {
    name: "VS Code",
    customIcon: <Code2 className="w-full h-full" aria-hidden="true" />,
  },
  {
    name: "Google Antigravity",
    customIcon: <Sparkles className="w-full h-full" aria-hidden="true" />,
  },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "Android Studio", slug: "androidstudio" },
];

const creativeTools: Tool[] = [
  { name: "Figma", slug: "figma" },
  {
    name: "Adobe Photoshop",
    customIcon: <ImageIcon className="w-full h-full" aria-hidden="true" />,
  },
  {
    name: "Adobe After Effects",
    customIcon: <Layers className="w-full h-full" aria-hidden="true" />,
  },
  {
    name: "CapCut",
    customIcon: <Film className="w-full h-full" aria-hidden="true" />,
  },
  {
    name: "Canva",
    customIcon: <Palette className="w-full h-full" aria-hidden="true" />,
  },
];

interface Bucket {
  id: string;
  label: string;
  tools: Tool[];
  x: string;
  width: string;
  top?: string;
  height?: string;
}

const desktopBuckets: Bucket[] = [
  {
    id: "dev",
    label: "dev",
    tools: programmingAndFrameworks,
    x: "3%",
    width: "30%",
  },
  {
    id: "tools",
    label: "data & tools",
    tools: databasesAndDevTools,
    x: "35%",
    width: "30%",
  },
  {
    id: "creative",
    label: "creative",
    tools: creativeTools,
    x: "67%",
    width: "30%",
  },
];

function getBucketRight(bucket: Bucket): number {
  return parseFloat(bucket.x) + parseFloat(bucket.width);
}

function getGapCenter(left: Bucket, right: Bucket): string {
  return `${(getBucketRight(left) + parseFloat(right.x)) / 2}%`;
}

function getSpawnPosition(bucket: Bucket, index: number): { x: string; y: string } {
  const bx = parseFloat(bucket.x);
  const bw = parseFloat(bucket.width);
  const col = index % 2;
  const row = Math.floor(index / 2);
  const xOffset = col === 0 ? bw * 0.34 : bw * 0.66;
  const jitter = ((index * 17) % 5) - 2;
  const yPercent = Math.min(18 + row * 9, 68);
  return {
    x: `${(bx + xOffset + jitter * 0.4).toFixed(1)}%`,
    y: `${yPercent}%`,
  };
}

function ToolIcon({
  tool,
  isDark,
  sizeClass,
}: {
  tool: Tool;
  isDark: boolean;
  sizeClass: string;
}) {
  const [iconFailed, setIconFailed] = useState(false);
  const iconColor = isDark ? "ffffff" : "000000";

  if (tool.slug && !iconFailed) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${tool.slug}/${iconColor}`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={sizeClass}
        onError={() => setIconFailed(true)}
      />
    );
  }

  if (tool.customIcon) {
    return <span className={`${sizeClass} inline-flex items-center justify-center`}>{tool.customIcon}</span>;
  }

  return (
    <span
      className={`${sizeClass} inline-flex items-center justify-center rounded-full text-[10px] font-bold border border-current/25`}
      aria-hidden="true"
    >
      {tool.name[0]}
    </span>
  );
}

function ToolPill({
  tool,
  x,
  y,
  clampMinX,
  clampMaxX,
  isDark,
}: {
  tool: Tool;
  x: string;
  y: string;
  clampMinX?: string;
  clampMaxX?: string;
  isDark: boolean;
}) {
  const textColor = isDark ? "text-white" : "text-black";
  const borderColor = isDark ? "border-white/15" : "border-black/10";
  const bgColor = isDark ? "bg-white/8" : "bg-black/5";

  return (
    <MatterBody
      matterBodyOptions={{ friction: 1, restitution: 0.01, density: 0.005 }}
      x={x}
      y={y}
      bodyType="rectangle"
      clampMinX={clampMinX}
      clampMaxX={clampMaxX}
    >
      <div
        data-cursor="drag"
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-clash-grotesk-semibold cursor-grab active:cursor-grabbing whitespace-nowrap max-sm:gap-1.5 max-sm:px-3 max-sm:py-1.5 max-sm:text-sm max-lg:gap-4 max-lg:px-7 max-lg:py-4 max-lg:text-lg ${textColor} ${borderColor} ${bgColor}`}
        style={{
          borderWidth: "1.5px",
          boxShadow: isDark
            ? "0 0 20px rgba(255,255,255,0.06)"
            : "0 0 20px rgba(0,0,0,0.04)",
        }}
      >
        <ToolIcon
          tool={tool}
          isDark={isDark}
          sizeClass="w-5 h-5 max-sm:w-4 max-sm:h-4 max-lg:w-8 max-lg:h-8 shrink-0"
        />
        <span>{tool.name}</span>
      </div>
    </MatterBody>
  );
}

function ToolPillStatic({ tool, isDark }: { tool: Tool; isDark: boolean }) {
  const textColor = isDark ? "text-white" : "text-black";
  const borderColor = isDark ? "border-white/15" : "border-black/10";
  const bgColor = isDark ? "bg-white/8" : "bg-black/5";

  return (
    <div
      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-clash-grotesk-semibold w-fit max-sm:gap-1.5 max-sm:px-2.5 max-sm:py-1 max-sm:text-xs max-lg:gap-2 max-lg:px-3.5 max-lg:py-1.5 max-lg:text-sm ${textColor} ${borderColor} ${bgColor}`}
      style={{
        borderWidth: "1.5px",
        boxShadow: isDark
          ? "0 0 20px rgba(255,255,255,0.06)"
          : "0 0 20px rgba(0,0,0,0.04)",
      }}
    >
      <ToolIcon
        tool={tool}
        isDark={isDark}
        sizeClass="w-4 h-4 max-sm:w-3.5 max-sm:h-3.5 max-lg:w-5 max-lg:h-5 shrink-0"
      />
      <span>{tool.name}</span>
    </div>
  );
}

function BucketVisual({
  bucket,
  borderColor,
  blurBg,
}: {
  bucket: Bucket;
  borderColor: string;
  blurBg: string;
}) {
  return (
    <div
      className="absolute pointer-events-none rounded-[60px]"
      style={{
        left: bucket.x,
        width: bucket.width,
        top: bucket.top || "5%",
        height: bucket.height || "92%",
        border: `1.5px solid ${borderColor}`,
        backgroundColor: blurBg,
      }}
    >
      <div
        id={`bucket-label-${bucket.id}`}
        className="absolute top-8 left-8 font-panchang-bold text-3xl text-black dark:text-white capitalize pointer-events-none transition-all duration-500 ease-out translate-y-[-120%] opacity-0"
      >
        {bucket.label}
      </div>
    </div>
  );
}

export default function Tools() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gravityContainerRef = useRef<HTMLDivElement>(null);
  const gravityRef = useRef<GravityRef>(null);
  const gravityStarted = useRef(false);
  const [isDark, setIsDark] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const hoveredRef = useRef<string | null>(null);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 1024);
    const rmMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onRmChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    const raf = requestAnimationFrame(() => {
      checkViewport();
      setReducedMotion(rmMq.matches);
    });

    window.addEventListener("resize", checkViewport);
    rmMq.addEventListener("change", onRmChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", checkViewport);
      rmMq.removeEventListener("change", onRmChange);
    };
  }, []);

  useEffect(() => {
    const check = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const buckets = desktopBuckets;

  useEffect(() => {
    if (!sectionRef.current || isMobile || reducedMotion) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !gravityStarted.current) {
          gravityStarted.current = true;
          gravityRef.current?.start();
        }
      },
      { threshold: 0 },
    );
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, [isMobile, reducedMotion]);

  const updateBucketLabel = useCallback((id: string | null) => {
    for (const bucket of buckets) {
      const el = document.getElementById(`bucket-label-${bucket.id}`);
      if (!el) continue;
      if (bucket.id === id) {
        el.classList.remove("translate-y-[-120%]", "opacity-0");
        el.classList.add("translate-y-0", "opacity-100");
      } else {
        el.classList.remove("translate-y-0", "opacity-100");
        el.classList.add("translate-y-[-120%]", "opacity-0");
      }
    }
  }, [buckets]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!gravityContainerRef.current || isMobile || reducedMotion) return;
      const rect = gravityContainerRef.current.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 100;
      const mouseY = ((e.clientY - rect.top) / rect.height) * 100;

      let found: string | null = null;
      for (const bucket of buckets) {
        const bx = parseFloat(bucket.x);
        const bw = parseFloat(bucket.width);
        const bt = bucket.top ? parseFloat(bucket.top) : 5;
        const bh = bucket.height ? parseFloat(bucket.height) : 92;
        if (
          mouseX >= bx &&
          mouseX <= bx + bw &&
          mouseY >= bt &&
          mouseY <= bt + bh
        ) {
          found = bucket.id;
          break;
        }
      }
      if (found !== hoveredRef.current) {
        hoveredRef.current = found;
        updateBucketLabel(found);
      }
    },
    [buckets, isMobile, reducedMotion, updateBucketLabel],
  );

  const handleMouseLeave = useCallback(() => {
    if (hoveredRef.current !== null) {
      hoveredRef.current = null;
      updateBucketLabel(null);
    }
  }, [updateBucketLabel]);

  useGSAP(() => {
    if (!sectionRef.current || !titleRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTablet: "(min-width: 640px) and (max-width: 1023px)",
        isMobile: "(max-width: 639px)",
      },
      (context) => {
        const conditions = context.conditions as Record<string, boolean>;

        if (conditions.isDesktop) {
          gsap.fromTo(
            titleRef.current,
            { fontSize: "3vw", x: 0 },
            {
              fontSize: "6.5vw",
              x: "-31dvw",
              ease: "power1.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "top top",
                scrub: 0,
              },
            },
          );
        } else if (conditions.isTablet) {
          gsap.fromTo(
            titleRef.current,
            { fontSize: "2vw", x: "30%" },
            {
              fontSize: "10vw",
              x: "-27%",
              ease: "power1.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "top top",
                scrub: 0,
              },
            },
          );
        } else {
          gsap.fromTo(
            titleRef.current,
            { fontSize: "2vw", x: "2%" },
            {
              fontSize: "10vw",
              x: "-25%",
              ease: "power1.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "top top",
                scrub: 0,
              },
            },
          );
        }
      },
    );
  }, []);

  const borderColor = isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)";
  const blurBg = isDark ? "rgba(255,255,255,0.06)" : "rgba(230,230,235,0.6)";

  return (
    <section
      ref={sectionRef}
      id="tools"
      aria-label="Technologies and Tools"
      className="min-h-dvh px-5 py-3 max-sm:pt-[15vh] max-lg:pt-[15vh]"
    >
      <h2 ref={titleRef} className="font-panchang-bold text-center text-5xl">
        Tools
      </h2>

      <LiquidGlassCard className="mt-4 pb-14">
        <div className="pt-14 pb-10 px-10 max-sm:pt-8 max-sm:pb-6 max-sm:px-4 max-lg:pt-8 max-lg:pb-6 max-lg:px-4">
          <p className="font-clash-grotesk-regular text-2xl text-neutral-700 dark:text-neutral-300 pl-6 max-sm:text-base max-sm:pl-2 max-lg:text-base max-lg:pl-2">
            everything i use to build, experiment, and ship
          </p>
        </div>

        <div
          className="px-10 pb-5 relative min-h-[680px] max-sm:min-h-0 max-sm:px-4 max-lg:min-h-0 max-lg:px-4"
          ref={gravityContainerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {isMobile || reducedMotion ? (
            <div
              className={`grid gap-4 py-4 ${
                reducedMotion && !isMobile
                  ? "grid-cols-3 items-stretch"
                  : "grid-cols-1"
              }`}
            >
              {buckets.map((bucket) => (
                <div
                  key={bucket.id}
                  className="w-full min-h-[260px] rounded-[44px] max-lg:max-w-lg max-lg:mx-auto p-6 pt-16 relative bucket-card flex flex-col justify-end overflow-hidden"
                  style={{
                    border: `1.5px solid ${borderColor}`,
                    backgroundColor: blurBg,
                  }}
                >
                  <div
                    id={`bucket-label-${bucket.id}`}
                    className="absolute top-6 left-6 font-panchang-bold text-2xl text-black dark:text-white capitalize pointer-events-none"
                  >
                    {bucket.label}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {bucket.tools.map((tool) => (
                      <ToolPillStatic
                        key={tool.name}
                        tool={tool}
                        isDark={isDark}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Gravity
              ref={gravityRef}
              gravity={{ x: 0, y: 0.25 }}
              className="w-full h-full"
              grabCursor
              addTopWall
              autoStart={false}
            >
              {buckets.map((bucket) => (
                <BucketVisual
                  key={bucket.id}
                  bucket={bucket}
                  borderColor={borderColor}
                  blurBg={blurBg}
                />
              ))}

              {buckets.map((bucket) =>
                bucket.tools.map((tool, i) => {
                  const pos = getSpawnPosition(bucket, i);
                  return (
                    <ToolPill
                      key={`${bucket.id}-${tool.name}`}
                      tool={tool}
                      x={pos.x}
                      y={pos.y}
                      clampMinX={`${parseFloat(bucket.x) + 3}%`}
                      clampMaxX={`${getBucketRight(bucket) - 3}%`}
                      isDark={isDark}
                    />
                  );
                }),
              )}

              {buckets.slice(0, -1).map((bucket, i) => (
                <MatterBody
                  key={`wall-${i}`}
                  matterBodyOptions={{ isStatic: true, friction: 1 }}
                  x={getGapCenter(bucket, buckets[i + 1])}
                  y="50%"
                >
                  <div
                    className="opacity-0 pointer-events-none"
                    style={{ width: 80, height: 3000 }}
                  />
                </MatterBody>
              ))}

              <MatterBody
                matterBodyOptions={{ isStatic: true, friction: 1 }}
                x={buckets[0].x}
                y="50%"
              >
                <div
                  className="opacity-0 pointer-events-none"
                  style={{ width: 60, height: 3000 }}
                />
              </MatterBody>

              <MatterBody
                matterBodyOptions={{ isStatic: true, friction: 1 }}
                x={`${getBucketRight(buckets[buckets.length - 1])}%`}
                y="50%"
              >
                <div
                  className="opacity-0 pointer-events-none"
                  style={{ width: 60, height: 3000 }}
                />
              </MatterBody>

              <MatterBody
                matterBodyOptions={{ isStatic: true, friction: 1 }}
                x="50%"
                y="95%"
              >
                <div
                  className="opacity-0 pointer-events-none"
                  style={{ width: 5000, height: 40 }}
                />
              </MatterBody>
            </Gravity>
          )}
        </div>
      </LiquidGlassCard>
    </section>
  );
}
