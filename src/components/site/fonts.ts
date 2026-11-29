import localFont from "next/font/local";

// Fonts are stored in the repo (src/fonts) instead of being downloaded from
// Google Fonts at build time, so a Google hiccup can never fail a deploy.

// Redesign 2026: headings in Prata, body text in Inter.
// The variable names stay --font-baloo / --font-poppins so every existing
// stylesheet picks up the new fonts without further changes.
export const baloo = localFont({ src: "../../fonts/prata-400.woff2", weight: "400", variable: "--font-baloo", display: "swap" });
export const poppins = localFont({ src: "../../fonts/inter-var.woff2", weight: "400 700", variable: "--font-poppins", display: "swap" });

// The "Fuzzy Berry" logotype never changes: Fraunces 800, rotated -2deg.
export const logoFont = localFont({ src: "../../fonts/fraunces-800.woff2", weight: "800", variable: "--font-logo", display: "swap" });
