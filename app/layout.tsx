import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ANS Fresh Taste Restaurant & Cafe | Order online", description: "Browse the ANS Fresh Taste Restaurant & Cafe menu and build your order online." };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }