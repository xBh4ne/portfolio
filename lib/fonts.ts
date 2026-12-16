import {
  Geist_Mono,
  Instrument_Sans,
  Instrument_Serif,
  Silkscreen,
} from "next/font/google";

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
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
  instrumentSerif.variable,
  geistMono.variable,
  silkscreen.variable,
].join(" ");
