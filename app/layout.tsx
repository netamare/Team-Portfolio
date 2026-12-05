import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AderaTech® — Ideas into digital innovation", description: "AderaTech is an independent creative technology team designing and building thoughtful digital experiences.", applicationName: "AderaTech", openGraph: { title: "AderaTech® — Ideas into digital innovation", description: "A small creative technology team with a wide perspective.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
