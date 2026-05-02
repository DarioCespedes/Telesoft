import { useEffect, useState } from "react";
import Navbar from "../componentes/Navbar";

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
  nombre: "",
  descripcion: "",
  });

  const API = "http://127.0.0.1:8000/categories";

  const load = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
  e.preventDefault(); // 🔥 evita recarga

  console.log("ENVIANDO:", form); // debug

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form), // 🔥 envía TODO
  });

  // limpiar formulario
  setForm({
    nombre: "",
    descripcion: "",
  });

  load(); // 🔥 refrescar lista
};

  return (
    <>
    <Navbar/>
    <div className="container mt-4">
      
      <h2>Categorías</h2>

      <div className="card shadow-sm border-0 mb-4">
  <div className="card-body">

    <h5 className="card-title text-primary mb-3">
      Nueva Categoría
    </h5>

    <form onSubmit={create} className="row g-3">

      <div className="col-md-5">
        <label className="form-label">Nombre</label>
        <input
          type="text"
          className="form-control"
          value={form.nombre}
          onChange={(e) =>
            setForm({ ...form, nombre: e.target.value })
          }
          required
        />
      </div>

          <div className="col-md-5">
            <label className="form-label">Descripción</label>
            <input
              type="text"
              className="form-control"
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              required
            />
          </div>

          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-primary w-100" type="submit">
              Crear
            </button>
          </div>

        </form>
      </div>
    </div>
      

      <ul className="list-group">
        {categories.map((c) => (
        <li key={c.id} className="list-group-item">
            <strong>{c.nombre}</strong> - {c.descripcion}
        </li>
        ))}
      </ul>
    </div>
    </>
  );
}

export default CategoriesPage;