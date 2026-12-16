import { describe, it, expect, beforeAll, beforeEach, afterEach, vi, type Mock } from "vitest";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import gsap from "gsap";
import Page from "@/app/page";
import Footer from "@/components/footer";
import { BottomNav } from "@/components/BottomNav";
import { TooltipProvider } from "@/components/tooltip";

beforeAll(() => {
  global.innerWidth = 768;
  global.innerHeight = 1024;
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
        <div className="flex-1 px-[3%] max-sm:px-0 max-lg:px-0">
          {children}
        </div>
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

describe("Layout on tablet (768x1024)", () => {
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

  it("hero section has top padding on tablet and displays Sulav's info", () => {
    renderPage();
    const hero = document.getElementById("about")!;
    expect(hero).toBeInTheDocument();
    expect(hero.className).toContain("max-lg:pt-4");
    expect(hero.textContent).toContain("Developer & Creative Technologist");
    expect(hero.textContent).toContain("Kathmandu, Nepal");
    expect(hero.textContent).toContain("Grade 12 Science student");
  });

  it("projects section stacks single column on tablet with all 5 cards", () => {
    renderPage();
    const grid = document.querySelector("#projects [class*='col-span-9']")!;
    expect(grid.className).toContain("max-lg:grid-cols-1");
    expect(document.querySelectorAll("#projects article").length).toBe(5);
  });

  it("tools section renders 3 bucket cards on tablet", () => {
    renderPage();
    const buckets = document.querySelectorAll("#tools .bucket-card");
    expect(buckets.length).toBe(3);
  });

  it("bottom nav renders 4 section buttons plus theme toggle without CV button", () => {
    renderPage();
    const navButtons = document.querySelectorAll("nav button");
    expect(navButtons.length).toBe(5);
    expect(document.querySelector('a[download]')).toBeNull();
  });

  it("project card hover animations are disabled on tablet", () => {
    renderPage();
    expect(timelineSpy).not.toHaveBeenCalled();
  });
});
