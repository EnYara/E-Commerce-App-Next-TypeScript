"use client";

import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "../components/ProductCard"; 
import { Product } from "@/types";

type ProductCard = {
  product: Product;
  mode?: "shop" | "cart" | "wishlist"; 
};

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return <p className="text-center mt-10">Your wishlist is empty ❤️</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {wishlist.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
