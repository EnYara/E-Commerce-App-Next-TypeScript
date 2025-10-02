"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-green-50 via-white to-green-100 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md text-center">
        <CheckCircle className="text-green-600 w-20 h-20 mx-auto mb-6" />

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase 🎉 Your order has been successfully placed
          and will be processed soon.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
