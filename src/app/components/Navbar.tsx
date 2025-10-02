"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <nav className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold">
        MyShop
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>

        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded bg-gray-200 text-black dark:bg-gray-700 dark:text-white"
        >
          {dark ? "🌙" : "☀️"}
        </button>

        {user ? (
          <>
            <span className="text-sm">Hi, {user.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
