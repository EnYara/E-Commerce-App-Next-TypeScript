"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useShop } from "@/context/ShopContext";
import { useWishlist } from "@/context/WishlistContext";
import { ShoppingCart, Heart } from "lucide-react";
import { Product } from "@/types";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const { addToCart, cart } = useShop();
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist();

  const inCart = cart.some((item) => item.id === Number(id));
  const inWishlist = wishlist.some((item) => item.id === Number(id));

  useEffect(() => {
    if (id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data: Product) => setProduct(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return <p className="text-center mt-20">Loading product details...</p>;
  }

  if (!product) {
    return <p className="text-center mt-20">Product not found.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="flex justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="object-contain rounded-lg shadow"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold mb-4 text-gray-200">
          {product.title}
        </h1>
        <p className="text-blue-600 text-2xl font-semibold mb-4">
          ${product.price}
        </p>
        <p className="text-white mb-8">{product.description}</p>

        <div className="flex gap-4">
          <button
            onClick={() => addToCart(product)}
            disabled={inCart}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg ${
              inCart
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            <ShoppingCart size={20} />
            {inCart ? "In Cart" : "Add to Cart"}
          </button>

          <button
            onClick={() =>
              inWishlist
                ? removeFromWishlist(product.id)
                : addToWishlist(product)
            }
            className={`flex items-center gap-2 px-5 py-3 rounded-lg ${
              inWishlist
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <Heart size={20} fill={inWishlist ? "white" : "none"} />
            {inWishlist ? "Remove" : "Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
