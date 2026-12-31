import Home from "./home-client";
type MenuItem={id:number,name:string,category:string,price:number,description:string,image:string,sold_out:boolean};
export const dynamic="force-dynamic";
export default async function Page(){
 let items:MenuItem[]=[];
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY;
 if(url&&key){try{
 const response=await fetch(url+"/rest/v1/ember_menu?select=id,name,category,price,description,image,sold_out&order=sort_order.asc",{headers:{apikey:key},cache:"no-store",signal:AbortSignal.timeout(1800)});
 if(response.ok){const data=await response.json();if(Array.isArray(data))items=data.filter(i=>i&&typeof i.name==="string").map(i=>({...i,price:Number(i.price)||0,image:typeof i.image==="string"?i.image:""}));}
 }catch{}}
 return <Home initialItems={items}/>;
}
