"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";


interface Brand {
  _id: string;
  name: string;
  image: string;
}

const BrandDetailsPage = () => {
  const { id } = useParams();
  const [brand, setBrand] = useState<Brand | null>(null);

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
        const data = await res.json();
        setBrand(data.data);
      } catch (error) {
        console.error("Error fetching brand details:", error);
      }
    };

    if (id) fetchBrand();
  }, [id]);

  if (!brand) {
    return <p className="text-center py-10">Loading brand details...</p>;
  }

  return (
    <div className="container mx-auto px-6 py-10 text-center">
     <Image
  src={brand.image}
  alt={brand.name}
  width={100}
  height={100}
  className="w-24 h-24 object-contain mb-3"
/>
      <h1 className="text-3xl font-bold">{brand.name}</h1>
      <p className="text-gray-600 mt-4">Explore products from {brand.name}.</p>
    </div>
  );
};

export default BrandDetailsPage;
