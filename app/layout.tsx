import type { Metadata } from "next";
import "./globals.css";
import "./theme.css";
import "./basket.css";
import "./screens.css";
import "./dinein.css";
export const metadata: Metadata = { title: "ANS Fresh Taste Restaurant & Cafe | Order online", manifest: "/app.webmanifest", description: "Browse the ANS Fresh Taste Restaurant & Cafe menu and build your order online." };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap" /></head><body>{children}</body></html> }
