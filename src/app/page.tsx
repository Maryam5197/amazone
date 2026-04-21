import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <div className="bg-gray-100 p-10 rounded-xl text-center mb-8">
        <h1 className="text-3xl font-bold">Welcome to MyShop 🛒</h1>
        <p className="text-gray-600 mt-2">
          Best products at best prices
        </p>
      </div>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}