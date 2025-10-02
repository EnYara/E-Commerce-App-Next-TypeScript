"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyCodePage() {
  const [resetCode, setResetCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetCode }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid code");

      setMessage("✅ Code verified successfully!");
      setTimeout(() => router.push("/reset-password"), 2000);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Verify Code
        </h1>
        <form onSubmit={handleVerifyCode} className="space-y-4">
          <input
            type="text"
            placeholder="Enter verification code"
            value={resetCode}
            onChange={(e) => setResetCode(e.target.value)}
            required
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700"
          >
            {loading ? "Verifying..." : "Verify Code"}
          </button>
        </form>
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        {message && <p className="text-green-600 text-center mt-4">{message}</p>}
      </div>
    </div>
  );
}
