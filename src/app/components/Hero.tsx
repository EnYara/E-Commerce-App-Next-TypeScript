"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Discover the Best Products Online
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-100">
          Shop the latest trends in fashion, electronics, and more.
        </p>
        <a
          href="/products"
          className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition inline-block"
        >
          Shop Now
        </a>

        <div className="mt-10 flex justify-center">
          <Image
            src="/hero-product.png"
            alt="Featured"
            width={400}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
