// Runs before each Vercel build: applies this restaurant's settings to the master code.
import {readFileSync,writeFileSync,readdirSync,statSync} from "node:fs";
if(!process.env.VERCEL&&!process.env.BRAND_JSON)process.exit(0);
async function load(){
  if(process.env.BRAND_JSON)return JSON.parse(process.env.BRAND_JSON);
  const {SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:key}=process.env;
  const r=await fetch(url+"/rest/v1/ember_restaurant_settings?id=is.true&select=name,brand_top,brand_sub,accent,phone,location,hours",{headers:{apikey:key}});
  if(!r.ok)throw Error("brand: could not load settings "+r.status);
  const [row]=await r.json();if(!row)throw Error("brand: no settings row");return row;
}
const s=await load();
const clean=v=>String(v??"").replace(/'/g,"’").replace(/["`\\<>{}$]/g,"").trim();
const name=clean(s.name),top=clean(s.brand_top),sub=clean(s.brand_sub);
if(!name||!top)throw Error("brand: name and brand_top are required");
const accent=/^#[0-9a-f]{6}$/i.test(s.accent)?s.accent:"#E8A838";
const contact=[s.location,s.hours,s.phone].map(clean).filter(Boolean).join(" · ");
const short=(top+" "+sub).trim(),letter=top[0].toUpperCase();
const map={
  "ANS Fresh Taste Restaurant & Cafe":name,
  "ANS FRESH TASTE":short.toUpperCase(),
  "ANS Fresh Taste":short,
  "FRESH TASTE":sub.toUpperCase(),
  '<span className="mark">A</span>':'<span className="mark">'+letter+'</span>',
  "content:'A'":"content:'"+letter+"'",
  "Restaurant and cafe":contact,
  ".hero-links,.hero .eyebrow{display:none!important}":".hero-links{display:none!important}",
  "EMB-":"ORD-",
};
const esc=k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const re=new RegExp(Object.keys(map).map(esc).concat("\\bANS\\b(?=\\s*<)","#[Ee]8[Aa]838").join("|"),"g");
let changed=0;
for(const dir of ["app","public"])for(const f of readdirSync(dir,{recursive:true})){
  if(!/\.(tsx?|css|js|webmanifest)$/.test(f))continue;
  const path=dir+"/"+f;if(statSync(path).isDirectory())continue;
  const old=readFileSync(path,"utf8");
  const next=old.replace(re,m=>m in map?map[m]:m.startsWith("#")?accent:top);
  if(next!==old){writeFileSync(path,next);changed++;}
}
console.log("brand: applied "+name+" to "+changed+" files");
