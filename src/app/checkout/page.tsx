"use client";

import { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage(){
  const { cart, clearCart } = useShop();
  const [method, setMethod] = useState<"card" | "cash" | "online">("card");
  const [processing, setProcessing] = useState(false);
  const router = useRouter();
  const total = cart.reduce((s,i)=> s + i.price * i.quantity, 0);

  const handleConfirm = async ()=>{
    if(method === "online"){
      setProcessing(true);
      await new Promise(r=> setTimeout(r, 1500));
      clearCart();
      router.push("/success");
    } else if(method === "cash"){
      clearCart();
      router.push("/success");
    } else {
      setProcessing(true);
      await new Promise(r=> setTimeout(r, 1200));
      clearCart();
      router.push("/success");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <div className="mb-4">Total: <span className="font-bold">${total.toFixed(2)}</span></div>

      <div className="space-y-3">
        <label className={`block p-3 border rounded ${method==="online" ? "bg-blue-50" : ""}`}>
          <input type="radio" name="payment" value="online" checked={method==="online"} onChange={()=> setMethod("online")} />
          <span className="ml-2">Pay Online (Card)</span>
        </label>

        <label className={`block p-3 border rounded ${method==="card" ? "bg-blue-50" : ""}`}>
          <input type="radio" name="payment" value="card" checked={method==="card"} onChange={()=> setMethod("card")} />
          <span className="ml-2">Pay with Card (Mock)</span>
        </label>

        <label className={`block p-3 border rounded ${method==="cash" ? "bg-blue-50" : ""}`}>
          <input type="radio" name="payment" value="cash" checked={method==="cash"} onChange={()=> setMethod("cash")} />
          <span className="ml-2">Cash on Delivery</span>
        </label>
      </div>

      <button onClick={handleConfirm} disabled={processing} className="mt-6 bg-green-600 text-white px-4 py-2 rounded">
        {processing ? "Processing..." : "Confirm Payment"}
      </button>
    </div>
  );
}
