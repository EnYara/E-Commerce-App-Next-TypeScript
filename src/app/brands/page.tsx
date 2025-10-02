"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

const BrandsPage = () => {
  const [brands, setBrands] = useState<Brand[]>([]);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
        const data = await res.json();
        setBrands(data.data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      }
    };

    fetchBrands();
  }, []);

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Brands</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col items-center"
          >

<Image
  src={brand.image}
  alt={brand.name}
  width={100}
  height={100}
  className="w-24 h-24 object-contain mb-3"
/>

            <h2 className="font-semibold">{brand.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BrandsPage;
