import type { Metadata, Viewport } from "next";
export const metadata:Metadata={title:"ANS Fresh Taste Restaurant & Cafe Staff",manifest:"/kitchen/app.webmanifest",appleWebApp:{capable:true,title:"ANS Fresh Taste Restaurant & Cafe"}};
export const viewport:Viewport={themeColor:"#201510"};
export default function KitchenLayout({children}:{children:React.ReactNode}){return children;}
