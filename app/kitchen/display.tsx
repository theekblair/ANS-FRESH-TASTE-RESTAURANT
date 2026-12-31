"use client";
import {useEffect,useState} from "react";
type Order={order_number:string;status:string;items:{name:string;qty:number}[]};
export default function KitchenDisplay(){
 const [orders,setOrders]=useState<Order[]>([]),[state,setState]=useState("loading");
 useEffect(()=>{let active=true;let running=false;
 const load=async()=>{if(running)return;running=true;try{const r=await fetch("/api/kitchen-display",{cache:"no-store"});if(!r.ok)throw Error();const data=await r.json();if(!Array.isArray(data))throw Error();if(active){setOrders(data);setState("ready");}}catch{if(active)setState("error");}finally{running=false;}};
 void load();const timer=setInterval(load,10000);return()=>{active=false;clearInterval(timer);};},[]);
 return <section className="kitchen-settings"><h2>Live kitchen display</h2><p>Read-only · Updates automatically</p>
 {state==="loading"?<p>Loading orders…</p>:state==="error"?<p role="alert">Unable to load orders. Retrying automatically.</p>:orders.length===0?<p>No active confirmed orders.</p>:orders.map(o=><article className="kitchen-card" key={o.order_number}><h3>{o.order_number} · {o.status}</h3><ul>{o.items.map((i,n)=><li key={n}>{i.qty} × {i.name}</li>)}</ul></article>)}</section>;
}
