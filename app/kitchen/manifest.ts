import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
 return {name:"ANS Fresh Taste Restaurant & Cafe Staff",short_name:"ANS Fresh Taste Restaurant & Cafe",start_url:"/kitchen",scope:"/kitchen",display:"standalone",background_color:"#201510",theme_color:"#201510",icons:[{src:"/kitchen/icon?size=192",sizes:"192x192",type:"image/png"},{src:"/kitchen/icon?size=512",sizes:"512x512",type:"image/png"}]};
}