"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidGlassCard from "@/components/LiquidGlassCard";
import ProjectCard from "@/components/projectCard";
import Magnet from "@/components/magnet";
import { siteConfig, type ProjectConfig } from "@/lib/site-config";
import { fetchGitHubReposMap } from "@/lib/github";

interface EnrichedProject extends ProjectConfig {
  stars?: number;
}

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [projects, setProjects] = useState<EnrichedProject[]>([
    ...siteConfig.projects,
  ]);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadProjectData() {
      const [jsonOverrides, ghRepos] = await Promise.all([
        Promise.all(
          siteConfig.projects.map(async (proj) => {
            try {
              const res = await fetch(`/projects/${proj.slug}/project.json`);
              if (!res.ok) return proj;
              const json = (await res.json()) as Partial<ProjectConfig>;
              return { ...proj, ...json };
            } catch {
              return proj;
            }
          }),
        ),
        fetchGitHubReposMap(),
      ]);

      if (!active) return;

      const merged = jsonOverrides.map((proj) => {
        const gh = ghRepos[proj.repoName];
        return {
          ...proj,
          previewUrl: proj.previewUrl || gh?.homepage || undefined,
          stars: gh?.stars,
        };
      });

      setProjects(merged);
    }

    loadProjectData();
    return () => {
      active = false;
    };
  }, []);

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
              x: "24dvw",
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
            { fontSize: "1.5vw", x: "-0.5%" },
            {
              fontSize: "8vw",
              x: "20dvw",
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
            { fontSize: "1vw", x: "-3%" },
            {
              fontSize: "10vw",
              x: "11dvw",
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

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects"
      className="min-h-dvh p-5 max-sm:pt-[15vh] max-lg:pt-[15vh]"
    >
      <h2 ref={titleRef} className="font-panchang-bold text-center text-5xl">
        Projects
      </h2>

      <LiquidGlassCard className="mt-4">
        <div className="min-h-dvh p-5 grid grid-cols-12 py-[100px] max-sm:grid-cols-1 max-sm:py-6 max-sm:p-3 max-lg:grid-cols-1 max-lg:py-6 max-lg:p-3">
          <div className="text-2xl col-span-3 mt-20 ml-8 sticky top-40 h-fit max-sm:col-span-1 max-sm:static max-sm:text-lg max-sm:mb-6 max-sm:px-4 max-sm:mt-4 max-sm:ml-4 max-lg:col-span-1 max-lg:static max-lg:text-lg max-lg:mb-6 max-lg:px-4 max-lg:mt-4 max-lg:ml-4">
            <div className="text-left">
              <p className="font-clash-grotesk-regular leading-15">
                i build{" "}
                <span className="outline rounded-full m-2 inline-block leading-none px-4 py-3 rotate-3 hover:rotate-0 transition-all duration-200 ease-in-out">
                  Web &amp; Desktop
                </span>
                <br />
                <span className="outline rounded-full m-2 inline-block leading-none -rotate-2 px-4 py-3 hover:rotate-0 transition-all duration-200 ease-in-out">
                  Mobile Apps
                </span>
                <br />
                <span className="outline rounded-full m-2 inline-block leading-none px-4 py-3 transition-all hover:rotate-1 duration-200 ease-in-out">
                  Creative Tools
                </span>
                <br />
              </p>
              <p className="font-clash-grotesk-regular">
                and everything in <br />
                between.
              </p>
            </div>
          </div>

          <div className="col-span-9 grid grid-cols-2 gap-8 content-start p-4 max-sm:col-span-1 max-sm:grid-cols-1 max-sm:gap-4 max-sm:p-0 max-lg:col-span-1 max-lg:grid-cols-1 max-lg:gap-6 max-lg:p-4 max-lg:mx-auto">
            {projects.map((project) => (
              <Magnet
                key={project.slug}
                padding={10}
                magnetStrength={10}
                disabled={!isDesktop}
                wrapperClassName={project.featured ? "lg:col-span-2" : undefined}
              >
                <ProjectCard {...project} />
              </Magnet>
            ))}
            <div className="col-span-full flex justify-center mt-12">
              <a
                href={siteConfig.socials.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="font-clash-grotesk-semibold text-lg px-6 py-3 rounded-full outline outline-1 outline-black/20 dark:outline-white/20 hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 max-sm:text-sm max-sm:px-4 max-sm:py-2"
              >
                see more …
              </a>
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </section>
  );
}
