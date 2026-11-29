import { Fraunces, Inter, Prata } from "next/font/google";

// Redesign 2026: headings in Prata, body text in Inter.
// The variable names stay --font-baloo / --font-poppins so every existing
// stylesheet picks up the new fonts without further changes.
export const baloo = Prata({ subsets: ["latin"], weight: ["400"], variable: "--font-baloo", display: "swap" });
export const poppins = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

// The "Fuzzy Berry" logotype never changes: Fraunces 800, rotated -2deg.
export const logoFont = Fraunces({ subsets: ["latin"], weight: ["800"], variable: "--font-logo", display: "swap" });
