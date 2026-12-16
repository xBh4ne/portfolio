import { Geist_Mono, Instrument_Sans, Silkscreen } from "next/font/google";

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

export const fontVariables = [
  instrumentSans.variable,
  geistMono.variable,
  silkscreen.variable,
].join(" ");
