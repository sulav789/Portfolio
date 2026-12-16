import { describe, it, expect, beforeAll, beforeEach, afterEach, vi, type Mock } from "vitest";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import gsap from "gsap";
import Page from "@/app/page";
import Footer from "@/components/footer";
import { BottomNav } from "@/components/BottomNav";
import { TooltipProvider } from "@/components/tooltip";

beforeAll(() => {
  global.innerWidth = 1920;
  global.innerHeight = 1080;
  window.dispatchEvent(new Event("resize"));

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
        <div className="flex-1 px-[3%]">{children}</div>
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

describe("Layout on xlarge screens (1920x1080)", () => {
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

  it("hero section renders desktop layout with Sulav Thakur", () => {
    renderPage();
    const hero = document.getElementById("about")!;
    expect(hero.className).toContain("min-h-dvh");
    const h1 = hero.querySelector("h1")!;
    expect(h1.className).toContain("text-[7.5vw]");
    expect(h1.className).toContain("font-panchang-extrabold");
    expect(h1.textContent).toContain("SULAV");
    expect(h1.textContent).toContain("THAKUR");
  });

  it("projects section renders 5 cards with Restaurant POS featured across 2 columns", () => {
    renderPage();
    const cards = document.querySelectorAll("#projects article");
    expect(cards.length).toBe(5);
    const featuredWrapper = cards[0].closest("[class*='lg:col-span-2']");
    expect(featuredWrapper).not.toBeNull();
  });

  it("project card hover animations are active on desktop for all 5 cards", () => {
    renderPage();
    expect(timelineSpy).toHaveBeenCalledTimes(5);
  });

  it("tools section initializes 3 desktop physics buckets without DaVinci Resolve", () => {
    renderPage();
    const labels = document.querySelectorAll('[id^="bucket-label-"]');
    expect(labels.length).toBe(3);
    const toolsText = document.getElementById("tools")!.textContent || "";
    expect(toolsText).not.toContain("DaVinci Resolve");
    expect(toolsText).toContain("JavaScript");
    expect(toolsText).toContain("Google Antigravity");
    expect(toolsText).toContain("Adobe After Effects");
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
