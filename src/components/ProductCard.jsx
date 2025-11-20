// src/components/ProductCard.jsx
export default function ProductCard({ product }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card shadow-sm border-0 rounded-4 h-100">
        <img
          src={product.imagen || "https://via.placeholder.com/300"}
          className="card-img-top rounded-top-4"
          alt={product.nombre}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{product.nombre}</h5>
          <p className="text-muted">{product.descripcion}</p>
          <span className="badge bg-success fs-6">
            ${product.precio}
          </span>
        </div>
      </div>
    </div>
  );
}
