import Navbar from "../componentes/Navbar";

import { useEffect, useState } from "react";

function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);

  const [form, setForm] = useState({
    contact_name: "",
    company_name: "",
    email: "",
    phone: "",
  });

  const API = "http://127.0.0.1:8000/suppliers";

  // 🔹 cargar proveedores
  const load = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setSuppliers(data);
  };

  useEffect(() => {
    load();
  }, []);

  // 🔹 manejar cambios
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 crear proveedor
  const create = async (e) => {
    e.preventDefault();

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    // limpiar
    setForm({
      contact_name: "",
      company_name: "",
      email: "",
      phone: "",
    });

    load();
  };

  return (
    <>
    <Navbar/>
    <div className="container mt-4">
      <h2 className="text-primary mb-4">Proveedores</h2>

      {/* FORMULARIO */}
      <form onSubmit={create} className="card p-3 mb-4 shadow-sm border-0">
        <div className="row g-2">

          <div className="col-md-3">
            <input
              className="form-control"
              name="contact_name"
              placeholder="Nombre contacto"
              value={form.contact_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="company_name"
              placeholder="Empresa"
              value={form.company_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              type="email"
              name="email"
              placeholder="Correo"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              name="phone"
              placeholder="Teléfono"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-1">
            <button className="btn btn-primary w-100">
              +
            </button>
          </div>

        </div>
      </form>

      {/* LISTA */}
      <div className="card shadow-sm border-0">
        <div className="card-body">

          <table className="table table-hover">
            <thead className="table-primary">
              <tr>
                <th>Empresa</th>
                <th>Contacto</th>
                <th>Email</th>
                <th>Teléfono</th>
              </tr>
            </thead>

            <tbody>
              {suppliers.map((s) => (
                <tr key={s.id}>
                  <td>{s.company_name}</td>
                  <td>{s.contact_name}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>
    </div>
    </>
  );
}

export default SuppliersPage;