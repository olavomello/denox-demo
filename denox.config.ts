/**
 * DenoX project configuration.
 *
 * Every option is optional: omitted values fall back to production-ready
 * defaults (see src/config/define_config.ts). Features are enabled by
 * default and can be disabled explicitly, e.g. `seo: { sitemap: false }`.
 */

import { defineConfig } from "./src/config/define_config.ts";

export default defineConfig({
  app: {
    name: "Shop",
    shortName: "Shop",
    description: "A modern, fast and lightweight web framework powered by Deno.",
    url: "https://denox.olavomello.deno.net",
    locale: "en",
    themeColor: "#7200be",
    backgroundColor: "#ffffff",
    author: "Olavo Mello",
    keywords: ["deno", "framework", "hono", "typescript", "mvc", "full stack"],
    image: "/images/denox-cover.png",
  },
  ui: {
    brand: {
      label: "",
      href: "/",
      logo: "/images/logo.png",
    },
    nav: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Donate", href: "/donate" },
      { label: "Docs", href: "/docs/api-reference" },
    ],
    footer: {
      text: "",
      label: "DenoX Shop Demo",
      href: "https://denox.olavomello.deno.net",
    },
  },   
  seo: {
    enabled: true,
    sitemap: true,
    robots: true,
    canonical: true,
    openGraph: true,
    twitterCards: true,
    jsonLd: true,
  },
  payments: {
    provider: "none", // "stripe" or "paypal"
    currency: "usd", // "brl" etc. (see https://stripe.com/docs/currencies)
    successPath: "/",
    cancelPath: "/",
  },
  pwa: {
    enabled: true,
  },
  performance: {
    preloadFonts: true,
    preloadCss: true,
    lazyImages: true,
  },
  security: {
    headers: true,
  },
});
