import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Products</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}