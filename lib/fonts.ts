import { Doto, Geist_Mono, Instrument_Sans } from "next/font/google";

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

export const doto = Doto({
  subsets: ["latin"],
  weight: "variable",
  axes: ["ROND"],
  variable: "--font-doto",
  display: "swap",
});

export const fontVariables = [
  instrumentSans.variable,
  geistMono.variable,
  doto.variable,
].join(" ");
