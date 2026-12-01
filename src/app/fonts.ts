import { Cinzel, Inter } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cinzel",
});

const inter = Inter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-inter",
});

/** Classes that declare the font variables used by the theme. */
export const fontVariables = `${cinzel.variable} ${inter.variable}`;
