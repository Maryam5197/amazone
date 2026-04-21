"use client";
import { products } from "@/data/products";
import { Product } from "@/types/product";
import Link from "next/link";
<button onClick={() => addToCart(products)} className="btn">
  Add to Cart
</button>

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded"
      />

      <h2 className="font-bold mt-2">{product.name}</h2>
      <p className="text-gray-300 text-sm">{product.description}</p>

      <div className="flex justify-between items-center mt-2">
        <span className="font-bold">${product.price}</span>
        <Link
          href={`/products/${product.id}`}
          className="bg-black text-white px-3 py-1 rounded"
        >
          View
        </Link>
      </div>
    </div>
  );
}

function addToCart(products: { id: string; name: string; price: number; image: string; description: string; }[]): void {
  throw new Error("Function not implemented.");
}
