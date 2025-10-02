"use client";

import { useEffect, useState } from "react";
import HeroSection from "./components/Hero";
import ProductCard from "./components/ProductCard";

interface ApiProduct {
  _id: number;
  title: string;
  price: number;
  imageCover: string;
}

export default function HomePage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/products");
        const data = await res.json();
        setProducts(data.data.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <HeroSection />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-gray-800 text-center">
            Featured Products
          </h2>

          {loading ? (
            <p className="text-center text-gray-500">Loading Products ...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((p) => (
                <ProductCard
                  key={p._id}
                  product={{
                    id: p._id,
                    title: p.title,
                    price: p.price,
                    image: p.imageCover,
                  }}
                  mode="shop"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
