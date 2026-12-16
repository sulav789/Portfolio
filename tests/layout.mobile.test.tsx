import { describe, it, expect, beforeAll, beforeEach, afterEach, vi, type Mock } from "vitest";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import gsap from "gsap";
import Page from "@/app/page";
import Footer from "@/components/footer";
import { BottomNav } from "@/components/BottomNav";
import { TooltipProvider } from "@/components/tooltip";

beforeAll(() => {
  global.innerWidth = 431;
  global.innerHeight = 932;
  window.dispatchEvent(new Event("resize"));
  document.documentElement.className = "h-full antialiased overflow-x-hidden";

  window.matchMedia = (query: string) => {
    const width = window.innerWidth;
    const matches =
      (query === "(min-width: 640px)" && width >= 640) ||
      (query === "(max-width: 639px)" && width < 640) ||
      (query === "(min-width: 1024px)" && width >= 1024) ||
      (query === "(max-width: 1023px)" && width < 1024) ||
      (query === "(min-width: 640px) and (max-width: 1023px)" &&
        width >= 640 &&
        width < 1024);
    return {
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  };
});

function TestWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col overflow-hidden">
      <TooltipProvider>
        <div className="flex-1 px-[3%] max-sm:px-0">{children}</div>
        <Footer />
        <div className="fixed inset-x-0 bottom-6 z-[9999] flex items-center justify-center gap-4">
          <BottomNav />
        </div>
      </TooltipProvider>
    </div>
  );
}

function renderPage() {
  return render(
    <TestWrapper>
      <Page />
    </TestWrapper>,
  );
}

describe("Layout on mobile (431x932)", () => {
  let toSpy: Mock;
  let timelineSpy: Mock;

  beforeEach(() => {
    toSpy = vi.spyOn(gsap, "to");
    timelineSpy = vi.spyOn(gsap, "timeline");
  });

  afterEach(() => {
    toSpy.mockRestore();
    timelineSpy.mockRestore();
  });

  it("hero section has top padding on mobile", () => {
    renderPage();
    const hero = document.getElementById("about")!;
    expect(hero).toBeInTheDocument();
    expect(hero.className).toContain("min-h-dvh");
    expect(hero.className).toContain("max-sm:pt-4");
    expect(hero.className).toContain("max-sm:pb-0");
  });

  it("hero title renders Sulav Thakur and is responsive on mobile", () => {
    renderPage();
    const h1 = document.querySelector("#about h1")!;
    expect(h1.textContent).toContain("SULAV");
    expect(h1.textContent).toContain("THAKUR");
    expect(h1.className).toContain("max-sm:w-full");
    expect(h1.className).toContain("max-sm:text-[12vw]");
    expect(h1.className).toContain("max-sm:text-center");
  });

  it("hero glass card is 92% width centered on mobile with no CV download or heatmap", () => {
    renderPage();
    const card = document.querySelector('[class*="glass-card-wrap"]')!;
    expect(card.className).toContain("max-sm:w-[92%]");
    expect(document.querySelector('a[download]')).toBeNull();
    expect(document.body.textContent).not.toContain("GitHub Activity");
    expect(document.body.textContent).toContain("@sulav789");
  });

  it("projects section displays all 5 projects with Restaurant POS featured first", () => {
    renderPage();
    const cards = document.querySelectorAll("#projects article");
    expect(cards.length).toBe(5);
    expect(cards[0].textContent).toContain("Restaurant POS");
    expect(cards[0].textContent).toContain("Featured");
    expect(cards[1].textContent).toContain("VESTRA");
    expect(cards[2].textContent).toContain("Smart Hair App");
    expect(cards[3].textContent).toContain("ExamGen");
    expect(cards[4].textContent).toContain("RestoPOS Web");
  });

  it("tools section removes DaVinci Resolve and includes Sulav's stack", () => {
    renderPage();
    const toolsText = document.getElementById("tools")!.textContent || "";
    expect(toolsText).not.toContain("DaVinci Resolve");
    expect(toolsText).toContain("Google Antigravity");
    expect(toolsText).toContain("CapCut");
    expect(toolsText).toContain("Android Studio");
    expect(toolsText).toContain("Electron");
  });

  it("contact footer includes functional form and Sulav's social links without LinkedIn", () => {
    renderPage();
    const contact = document.getElementById("contact")!;
    expect(contact.querySelector("form")).toBeInTheDocument();
    expect(contact.querySelector("#contact-name")).toBeInTheDocument();
    expect(contact.querySelector("#contact-email")).toBeInTheDocument();
    expect(contact.querySelector("#contact-subject")).toBeInTheDocument();
    expect(contact.querySelector("#contact-message")).toBeInTheDocument();

    const links = Array.from(contact.querySelectorAll("a")).map((a) => a.href);
    expect(links).toContain("mailto:sulavthakur83@gmail.com");
    expect(links).toContain("https://github.com/sulav789");
    expect(links).toContain("https://www.instagram.com/5u14v/");
    expect(links).toContain("https://x.com/sulavt47_");
    expect(links).toContain("https://wa.me/9779809359788");
    expect(contact.textContent).not.toContain("LinkedIn");
  });

  it("project card hover animations are disabled on mobile", () => {
    renderPage();
    expect(timelineSpy).not.toHaveBeenCalled();
  });

  it("hero glass card scroll animation fades out on scroll", () => {
    renderPage();
    const cardAnims = toSpy.mock.calls.filter(
      (call: unknown[]) =>
        (call[0] as Element | null)?.classList?.contains?.("glass-card-wrap") ||
        (call[0] as { className?: string } | null)?.className?.includes?.(
          "glass-card-wrap",
        ),
    );
    expect(cardAnims.length).toBe(1);
    const vars = cardAnims[0][1] as Record<string, unknown>;
    expect(vars.opacity).toBe(0);
    expect(vars.scrollTrigger).toBeDefined();
  });
});
