"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { User, FolderKanban, Wrench, Mail, Moon, Sun } from "lucide-react";
import GlassSurface from "@/components/GlassSurface";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/tooltip";

const navItems = [
  { label: "About", icon: "about" },
  { label: "Projects", icon: "projects" },
  { label: "Tools", icon: "tools" },
  { label: "Contact", icon: "contact" },
];

const icons: Record<string, React.ReactNode> = {
  about: <User size={24} aria-hidden="true" />,
  projects: <FolderKanban size={24} aria-hidden="true" />,
  tools: <Wrench size={24} aria-hidden="true" />,
  contact: <Mail size={24} aria-hidden="true" />,
  dark: <Moon size={24} aria-hidden="true" />,
  light: <Sun size={24} aria-hidden="true" />,
};

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function BottomNav() {
  const [activeItem, setActiveItem] = useState("about");
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const sectionIds = navItems.map((i) => i.label.toLowerCase());
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          ratios.set(e.target.id, e.intersectionRatio);
        }
        let bestId = "";
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveItem(bestId);
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleDark = useCallback(() => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
  }, [isDark]);

  return (
    <nav
      aria-label="Primary"
      className="flex justify-center overflow-hidden max-w-full"
    >
      <div className="overflow-hidden">
        <GlassSurface
          width="auto"
          height="auto"
          borderRadius={999}
          backgroundOpacity={0}
          saturation={1.8}
          className="px-3 py-2 max-sm:px-1.5 max-sm:py-1 max-lg:px-4 max-lg:py-2.5 max-w-full"
          style={{ minHeight: "44px" }}
        >
          <div className="flex items-center gap-2 max-sm:gap-1 max-lg:gap-3">
            {navItems.map(({ label, icon }) => {
              const id = label.toLowerCase();
              const isActive = activeItem === id;
              return (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Jump to ${label}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        setActiveItem(id);
                        scrollToSection(id);
                      }}
                      className={`rounded-lg p-1.5 max-lg:p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center transition-colors ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                      }`}
                    >
                      {icons[icon as keyof typeof icons]}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>{label}</TooltipContent>
                </Tooltip>
              );
            })}
            <div className="mx-1 h-4 w-px bg-neutral-300/50 dark:bg-neutral-600/50 max-lg:h-5" />

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={toggleDark}
                  aria-pressed={isDark}
                  className="rounded-lg p-1.5 max-lg:p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? icons.light : icons.dark}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                {isDark ? "Light mode" : "Dark mode"}
              </TooltipContent>
            </Tooltip>
          </div>
        </GlassSurface>
      </div>
    </nav>
  );
}
