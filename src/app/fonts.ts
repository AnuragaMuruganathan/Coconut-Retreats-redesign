import localFont from "next/font/local";

// Original typefaces from the Canva site (see README for licensing note).
export const catchyMager = localFont({
  src: "../fonts/CatchyMager-Regular.woff2",
  variable: "--font-catchy",
  weight: "400",
  display: "swap",
});

export const cocoGothic = localFont({
  src: [
    { path: "../fonts/CocoGothic-Regular.woff2", weight: "400" },
    { path: "../fonts/CocoGothic-Bold.woff2", weight: "700" },
  ],
  variable: "--font-coco",
  display: "swap",
});


export const gistesy = localFont({
  src: "../fonts/Gistesy-Regular.woff2",
  variable: "--font-gistesy",
  weight: "400",
  display: "swap",
  preload: false,
});
