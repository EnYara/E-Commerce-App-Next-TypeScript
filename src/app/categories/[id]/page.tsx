"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
}

const CategoryDetailsPage = () => {
  const { id } = useParams();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `https://ecommerce.routemisr.com/api/v1/products?category=${id}`
        );
        const data = await res.json();
        setProducts(data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    if (id) fetchProducts();
  }, [id]);

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Category Products
      </h1>
      {products.length === 0 ? (
        <p className="text-center">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col items-center"
            >
              <div className="relative w-32 h-32 mb-3">
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  fill
                  className="object-contain"
                />
              </div>
              <h2 className="font-semibold text-center">{product.title}</h2>
              <p className="text-green-600 font-bold">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryDetailsPage;
