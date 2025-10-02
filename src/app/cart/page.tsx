"use client";

import { useShop } from "@/context/ShopContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useShop();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-gray-200">
      <h1 className="text-3xl font-bold mb-8 text-gray-200">Your Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-6 items-center gap-4 border-b pb-4"
          >
            <div className="col-span-1 flex justify-center">
              <Image
                src={item.image}
                alt={item.title}
                width={80}
                height={80}
                className="object-contain rounded-lg"
              />
            </div>

            <div className="col-span-2">
              <h2 className="font-semibold text-gray-200 line-clamp-1">
                {item.title}
              </h2>
              <p className="text-blue-400 font-bold">${item.price}</p>
            </div>

            <div className="col-span-1 flex items-center justify-center gap-2">
              <button
                onClick={() =>
                  item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)
                }
                className="w-8 h-8 flex items-center justify-center text-black bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                –
              </button>
              <span className="w-8 text-center font-semibold">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center text-black bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                +
              </button>
            </div>

            

            <div className="col-span-1 flex justify-center">
              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t pt-6 text-right">
        <h2 className="text-xl font-semibold">
          Total: <span className="text-blue-400">${total.toFixed(2)}</span>
        </h2>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={clearCart}
            className="px-6 py-2 bg-gray-500 rounded-lg hover:bg-gray-400"
          >
            Clear Cart
          </button>
          <Link
            href="/checkout"
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
