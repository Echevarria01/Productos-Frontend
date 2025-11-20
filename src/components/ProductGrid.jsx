// src/components/ProductGrid.jsx
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (products.length === 0)
    return <p className="text-center mt-5 fs-4 text-muted">No hay productos</p>;

  return (
    <div className="container mt-4">
      <div className="row">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
