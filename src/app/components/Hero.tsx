"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center py-20 px-6">
        <div className="text-center md:text-left">
          <span className="inline-block bg-yellow-300 text-blue-900 font-semibold px-4 py-1 rounded-full text-sm mb-4">
            🔥 Hot Deal – Up to 50% Off
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Upgrade Your <span className="text-blue-600">Style</span> &{" "}
            <span className="text-indigo-600">Tech</span>
          </h1>

          <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-md">
            Discover the latest collections in fashion, electronics & lifestyle
            with exclusive offers just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/products"
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Browse Categories
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-md">
            <Image
              src="/hero-product.png"
              alt="Featured Product"
              width={500}
              height={500}
              className="rounded-2xl shadow-lg object-contain"
            />
            <div className="absolute top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full shadow">
              Best Seller
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
