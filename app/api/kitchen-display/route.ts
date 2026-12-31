import {NextResponse} from "next/server";
export const dynamic="force-dynamic";
export async function GET(){
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return NextResponse.json({error:"Display unavailable"},{status:503});
 try{
 const r=await fetch(url+"/rest/v1/rpc/kitchen_display_orders",{method:"POST",headers:{apikey:key,"Content-Type":"application/json"},body:"{}",cache:"no-store"});
 if(!r.ok)throw Error();
 return NextResponse.json(await r.json(),{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Display unavailable"},{status:503});}
}
