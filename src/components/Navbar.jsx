// src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim().length > 0) onSearch(query);
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-3 shadow">
      <a className="navbar-brand fw-bold fs-4" href="#">
        🛒 Productos
      </a>

      <form className="d-flex w-50" onSubmit={handleSubmit}>
        <input
          className="form-control form-control-lg"
          type="search"
          placeholder="Buscar productos..."
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary btn-lg ms-2">Buscar</button>
      </form>
    </nav>
  );
}
