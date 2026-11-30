import localFont from "next/font/local";

// Fonts are stored in the repo (src/fonts) instead of being downloaded from
// Google Fonts at build time, so a Google hiccup can never fail a deploy.
// Same fonts and weights as before: Fraunces 500–800 and Poppins 400–700.
export const baloo = localFont({ src: "../../fonts/fraunces-var.woff2", weight: "500 800", variable: "--font-baloo" });
export const poppins = localFont({
  src: [
    { path: "../../fonts/poppins-400.woff2", weight: "400" },
    { path: "../../fonts/poppins-500.woff2", weight: "500" },
    { path: "../../fonts/poppins-600.woff2", weight: "600" },
    { path: "../../fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
});
