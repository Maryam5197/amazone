const Products: Product[] = [
  { id: 1, title: "Product 1", price: 10, description: "Description 1" },
  { id: 2, title: "Product 2", price: 20, description: "Description 2" },
  { id: 3, title: "Product 3", price: 30, description: "Description 3" },
];

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
}

export default function ProductPage({ params }: any) {
  const product = Products.find((p: Product) => p.id === Number(params.id));

  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <h1>{product.title}</h1>
      <p>Price: ${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}