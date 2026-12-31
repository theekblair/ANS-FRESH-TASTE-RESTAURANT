import { NextResponse } from "next/server";
export const revalidate = 30;
export async function GET() {
 const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key) return NextResponse.json({error:"Menu unavailable"},{status:503});
 try {
  const r=await fetch(url+"/rest/v1/ember_menu?select=id,name,category,price,description,image,sold_out&order=sort_order.asc",{headers:{apikey:key},next:{revalidate:30}});
  if(!r.ok) throw new Error("Menu unavailable");
  return NextResponse.json(await r.json(),{headers:{"Cache-Control":"public, s-maxage=30, stale-while-revalidate=60"}});
 } catch { return NextResponse.json({error:"Menu unavailable"},{status:503}); }
}
