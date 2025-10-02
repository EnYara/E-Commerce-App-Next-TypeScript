"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Order = {
  id: string;
  createdAt: string;
  totalPrice: number;
  items: { id:number; title:string; price:number; quantity:number }[];
  status: string;
};

export default function OrdersPage(){
  const [orders, setOrders] = useState<Order[]|null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    // if you have user token use it in headers
    fetch("https://ecommerce.routemisr.com/api/v1/orders", {
      headers: { "Content-Type": "application/json" }
    }).then(r => r.json())
      .then(data => {
        // adapt shape if needed
        setOrders(data.data || []);
      })
      .catch(()=> setOrders([]))
      .finally(()=> setLoading(false));
  },[]);

  if(loading) return <p className="p-6 text-center">Loading orders...</p>;
  if(!orders || orders.length===0) return <p className="p-6 text-center">No orders yet. <Link href="/products" className="text-blue-600">Shop now</Link></p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Orders</h1>
      <div className="space-y-4">
        {orders.map(o => (
          <div key={o.id} className="border rounded p-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">Order #{o.id}</div>
                <div className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">${o.totalPrice.toFixed(2)}</div>
                <div className="text-sm">{o.status}</div>
              </div>
            </div>

            <div className="mt-3">
              {o.items.map(it => (
                <div key={it.id} className="flex justify-between text-sm">
                  <div>{it.title} x {it.quantity}</div>
                  <div>${(it.price * it.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
