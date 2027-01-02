// Runs before each Vercel build: applies client.config.json to the master code.
import {readFileSync,writeFileSync,readdirSync,statSync,existsSync,appendFileSync} from "node:fs";
if(!process.env.VERCEL&&!process.env.BRAND_JSON)process.exit(0);
const s=JSON.parse(process.env.BRAND_JSON||readFileSync("client.config.json","utf8"));
const clean=v=>String(v??"").replace(/'/g,"’").replace(/["`\\<>{}$]/g,"").trim();
const name=clean(s.name),top=clean(s.brand_top),sub=clean(s.brand_sub);
if(!name||!top)throw Error("brand: name and brand_top are required");
const accent=/^#[0-9a-f]{6}$/i.test(s.accent)?s.accent:"#E8A838";
const contact=[s.location,s.hours,s.phone].map(clean).filter(Boolean).join(" · ");
const short=(top+" "+sub).trim(),letter=top[0].toUpperCase();
const code=v=>String(v??"").replace(/[^A-Za-z0-9*#-]/g,"");
const map={
  ...(s.words||{}),
  ...(code(s.mtn_code)&&{"DEMO-MTN-001":code(s.mtn_code)}),
  ...(code(s.airtel_code)&&{"DEMO-AIRTEL-002":code(s.airtel_code)}),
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
if(existsSync("public/logo.png"))appendFileSync("app/theme.css",".mark,.track-mark{background:url(/logo.png) center/cover!important;color:transparent!important;font-size:0!important}.track-mark::after{content:none!important}\n");
console.log("brand: applied "+name+" to "+changed+" files");
