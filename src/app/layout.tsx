import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/site-shared";

export const metadata: Metadata = {
  title: "KSJID: kotak setor jelantah bersensor untuk bank sampah",
  description:
    "KSJID menguji setiap ±1 L minyak jelantah dengan sensor dielektrik, warna, suhu dan berat, memilahnya ke tangki A, B atau tolak, dan mencatat setorannya di blockchain.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "KSJID: kotak setor jelantah bersensor",
    description: "Prototipe PKM-KC 2027 dari Fakultas Teknik Universitas Negeri Malang: uji mutu jelantah sebelum dibayar.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f7f9fa",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* type: product (hardware) · site-kind tech
   pages: / (hero + statement), /modul/ (the 3D explorer, the only WebGL), /cara-kerja/, /teknis/ (split for load time)
   deal: hero photo-layout holding the exterior render (product hero re-dealt: the kiosk stands 600 x 1260, so its widest
         view cannot span 80% of a 1280 stage), nav nav-mega, close close-type, footer footer-columns, rhythm dark-band (#urai),
         buttons solid, mark wordmark, ground sky, palette cool-white-slate, type mona
   moments: liquid-type (#uji-cepat statement), giant-type-pass (#tolak statement) */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-type="product" data-radius="soft" data-ground="sky" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="tech" />
        <meta name="page-type" content="product" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,400..600&family=Geist+Mono:wght@400..500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <style>{`
:root {
  --p-bg: #f7f9fa; --p-surface: #ecf0f2; --p-ink: #1f3038; --p-muted: #5d6b72;
  --p-accent: #0d7480; --p-accent-ink: #ffffff; --p-action: #0d7480; --p-action-ink: #ffffff;
  --p-inv-bg: #1f3038; --p-inv-surface: #2c3c44; --p-inv-ink: #f7f9fa; --p-inv-muted: #9ea7ab;
  --p-inv-accent: #f7f9fa; --p-inv-accent-ink: #1f3038; --p-inv-action: #f7f9fa; --p-inv-action-ink: #1f3038;
  --font-display: "Mona Sans", system-ui, sans-serif;
  --font-text: "Mona Sans", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --display-stretch: 104%;
  --ly-scale: 0.96;
}`}</style>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <script src="/assets/backgrounds/backgrounds.js" />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/diagrams/mount.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
