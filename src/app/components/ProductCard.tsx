"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/types";
import { ShoppingCart, Heart } from "lucide-react";

type ProductCardProps = {
  product: Product & { quantity?: number }; 
  mode?: "shop" | "cart" | "wishlist" | "featured";
};

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  mode = "shop",
}) => {
  const { addToCart, updateQuantity, cart } = useShop();
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist();

  const inWishlist = wishlist.some((item) => item.id === product.id);
  const inCart = cart.some((item) => item.id === product.id);

  return (
    <div className="bg-white border rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col justify-between h-full">
  <Link
    href={`/product/${product.id}`}
    className="flex flex-col items-center flex-grow"
  >
    <div className="w-full h-40 flex items-center justify-center mb-3">
      <Image
        src={product.image}
        alt={product.title}
        width={150}
        height={150}
        className="object-contain max-h-full"
      />
    </div>
    <h2 className="font-semibold text-gray-800 text-sm text-center line-clamp-2">
      {product.title}
    </h2>
    <p className="text-blue-600 font-bold mt-2">${product.price}</p>
  </Link>

  {mode === "cart" ? (
    <div className="flex items-center justify-between mt-4">
      <button
        onClick={() => updateQuantity(product.id, (product.quantity || 1) - 1)}
        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
      >
        –
      </button>

      <span className="font-semibold">{product.quantity}</span>

      <button
        onClick={() => updateQuantity(product.id, (product.quantity || 1) + 1)}
        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
      >
        +
      </button>
    </div>
  ) : (
    <div className="flex justify-between mt-4">
      <button
        onClick={() => addToCart(product)}
        disabled={inCart}
        className={`flex items-center justify-center w-10 h-10 rounded-lg ${
          inCart
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        <ShoppingCart size={18} />
      </button>

      <button
        onClick={() =>
          inWishlist
            ? removeFromWishlist(product.id)
            : addToWishlist(product)
        }
        className={`w-10 h-10 flex items-center justify-center rounded-lg ${
          inWishlist
            ? "bg-red-500 text-white hover:bg-red-600"
            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
        }`}
      >
        <Heart size={18} fill={inWishlist ? "white" : "none"} />
      </button>
    </div>
  )}
</div>

  );
};

export default ProductCard;
