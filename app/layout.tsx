import type { Metadata } from "next";
import {
  exposeRegular,
  exposeBold,
  exposeBlack,
  clashGroteskRegular,
  clashGroteskSemibold,
  clashGroteskBold,
  panchangRegular,
  panchangBold,
  panchangExtrabold,
} from "./fonts";
import { BottomNav } from "@/components/BottomNav";
import LenisProvider from "@/components/lenis-provider";
import Footer from "@/components/footer";
import CustomCursor from "@/components/CustomCursor";
import { TooltipProvider } from "@/components/tooltip";
import { InlineScript } from "@/components/inline-script";
import Preloader from "@/components/preloader";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sulav-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.socials.github }],
  creator: siteConfig.name,
  icons: [{ rel: "icon", url: "/icon.svg", type: "image/svg+xml" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-preview.svg",
        width: 1200,
        height: 630,
        alt: siteConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    creator: "@sulavt47_",
    images: ["/og-preview.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${exposeRegular.variable} ${exposeBold.variable} ${exposeBlack.variable} ${clashGroteskRegular.variable} ${clashGroteskSemibold.variable} ${clashGroteskBold.variable} ${panchangRegular.variable} ${panchangBold.variable} ${panchangExtrabold.variable} h-full antialiased overflow-x-hidden overflow-y-scroll`}
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <InlineScript
          html={`(function(){try{var mq=window.matchMedia('(prefers-color-scheme: dark)');if(mq.matches){document.documentElement.classList.add('dark')}mq.addEventListener('change',function(e){document.documentElement.classList.toggle('dark',e.matches)})}catch(e){}})()`}
        />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[10001] rounded-full bg-black text-white dark:bg-white dark:text-black px-4 py-2 font-clash-grotesk-semibold text-sm shadow-lg"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <Preloader />
        <video
          aria-hidden="true"
          className="fixed inset-0 w-full h-full object-cover -z-10 pointer-events-none max-sm:!inset-x-0 max-sm:!top-1/2 max-sm:!-translate-y-1/2 max-sm:!h-[70vh] max-lg:!inset-x-0 max-lg:!top-1/2 max-lg:!-translate-y-1/2 max-lg:!h-[70vh] dark:block hidden motion-reduce:hidden"
          loop
          autoPlay
          muted
          playsInline
        >
          <source src="/background-dark.mp4" type="video/mp4" />
          <source src="/background-dark.webm" type="video/webm" />
        </video>
        <video
          aria-hidden="true"
          className="fixed inset-0 w-full h-full object-cover -z-10 pointer-events-none max-sm:!inset-x-0 max-sm:!top-1/2 max-sm:!-translate-y-1/2 max-sm:!h-[70vh] max-lg:!inset-x-0 max-lg:!top-1/2 max-lg:!-translate-y-1/2 max-lg:!h-[70vh] block dark:hidden motion-reduce:hidden"
          loop
          autoPlay
          muted
          playsInline
        >
          <source src="/background-light.mp4" type="video/mp4" />
          <source src="/background-light.webm" type="video/webm" />
        </video>
        <LenisProvider>
          <div className="flex-1 px-[3%] max-sm:px-0 max-lg:px-0">
            {children}
          </div>
          <Footer />
        </LenisProvider>
        <div className="fixed inset-x-0 bottom-6 z-[1200] flex items-center justify-center gap-4 px-4 max-sm:bottom-2 max-sm:gap-2 max-lg:bottom-2 max-lg:gap-3">
          <TooltipProvider delayDuration={0}>
            <BottomNav />
          </TooltipProvider>
        </div>
      </body>
    </html>
  );
}
